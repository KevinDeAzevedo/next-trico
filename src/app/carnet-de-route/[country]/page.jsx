import { TravelFacts } from '@/components/travel-facts';
import { notFound } from 'next/navigation';
import { Cards, Heading, SectionTitle } from '@/components/editorial';
import { cms, countryPath, locationPath } from '@/lib/routes';
import { entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

async function country(params) {
  const item = await entry(cms.country((await params).country));
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }) {
  const item = await country(params);
  return seo({ ...item, intro: item.introduction }, countryPath(item.slug), 'Road trip en ' + item.name);
}

export default async function Country({ params }) {
  const item = await country(params);
  const locations = [...(item.locations?.data || [])].reverse();
  const stats = [
    ['Jours sur place', 'days'],
    ['Kilomètres parcourus', 'distance'],
    ['Sites naturels', 'naturespot'],
    ['Sites culturels', 'culturespot'],
  ].map(([label, key]) => [label, locations.reduce((sum, story) => sum + (Number(story[key]) || 0), 0), key]);
  return <><Heading title={'Road trip en ' + item.name} cover={item.cover?.data} crumbs={[[ 'Carnet de route', '/carnet-de-route' ]]} />
    <section className="wrap listing" id="list">
      <div className="country-intro"><h2>{item.subtitle}</h2><p>{item.introduction}</p></div>
      {stats.some(([, value]) => value > 0) && <TravelFacts country items={stats.map(([label, value, key]) => [label, value.toLocaleString('fr-FR'), key])} />}
      <SectionTitle title="Articles du carnet" />
      <Cards items={locations} makeHref={(story) => locationPath(item.slug, story.slug)} />
    </section></>;
}
