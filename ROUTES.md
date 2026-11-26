# Routes Trico

CMS de production `https://strapi.trico-ontheroad.com`. Les lectures envoient un jeton Bearer serveur.

| Page publique | Lectures Strapi |
|---|---|
| `/` | `/api/homepage?populate=*`, `/api/carnet?populate=*`, `/api/trico?populate=*`, `/api/articles?populate=*`, `/api/countries?populate=*`, `/api/locations?sort=createdAt:desc&pagination[limit]=2&populate=*`, `/api/news?sort=publishedAt:desc&populate=*` |
| `/carnet-de-route` | `/api/carnet?populate=*`, `/api/countries?populate=*` |
| `/carnet-de-route/{country}` | `/api/slugify/slugs/country/{country}?populate=deep,3` |
| `/carnet-de-route/{country}/{location}` | `/api/slugify/slugs/location/{location}?populate=*` |
| `/le-van-trico` | `/api/trico?populate=*`, `/api/articles?populate=*` |
| `/le-van-trico/{article}` | `/api/slugify/slugs/article/{article}?populate=*` |
| `/news?page={page}` | `/api/newspage?populate=*`, `/api/news?sort=publishedAt:desc&populate=*&pagination[page]={page}` |
| `/news/{id}` | `/api/news/{id}?populate=*` |
| `/contact` | `/api/contact?populate=*` |
| `/mentions-legales` | `/api/legal?populate=*` |
| `/sitemap.xml` | Collections pays, articles, actualités et `/api/locations?populate=country`, toutes paginées jusqu’à `meta.pagination.pageCount`. |

- `/news` redirige vers `/news?page=1` comme sur le site public.
- Les médias utilisent les URL renvoyées par Strapi, généralement sous `/uploads/`.
- Le nouveau `POST /api/contact` valide la saisie et transmet `{ data: { name, email, message } }` à `POST /api/forms` avec un jeton d’écriture serveur.
- `/robots.txt` autorise l’exploration lorsque `SITE_INDEXABLE=true`.
- Les carnets exposent deux images de partage générées à partir de leur titre et de leur couverture Strapi. Les suffixes `/opengraph-image` et `/twitter-image` reprennent les chemins de l’ancien site.
