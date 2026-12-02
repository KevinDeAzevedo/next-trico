export const cms = {
  home: '/api/homepage?populate=*',
  journal: '/api/carnet?populate=*',
  van: '/api/trico?populate=*',
  newsPage: '/api/newspage?populate=*',
  contact: '/api/contact?populate=*',
  legal: '/api/legal?populate=*',
  countries: '/api/countries?populate=*',
  articles: '/api/articles?populate=*',
  latest: '/api/locations?sort=createdAt:desc&pagination[limit]=2&populate=*',
  locations: '/api/locations?populate=country',
  news: '/api/news?sort=publishedAt:desc&populate=*',
  country: (slug) => '/api/countries?filters[slug][$eq]=' + encodeURIComponent(slug) + '&populate[cover]=true&populate[seo]=true&populate[locations][populate][cover]=true',
  location: (slug) => '/api/locations?filters[slug][$eq]=' + encodeURIComponent(slug) + '&populate=*',
  article: (slug) => '/api/articles?filters[slug][$eq]=' + encodeURIComponent(slug) + '&populate=*',
  // News URLs keep the numeric id; Strapi 5 single routes expect a documentId, so filter on id.
  newsItem: (id) => '/api/news?filters[id][$eq]=' + encodeURIComponent(id) + '&populate=*',
  form: '/api/forms',
};

export const countryPath = (slug) => '/carnet-de-route/' + encodeURIComponent(slug);
export const locationPath = (country, slug) => countryPath(country) + '/' + encodeURIComponent(slug);
export const locationImageSize = {
  opengraph: { width: 1200, height: 630 },
  twitter: { width: 1200, height: 675 },
};
export const locationImagePath = (path, kind = 'opengraph') => path + '/' + kind + '-image';
export const articlePath = (slug) => '/le-van-trico/' + encodeURIComponent(slug);
export const newsPath = (id) => '/news/' + encodeURIComponent(id);
// The current sitemap and links include ?page=1.
export const newsPagePath = (page) => '/news?page=' + page;
