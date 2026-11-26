# Trico on the Road 2027

- Ce dossier est le nouveau front indépendant. La copie de référence existante se trouve dans `/Users/kevindeazevedo/Documents/DEV/Trico-site/next-trico` et son dépôt est `KevinDeAzevedo/next-trico`.
- Next.js App Router en JavaScript. Les pages de contenu sont rendues côté serveur à la demande. Strapi reste la source du contenu éditorial et des médias.
- Consulter `ROUTES.md` et centraliser les nouveaux appels et chemins dans `src/lib/routes.js`. Les slugs et les chemins publics existants sont un contrat de migration SEO.
- Conserver les métadonnées éditoriales Strapi, les canoniques individuelles, les liens internes et le sitemap dynamique. Valider les pages en mobile et en desktop avec le même contenu.
- Le thème de référence est `src/app/theme.css`. Reprendre le vert forêt, le jaune pâle et le fond chaud. L’interface utilise Satoshi pour le texte et une serif pour les titres éditoriaux.
- Garder les jetons dans l’environnement du serveur. Ne jamais les inclure dans Git, ni les envoyer au navigateur. Le formulaire 2027 possède sa propre route serveur. Le projet historique reste indépendant.
- `SITE_INDEXABLE=true` est réservé à la mise en production. L’aperçu local affiche les contenus du CMS réel.
