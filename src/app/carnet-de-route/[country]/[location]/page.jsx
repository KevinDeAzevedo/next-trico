import { TravelFacts } from '@/components/travel-facts';
import { Story } from '@/components/editorial';
import { countryPath, locationImagePath, locationImageSize } from '@/lib/routes';
import { seo } from '@/lib/seo';
import { loadLocation } from './location';

export async function generateMetadata({ params }) {
  const { item, path } = await loadLocation(params);
  return seo(item, path, item.title, {
    article: true,
    openGraphImage: { url: locationImagePath(path), ...locationImageSize.opengraph, alt: item.title, type: 'image/png' },
    twitterImage: { url: locationImagePath(path, 'twitter'), ...locationImageSize.twitter, alt: item.title },
  });
}

export default async function Location({ params }) {
  const { item, path } = await loadLocation(params);
  const country = item.country.data;
  const facts = [
    ['Durée', [item.days && item.days + ' j', item.hours && item.hours + ' h', item.minutes && item.minutes + ' min'].filter(Boolean).join(' '), 'duration'],
    ['Distance', item.distance && item.distance + ' km', 'distance'],
    ['Budget', typeof item.budget === 'number' ? item.budget + ' €' : item.budget, 'budget'],
    ['Déplacement', item.motion, 'motion'],
    ['Difficulté', item.difficulty, 'difficulty'],
    ['Accessibilité', item.accessibility, 'accessibility'],
  ].filter(([, value]) => value !== null && value !== undefined && value !== '' && value !== false);
  const map = typeof item.gmaps === 'string' && /^https:\/\//i.test(item.gmaps) ? item.gmaps : null;
  return <Story share item={item} path={path} crumbs={[[ 'Carnet de route', '/carnet-de-route' ], [country.name, countryPath(country.slug)]]}>
    {!!facts.length && <TravelFacts items={facts.map(([label, value, icon]) => [label, String(value), icon])} />}
    {map && <a className="text-link" href={map} target="_blank" rel="noreferrer">Voir sur la carte ↗</a>}
  </Story>;
}
