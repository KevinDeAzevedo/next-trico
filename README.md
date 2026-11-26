# Trico on the Road 2027

Front Next.js dynamique pour le site de voyage Trico on the Road. Les rubriques et articles sont alimentés par le Strapi existant.

## Démarrer

Utiliser Node.js 20.9 ou supérieur.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Renseigner `STRAPI_TOKEN` dans `.env.local` avec un jeton de lecture. `STRAPI_FORM_TOKEN` doit avoir le droit de créer des entrées dans `forms` pour activer l’envoi. Ouvrir `http://localhost:3000`.

## Production

```sh
npm run build
npm run start
```

Configurer `SITE_URL` avec le domaine canonique. Définir `SITE_INDEXABLE=true` au moment du build et au démarrage sur le domaine public. Laisser cette variable à `false` sur les aperçus.

## Repères

- `src/app/theme.css` centralise la palette, les polices et les dimensions typographiques.
- `ROUTES.md` documente les chemins publics et les appels au CMS.
- `AGENTS.md` conserve les conventions essentielles du projet.

### Références de design

[Sidetracked](https://www.sidetracked.com/) pour la place donnée aux photos de voyage et [Kinfolk](https://www.kinfolk.com/) pour la typographie et la composition éditoriale. Les principes de [Google Search Central sur l’indexation mobile](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) guident la parité du contenu.
