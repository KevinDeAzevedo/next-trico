import { Cards, Heading, SectionTitle } from '@/components/editorial';
import { cms, articlePath } from '@/lib/routes';
import { collection, entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

export async function generateMetadata() {
  return seo(await entry(cms.van), '/le-van-trico', 'Le van Trico');
}

export default async function Van() {
  const [page, articles] = await Promise.all([entry(cms.van), collection(cms.articles)]);
  return <><Heading title={page.title || 'Le van Trico'} intro={page.intro} cover={page.image?.data} coverFit="contain" />
    <section className="wrap listing" id="list"><SectionTitle title="Aménager son van" /><Cards items={articles} makeHref={(item) => articlePath(item.slug)} /></section></>;
}
