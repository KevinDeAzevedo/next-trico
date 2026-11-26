import { mediaUrl } from './strapi';

export const site = (process.env.SITE_URL || 'https://www.trico-ontheroad.com').replace(/\/$/, '');
export const indexable = process.env.SITE_INDEXABLE === 'true';
export const siteName = 'Trico on the Road';

export function seo(item, path, fallback, { article = false, paged = false, openGraphImage, twitterImage } = {}) {
  const title = paged ? fallback : item?.seo?.metaTitle || item?.title || fallback;
  const description = (item?.seo?.metaDescription || item?.intro || (typeof item?.content === 'string' ? item.content.replace(/[#*_<>]/g, '').replace(/\s+/g, ' ').slice(0, 160) : '') || 'Carnets de voyage, itinéraires en Europe et aménagement de van.').trim();
  const image = mediaUrl(item?.cover || item?.image) || '/opengraph-image.jpg';
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, locale: 'fr_FR', type: article ? 'article' : 'website', images: [openGraphImage || image] },
    twitter: { card: 'summary_large_image', title, description, images: [twitterImage || image] },
  };
}

export function articleSchema(item, path, crumbs) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: item.title,
        mainEntityOfPage: site + path,
        image: mediaUrl(item.cover) || site + '/opengraph-image.jpg',
        datePublished: item.date || item.publishedAt,
        dateModified: item.updatedAt,
        inLanguage: 'fr',
        publisher: { '@type': 'Organization', name: siteName, url: site },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [...crumbs, [item.title, path]].map(([name, href], i) => ({
          '@type': 'ListItem', position: i + 1, name, item: site + href,
        })),
      },
    ],
  };
}
