// Controle d'encodage des fichiers texte du site.
// Refuse les suites typiques d'un texte UTF-8 relu en Latin-1
// (ex. un accent e grave devenu deux caracteres bizarres) et les octets UTF-8 invalides.
import { readFileSync, readdirSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const ROOT = process.argv[2] || process.cwd();
const ALLOWED = new Set(['.html', '.js', '.mjs', '.json', '.webmanifest', '.css', '.md', '.txt', '.yml', '.yaml', '.svg']);
const SKIP_DIRS = new Set(['.git', 'node_modules']);
const MOJIBAKE = /[\u00C3\u00C2][\u0080-\u00BF]|\u00E2\u20AC|\u00F0\u0178|\u00EF\u00BF\u00BD|\uFFFD/g;

const files = [];
function walk(dir) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (name.isDirectory()) {
      if (!SKIP_DIRS.has(name.name)) walk(join(dir, name.name));
    } else if (ALLOWED.has(extname(name.name).toLowerCase())) {
      files.push(join(dir, name.name));
    }
  }
}
walk(ROOT);

let problems = 0;
for (const full of files.sort()) {
  const rel = relative(ROOT, full);
  const buf = readFileSync(full);
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true }).decode(buf);
  } catch (e) {
    console.error(rel + ' : octets UTF-8 invalides');
    problems++;
    continue;
  }
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    const found = line.match(MOJIBAKE);
    if (found) {
      console.error(rel + ':' + (i + 1) + ' : caracteres doubles (' + found.slice(0, 4).join(' ') + ')');
      problems++;
    }
  });
}
if (problems) {
  console.error('Echec : ' + problems + ' probleme(s) d\'encodage detecte(s). Corrigez le texte avant de publier.');
  process.exit(1);
}
console.log('OK : ' + files.length + ' fichiers texte en UTF-8 propre.');
