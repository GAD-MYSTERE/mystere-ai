# Mystère AI

Assistant francophone sous forme d'application web (PWA) : discussion écrite ou vocale, réponses lues à voix haute, recherche sur Internet et lecture des images, grâce à une clé personnelle Google Gemini.

## Contenu du dépôt

- `index.html` — l'application complète, en un seul fichier.
- `manifest.webmanifest` — configuration de l'installation sur le téléphone.
- `sw.js` — service worker (ouverture rapide, mode hors ligne partiel).
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.png`, `icon.svg` — icônes.

## Utilisation

1. Ouvrir `index.html` dans Chrome, ou servir le dossier depuis n'importe quel hébergement statique.
2. Dans l'application, ouvrir les réglages et coller une clé Google Gemini créée sur https://aistudio.google.com/apikey.
3. Optionnellement, renseigner une clé ElevenLabs pour la voix.

La clé et la conversation restent enregistrées dans le navigateur du téléphone ; rien ne passe par un serveur intermédiaire.

## Publier

Le dépôt peut être servi directement par GitHub Pages : Settings → Pages → branche `main`, dossier racine.
