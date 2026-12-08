# Relais Mystère AI

Petit service qui garde la clé Google AI Studio côté serveur, pour que les visiteurs du site n'aient pas à créer la leur.

## Déploiement (5 minutes, gratuit)

1. Créer un compte sur https://dash.cloudflare.com/sign-up (adresse e-mail + mot de passe choisis par le propriétaire du site).
2. Ouvrir **Workers & Pages**, cliquer **Create**, puis **Worker**, et donner un nom : `mystere-ai-relay`.
3. Remplacer le code par defaut par le contenu de `worker.js`, puis **Deploy**.
4. Dans **Settings** → **Variables and Secrets**, ajouter un secret nommé `GEMINI_KEY` avec la clé Google AI Studio. Ajouter aussi `ALLOWED_ORIGIN` = `https://gad-mystere.github.io`.
5. Relever l'adresse publique du Worker, du type `https://mystere-ai-relay.<sous-domaine>.workers.dev`, et la reporter dans l'application.

## Appel

`POST https://<worker>/` avec un corps JSON :

```json
{ "model": "gemini-flash-latest", "contents": [{ "role": "user", "parts": [{ "text": "Bonjour" }] }] }
```

La réponse est celle de Google, renvoyée telle quelle. Aucune clé n'est jamais exposée au navigateur.

## Limites connues

Le quota gratuit de Google reste partagé par tous les visiteurs. Sans base de données, le compteur par appareil est volontairement simple : il freine les abus, il ne les empêche pas totalement.
