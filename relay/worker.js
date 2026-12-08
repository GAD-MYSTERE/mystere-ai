// Relais Mystère AI — Cloudflare Worker
// Secret attendu : GEMINI_KEY (clé Google AI Studio), à définir dans les variables du Worker.
// Variable optionnelle : ALLOWED_ORIGIN (par défaut https://gad-mystere.github.io)

const ALLOWED_MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];

export default {
  async fetch(request, env) {
    const allow = env.ALLOWED_ORIGIN || "https://gad-mystere.github.io";
    const cors = {
      "Access-Control-Allow-Origin": allow,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method === "GET") return reply({ ok: true, service: "mystere-ai-relay" }, 200, cors);
    if (request.method !== "POST") return reply({ error: "Méthode non autorisée" }, 405, cors);
    if (!env.GEMINI_KEY) return reply({ error: "Relais non configuré : clé absente" }, 500, cors);

    let body;
    try { body = await request.json(); } catch (_) { return reply({ error: "JSON invalide" }, 400, cors); }

    const model = String(body.model || "gemini-flash-latest");
    if (!ALLOWED_MODELS.includes(model)) return reply({ error: "Modèle non autorisé" }, 400, cors);
    if (!Array.isArray(body.contents) || body.contents.length === 0) return reply({ error: "Requête invalide" }, 400, cors);

    const payload = {
      contents: body.contents,
      generationConfig: Object.assign({ temperature: 0.8, maxOutputTokens: 1024 }, body.generationConfig || {})
    };
    if (body.systemInstruction) payload.systemInstruction = body.systemInstruction;

    const url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + env.GEMINI_KEY;
    let r;
    try {
      r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } catch (_) {
      return reply({ error: "Service IA injoignable" }, 502, cors);
    }

    const text = await r.text();
    return new Response(text, { status: r.status, headers: Object.assign({}, cors, { "Content-Type": "application/json; charset=utf-8" }) });
  }
};

function reply(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: Object.assign({}, cors, { "Content-Type": "application/json; charset=utf-8" }) });
}
