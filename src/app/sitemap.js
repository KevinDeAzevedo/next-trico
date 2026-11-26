import { collection, read } from '@/lib/strapi';
import { cms, articlePath, countryPath, locationPath, newsPagePath, newsPath } from '@/lib/routes';
import { site } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const [countries, locations, articles, news, firstNews] = await Promise.all([
    collection(cms.countries), collection(cms.locations), collection(cms.articles), collection(cms.news), read(cms.news),
  ]);
  const url = (path, item) => ({ url: site + path, lastModified: item?.updatedAt || item?.publishedAt || undefined });
  return [
    ...['/', '/carnet-de-route', '/le-van-trico', '/mentions-legales', '/contact'].map((path) => url(path)),
    ...Array.from({ length: firstNews.meta?.pagination?.pageCount || 1 }, (_, i) => url(newsPagePath(i + 1))),
    ...countries.map((item) => url(countryPath(item.slug), item)),
    ...locations.filter((item) => item.country?.data?.slug).map((item) => url(locationPath(item.country.data.slug, item.slug), item)),
    ...articles.map((item) => url(articlePath(item.slug), item)),
    ...news.map((item) => url(newsPath(item.id), item)),
  ];
}
