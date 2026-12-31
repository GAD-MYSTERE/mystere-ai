# Journal des modifications

## 2026-12-31
- Nouveau bouton « ⧉ Copier » sous chaque réponse de Mystère AI, à côté de « Partager » : un geste copie le texte de la réponse dans le presse-papiers, même sur téléphone où « Partager » ouvre tout un menu. Le bouton confirme « ✓ Copié » pendant deux secondes. Les boutons passent aussi à la ligne sur les petits écrans pour rester tous accessibles.

## 2026-12-30
- Nouveau réglage « Taille du texte des réponses » dans le panneau ⚙️ : Normale, Grande ou Très grande. Les messages de Mystère AI s'agrandissent tout de suite, sans changer le reste de l'écran, et ton choix est gardé sur cet appareil. Pratique sur un petit téléphone ou pour lire longtemps sans fatiguer les yeux.

## 2026-12-29
- Les réponses de Mystère AI s'affichent maintenant proprement : le gras n'apparaît plus sous forme d'astérisques, les titres et les listes à puces sont bien mis en forme, et certains passages prennent un style de code. Quand tu copies, partages, écoutes ou sauvegardes une réponse, le texte reste intact.

## 2026-12-28
- Nouveau bouton « 🔄 Autre réponse » sous la dernière réponse de Mystère AI : d'un geste, il efface cette réponse et repose la même question pour en obtenir une autre, sans avoir à réécrire ton message. Pratique si la réponse est trop courte, à côté de ta question, ou si tu veux une autre idée. Il n'apparaît que sur la dernière réponse, et disparaît dès que tu écris autre chose.

## 2026-12-26
- Nouveau bouton « 🔊 Écouter » sous chaque réponse de Mystère AI : il relit la réponse à voix haute autant de fois que tu veux, même si le haut-parleur automatique a été coupé. Pratique si tu as loupé un passage, si tu es dans un endroit bruyant, ou pour réécouter une réponse plus tard.

## 2026-12-25
- Nouveau bouton « 📲 Installer l'application sur mon téléphone » dans les réglages : sur Android il propose directement l'installation de Mystère AI sur l'écran d'accueil ; sur iPhone il indique le geste à faire (Partager, puis « Sur l'écran d'accueil »). Une fois installée, Mystère AI s'ouvre comme une vraie application, même par un simple appui sur son icône.

## 2026-12-23
- Nouveau bouton « Nouvelle conversation » dans les réglages : après confirmation, il efface les messages pour repartir sur une base propre. Les réglages sont conservés et le fichier texte déjà sauvegardé n'est pas touché.

## 2026-12-22
- Nouveau bouton « Partager » sous chaque réponse de Mystère AI : sur téléphone il ouvre directement le partage (WhatsApp, SMS, e-mail…), et sur ordinateur il copie la réponse pour la coller où tu veux. La réponse peut ainsi sortir de l'application et servir tout de suite.

## 2026-12-21
- Nouveau bouton « Sauvegarder la conversation » dans les réglages : il enregistre tout l'échange dans un simple fichier texte daté, lisible sur n'importe quel téléphone ou ordinateur. Utile pour garder une copie de ses réponses, les relire plus tard ou les partager hors de l'application. Le texte est enregistré avec les accents corrects et la date de chaque message.

## 2026-12-20
- Un bandeau « Une nouvelle version de Mystère AI est disponible » apparaît tout seul dans l’application déjà ouverte dès qu’une version plus récente est publiée ; le bouton « Actualiser » recharge la page. La vérification ne passe pas par le cache hors-ligne.
- Les demandes du type « Crée une image… » tapées dans le chat lancent maintenant directement la création d’image (sans attendre l’IA texte), avec une deuxième tentative automatique. Le message d’attente ne accuse plus la connexion : il précise que c’est le service d’IA qui tarde.
- Mystère AI peut maintenant chercher sur Internet en direct : pour les questions d'actualité, de météo, de prix ou d'horaires, l'application consulte le web avant de répondre et affiche les sources utilisées. La météo est lue sur Open-Meteo pour la ville demandée.
- Lecture de vrais documents : PDF, fichier Word (.docx) et fichier texte (.txt, .md, .csv, .json) envoyés depuis le bouton ＋. L'application les résume et répond aux questions dessus.
- Création d'images : un nouveau bouton « 🎨 Créer une image » dans le menu ＋ génère une illustration à partir d'une description et l'affiche dans la conversation.
- Correction d'un bug pour les personnes qui utilisent leur propre clé OpenAI : dès le deuxième message, l'historique envoyé à OpenAI contenait un rôle que ce service refuse, ce qui provoquait une erreur. L'historique est désormais traduit au format attendu, photos comprises. Aucun changement pour ceux qui passent par le relais.

