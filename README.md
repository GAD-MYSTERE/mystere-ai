# Mystère AI

Assistant francophone sous forme d'application web (PWA) : discussion écrite ou vocale, réponses lues à voix haute, recherche sur Internet en direct avec sources, lecture des images et des documents (PDF, Word, texte), création d'images. Fonctionne sans clé grâce au relais Cloudflare du projet, ou avec une clé personnelle Google Gemini.

## Contenu du dépôt

- `index.html` — l'application complète, en un seul fichier.
- `manifest.webmanifest` — configuration de l'installation sur le téléphone.
- `sw.js` — service worker (ouverture rapide, mode hors ligne partiel).
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.png`, `icon.svg` — icônes.

## Utilisation

1. Ouvrir `index.html` dans Chrome, ou servir le dossier depuis n'importe quel hébergement statique.
2. Sans configuration, l'application passe par le relais Cloudflare du projet. Optionnellement, ouvrir les réglages pour coller une clé personnelle Google Gemini créée sur https://aistudio.google.com/apikey.
3. Optionnellement, renseigner une clé ElevenLabs pour la voix.

La clé, le profil et la conversation restent enregistrés dans le navigateur du téléphone. Les questions passent par le relais du projet (la clé Google reste côté serveur) ou, si une clé personnelle est saisie, par Google directement.

## Publier

Le dépôt peut être servi directement par GitHub Pages : Settings → Pages → branche `main`, dossier racine.
