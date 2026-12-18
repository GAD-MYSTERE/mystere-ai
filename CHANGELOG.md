# Journal des modifications

## 2026-12-18
- Si le téléphone n'a pas de réseau, l'application le dit immédiatement au lieu de laisser croire que la question est partie puis d'afficher une erreur au bout de 45 secondes. Le texte tapé reste dans le champ pour être renvoyé d'un geste une fois la connexion revenue.

## 2026-12-17
- Relais remis en service : Google a retirÃ© en dÃ©cembre les anciens modÃ¨les Gemini utilisÃ©s par le relais, ce qui bloquait les rÃ©ponses. Le relais utilise maintenant gemini-3.5-flash-lite, avec repli automatique sur gemini-3.8-flash, et les rÃ©ponses repartent en quelques secondes.
- Robustesse : si quelqu'un choisit OpenAI dans les rÃ©glages sans y coller de clÃ©, l'application passe dÃ©sormais par le relais au lieu d'envoyer une requÃªte sans clÃ© qui Ã©chouait. Aucun changement visible Ã  l'Ã©cran.

## 2026-12-16
- Mise Ã  jour : quand la connexion est lÃ , l'application se recharge depuis le rÃ©seau, donc une correction arrive dÃ¨s la premiÃ¨re visite (avant, elle pouvait servir l'ancienne version une fois de plus). Hors ligne, l'application s'ouvre toujours normalement.
- Relais Cloudflare en ligne : l'application envoie les questions au relais, la clÃ© Google reste sur le serveur et les visiteurs discutent sans rien crÃ©er ni coller.

## 2026-12-15
- Correction d'un bug de dictÃ©e : le texte dÃ©jÃ  tapÃ© n'est plus effacÃ© quand on utilise le micro, la dictÃ©e s'ajoute Ã  la suite du texte existant. Aucun changement visible Ã  l'Ã©cran.

## 2026-12-14
- Robustesse : la touche EntrÃ©e n'envoie plus le message pendant la composition d'un texte (clavier avec mÃ©thode de saisie ou correcteur automatique), ce qui pouvait envoyer une phrase incomplÃ¨te. Aucun changement visible Ã  l'Ã©cran.

## 2026-12-13
- Correction d'un bug d'envoi : l'API Gemini exige un historique qui commence par un message de l'utilisateur, or celui-ci pouvait dÃ©buter par le message d'accueil de l'IA. Les messages d'IA en tÃªte sont dÃ©sormais Ã©cartÃ©s et deux tours de mÃªme rÃ´le fusionnÃ©s : les rÃ©ponses repartent normalement aprÃ¨s avoir rouvert l'application.

## 2026-12-12
- AccessibilitÃ© : les nouveaux messages du chat sont maintenant annoncÃ©s automatiquement aux lecteurs d'Ã©cran (zone de journal en direct, mode poli). Aucun changement visible Ã  l'Ã©cran.

## 2026-12-11
- AccessibilitÃ© : la photo de profil s'ouvre aussi au clavier (EntrÃ©e ou Espace), et les boutons en icÃ´ne (voix, rÃ©glages, joindre une image, dicter) ont un libellÃ© explicite pour les lecteurs d'Ã©cran. Aucun changement visible Ã  l'Ã©cran.
## 2026-12-10
- AccessibilitÃ© : le champ de saisie et le bouton d'envoi portent dÃ©sormais un libellÃ© explicite pour les lecteurs d'Ã©cran (Â« Ton message Â», Â« Envoyer le message Â»). Aucun changement visible Ã  l'Ã©cran.

## 2026-12-09
- Correction d'un problÃ¨me d'encodage : les accents et les emoji s'affichaient en caractÃ¨res doubles (Â« MystÃÂ¨re AI Â», Â« rÃÂ©pondre Â»). 224 sÃ©quences rÃ©parÃ©es : le texte s'affiche dÃ©sormais correctement, titre et onglet compris.

## 2026-12-08
- Ajout d'une description de page et de balises Open Graph : le lien du site affiche dÃ©sormais un aperÃ§u propre quand on le partage (WhatsApp, rÃ©seaux sociaux).
