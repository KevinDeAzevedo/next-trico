import { notFound, permanentRedirect } from 'next/navigation';
import { cms, locationImagePath, locationPath } from '@/lib/routes';
import { entry } from '@/lib/strapi';

export async function loadLocation(params, imageKind) {
  const { country, location } = await params;
  const item = await entry(cms.location(location));
  if (!item?.country?.data) notFound();
  const path = locationPath(item.country.data.slug, item.slug);
  if (country !== item.country.data.slug) permanentRedirect(imageKind ? locationImagePath(path, imageKind) : path);
  return { item, path };
}
