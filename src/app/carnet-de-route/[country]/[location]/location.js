import { notFound, permanentRedirect } from 'next/navigation';
import { cms, locationImagePath, locationPath } from '@/lib/routes';
import { first } from '@/lib/strapi';

export async function loadLocation(params, imageKind) {
  const { country, location } = await params;
  const item = await first(cms.location(location));
  if (!item?.country) notFound();
  const path = locationPath(item.country.slug, item.slug);
  if (country !== item.country.slug) permanentRedirect(imageKind ? locationImagePath(path, imageKind) : path);
  return { item, path };
}
