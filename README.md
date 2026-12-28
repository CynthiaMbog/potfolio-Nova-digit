# Portfolio NOVA DIGIT
HTML, CSS et JavaScript sans dépendance : rien à installer, facile à héberger.

- **Lancer** : ouvrir `index.html` (ou l'extension Live Server de VS Code).
- **Textes** : `index.html`. **Design et couleurs** : début de `css/style.css`.
- **Portrait de Cynthia** : `assets/images/cynthia-mbog.jpg`.
- **Coordonnées et formulaire** : `AGENCE` dans `js/data.js`.
- **Ajouter une réalisation** : copier le modèle dans `js/data.js`, donner un `id` unique, remplir, puis `published: true`. Ajouter `projectUrl` pour un site ou `socialPageUrl` pour un réseau : la liste affichera automatiquement le bouton de visite correspondant.
- **Images** : déposer dans `assets/images`, `logos`, `sites` ou `social`, puis indiquer le chemin dans `coverImage`, `gallery` ou `publications`.
- **Vidéos** : MP4 dans `assets/videos` ou lien YouTube, dans `videoUrl`.
- **PDF** : Ctrl/Cmd + P, puis « Enregistrer au format PDF ».
- **Déployer avec Git et Netlify** : lier ce dépôt GitHub à Netlify, choisir la branche `main`, laisser la commande de build vide et définir le dossier de publication à `.`. Chaque push sur `main` publie le site automatiquement.
- **Aperçu WhatsApp/LinkedIn** : après mise en ligne, mettre l'adresse complète dans `og:image` (`https://votre-site/assets/images/partage.png`).
- **Mettre à jour** : modifier les fichiers puis redéployer.
