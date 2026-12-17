// Relais Mystère AI — Cloudflare Worker (syntaxe classique)
// Secret attendu : GEMINI_KEY (clé Google AI Studio).

const PRIMARY = "gemini-3.5-flash-lite";
const FALLBACK = "gemini-3.8-flash";
const MAP = {
  "gemini-flash-latest": PRIMARY,
  "gemini-2.5-flash": PRIMARY,
  "gemini-2.0-flash": FALLBACK,
  "gemini-1.5-flash": PRIMARY,
  "gemini-2.5-flash-lite": "gemini-2.5-flash-lite",
  "gemini-3.5-flash-lite": PRIMARY,
  "gemini-3.1-flash-lite": "gemini-3.1-flash-lite",
  "gemini-3.6-flash": "gemini-3.6-flash",
  "gemini-3.8-flash": FALLBACK
};

addEventListener("fetch", function (event) { event.respondWith(handle(event.request)); });

function corsHeaders() {
  var origin = (typeof ALLOWED_ORIGIN !== "undefined" && ALLOWED_ORIGIN) ? ALLOWED_ORIGIN : "https://gad-mystere.github.io";
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({}, corsHeaders(), { "Content-Type": "application/json; charset=utf-8" })
  });
}

function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

async function askModel(model, payload, key) {
  var ctl = new AbortController();
  var to = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 6500);
  try {
    var r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + key, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctl.signal
    });
    var text = await r.text();
    return { ok: r.ok, status: r.status, text: text, model: model };
  } catch (e) {
    return { ok: false, status: 504, text: JSON.stringify({ error: { message: "delai depasse sur " + model } }), model: model };
  } finally {
    clearTimeout(to);
  }
}

async function handle(request) {
  var cors = corsHeaders();
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  var key = (typeof GEMINI_KEY !== "undefined") ? GEMINI_KEY : null;
  if (request.method === "GET") {
    return json({ ok: true, service: "mystere-ai-relay", keySet: !!key, primary: PRIMARY, fallback: FALLBACK }, 200);
  }
  if (request.method !== "POST") return json({ error: "Methode non autorisee" }, 405);
  if (!key) return json({ error: "Relais non configure : cle absente" }, 500);

  var body;
  try { body = await request.json(); } catch (e) { return json({ error: "JSON invalide" }, 400); }
  if (!Array.isArray(body.contents) || body.contents.length === 0) return json({ error: "Requete invalide" }, 400);

  var asked = String(body.model || "gemini-flash-latest");
  var first = MAP[asked] || PRIMARY;
  var chain = (first === FALLBACK) ? [FALLBACK, PRIMARY] : [first, FALLBACK];

  var payload = {
    contents: body.contents,
    generationConfig: Object.assign({ temperature: 0.8, maxOutputTokens: 1024 }, body.generationConfig || {})
  };
  if (body.systemInstruction) payload.systemInstruction = body.systemInstruction;

  var last = null;
  for (var i = 0; i < chain.length; i++) {
    last = await askModel(chain[i], payload, key);
    if (last.ok) {
      return new Response(last.text, {
        status: 200,
        headers: Object.assign({}, cors, { "Content-Type": "application/json; charset=utf-8", "X-Relay-Model": last.model })
      });
    }
    var retryable = (last.status === 404 || last.status === 429 || last.status === 500 || last.status === 503 || last.status === 504);
    if (!retryable) break;
    if (i + 1 < chain.length) await sleep(150);
  }
  var status = last ? last.status : 502;
  var text = last ? last.text : JSON.stringify({ error: { message: "Service IA injoignable" } });
  return new Response(text, { status: status, headers: Object.assign({}, cors, { "Content-Type": "application/json; charset=utf-8" }) });
}
