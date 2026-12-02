import { cache } from 'react';

export const strapiUrl = (process.env.STRAPI_URL || 'https://strapi.trico-ontheroad.com').replace(/\/$/, '');

function normalize(value) {
  if (Array.isArray(value)) return value.map(normalize);
  if (!value || typeof value !== 'object') return value;
  const { attributes, ...rest } = value;
  return Object.fromEntries(Object.entries({ ...rest, ...attributes }).map(([key, field]) => [key, normalize(field)]));
}

export const read = cache(async (path) => {
  const token = process.env.STRAPI_TOKEN;
  if (!token) throw new Error('Renseignez STRAPI_TOKEN pour lire le CMS.');
  const response = await fetch(strapiUrl + path, {
    headers: { Authorization: 'Bearer ' + token },
    cache: 'no-store',
    signal: AbortSignal.timeout(12000),
    redirect: 'error',
  });
  if (response.status === 404) return { data: null };
  if (!response.ok) throw new Error('Strapi a répondu HTTP ' + response.status + ' pour ' + path.split('?')[0]);
  return normalize(await response.json());
});

export async function entry(path) {
  return (await read(path)).data;
}

// First match of a filtered collection query (e.g. lookup by slug).
export async function first(path) {
  const { data } = await read(path);
  return (Array.isArray(data) ? data[0] : data) ?? null;
}

export async function collection(path) {
  const first = await read(path);
  const count = first.meta?.pagination?.pageCount || 1;
  const later = await Promise.all(Array.from({ length: count - 1 }, (_, i) =>
    read(path + (path.includes('?') ? '&' : '?') + 'pagination[page]=' + (i + 2))
  ));
  return [...(first.data || []), ...later.flatMap(({ data }) => data || [])];
}

export function mediaUrl(media) {
  const url = (media?.data ?? media)?.url;
  if (!url) return null;
  return new URL(url, strapiUrl).href;
}
