import { notFound } from 'next/navigation';
import { Story } from '@/components/editorial';
import { cms, articlePath } from '@/lib/routes';
import { entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

async function article(params) {
  const item = await entry(cms.article((await params).article));
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }) {
  const item = await article(params);
  return seo(item, articlePath(item.slug), item.title, { article: true });
}

export default async function Article({ params }) {
  const item = await article(params);
  return <Story item={item} path={articlePath(item.slug)} crumbs={[[ 'Le van Trico', '/le-van-trico' ]]} />;
}