## 2026-12-19
- Correction d'un défaut d'affichage : le site montrait des caractères bizarres à la place des accents, dans l'onglet du navigateur comme dans la page. L'encodage est rétabli : « Mystère AI » s'affiche correctement partout, y compris sur l'écran d'accueil du téléphone.
- Ajout d'un contrôle automatique à la source : à chaque mise à jour du dépôt, une vérification refuse tout texte dont les accents redeviennent des caractères doubles, et le journal ne contient plus lui-même de texte corrompu.

## 2026-12-18
- Si le téléphone n'a pas de réseau, l'application le dit immédiatement au lieu de laisser croire que la question est partie puis d'afficher une erreur au bout de 45 secondes. Le texte tapé reste dans le champ pour être renvoyé d'un geste une fois la connexion revenue.

## 2026-12-17
- Relais remis en service : Google a retiré en décembre les anciens modèles Gemini utilisés par le relais, ce qui bloquait les réponses. Le relais utilise maintenant gemini-3.5-flash-lite, avec repli automatique sur gemini-3.8-flash, et les réponses repartent en quelques secondes.
- Robustesse : si quelqu'un choisit OpenAI dans les réglages sans y coller de clé, l'application passe désormais par le relais au lieu d'envoyer une requête sans clé qui échouait. Aucun changement visible à l'écran.

## 2026-12-16
- Mise à jour : quand la connexion est là, l'application se recharge depuis le réseau, donc une correction arrive dès la première visite (avant, elle pouvait servir l'ancienne version une fois de plus). Hors ligne, l'application s'ouvre toujours normalement.
- Relais Cloudflare en ligne : l'application envoie les questions au relais, la clé Google reste sur le serveur et les visiteurs discutent sans rien créer ni coller.

## 2026-12-15
- Correction d'un bug de dictée : le texte déjà tapé n'est plus effacé quand on utilise le micro, la dictée s'ajoute à la suite du texte existant. Aucun changement visible à l'écran.

## 2026-12-14
- Robustesse : la touche Entrée n'envoie plus le message pendant la composition d'un texte (clavier avec méthode de saisie ou correcteur automatique), ce qui pouvait envoyer une phrase incomplète. Aucun changement visible à l'écran.

## 2026-12-13
- Correction d'un bug d'envoi : l'API Gemini exige un historique qui commence par un message de l'utilisateur, or celui-ci pouvait débuter par le message d'accueil de l'IA. Les messages d'IA en tête sont désormais écartés et deux tours de même rôle fusionnés : les réponses repartent normalement après avoir rouvert l'application.

## 2026-12-12
- Accessibilité : les nouveaux messages du chat sont maintenant annoncés automatiquement aux lecteurs d'écran (zone de journal en direct, mode poli). Aucun changement visible à l'écran.

## 2026-12-11
- Accessibilité : la photo de profil s'ouvre aussi au clavier (Entrée ou Espace), et les boutons en icône (voix, réglages, joindre une image, dicter) ont un libellé explicite pour les lecteurs d'écran. Aucun changement visible à l'écran.
## 2026-12-10
- Accessibilité : le champ de saisie et le bouton d'envoi portent désormais un libellé explicite pour les lecteurs d'écran (« Ton message », « Envoyer le message »). Aucun changement visible à l'écran.

## 2026-12-09
- Correction d'un problème d'encodage : les accents et les emoji s'affichaient en caractères doubles (par exemple « Mystère AI » et « répondre » se lisaient avec des symboles bizarres à la place des accents). 224 séquences réparées : le texte s'affiche désormais correctement, titre et onglet compris.

## 2026-12-08
- Ajout d'une description de page et de balises Open Graph : le lien du site affiche désormais un aperçu propre quand on le partage (WhatsApp, réseaux sociaux).
