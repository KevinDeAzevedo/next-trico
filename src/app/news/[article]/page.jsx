import { notFound } from 'next/navigation';
import { Story } from '@/components/editorial';
import { cms, newsPath } from '@/lib/routes';
import { first } from '@/lib/strapi';
import { seo } from '@/lib/seo';

async function article(params) {
  const { article } = await params;
  if (!/^[1-9]\d*$/.test(article)) notFound();
  const item = await first(cms.newsItem(article));
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }) {
  const item = await article(params);
  return seo(item, newsPath(item.id), item.title, { article: true });
}

export default async function NewsArticle({ params }) {
  const item = await article(params);
  return <Story item={item} path={newsPath(item.id)} crumbs={[[ 'Breaking News', '/news?page=1' ]]} />;
}
