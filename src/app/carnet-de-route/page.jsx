import { Countries, Heading } from '@/components/editorial';
import { cms } from '@/lib/routes';
import { collection, entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

export async function generateMetadata() {
  return seo(await entry(cms.journal), '/carnet-de-route', 'Carnet de route');
}

export default async function Journal() {
  const [page, countries] = await Promise.all([entry(cms.journal), collection(cms.countries)]);
  return <><Heading title={page.title || 'Carnet de route'} intro={page.intro} />
    <section className="wrap listing" id="list" aria-label="Destinations"><Countries items={countries} /></section></>;
}
