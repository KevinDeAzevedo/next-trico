import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import { locationImageSize } from '@/lib/routes';
import { mediaUrl, strapiUrl } from '@/lib/strapi';
import { loadLocation } from './location';

const width = locationImageSize.opengraph.width;
const assets = join(process.cwd(), 'public');
const inline = (bytes, type) => `data:image/${type};base64,${bytes.toString('base64')}`;

async function coverImage(cover) {
  try {
    const url = mediaUrl(cover?.data?.formats?.large || cover);
    if (!url?.startsWith(strapiUrl + '/uploads/')) return null;
    const response = await fetch(url, { signal: AbortSignal.timeout(5000), redirect: 'error' });
    if (response.ok) {
      return await sharp(Buffer.from(await response.arrayBuffer())).autoOrient().resize({
        width, height: width, fit: 'inside', withoutEnlargement: true,
      }).jpeg({ quality: 82 }).toBuffer();
    }
  } catch (error) {
    console.warn('Couverture indisponible pour une image de partage', error.message);
  }
  return null;
}

export async function shareImage(params, kind) {
  const { item } = await loadLocation(params, kind);
  const { height } = locationImageSize[kind];
  const [cover, logo, portrait] = await Promise.all([
    coverImage(item.cover),
    readFile(join(assets, 'og/Logo-trico-2023.png')),
    readFile(join(assets, 'og/trico-nous.png')),
  ]);
  const photo = inline(cover || await sharp(join(assets, 'pyrenees.webp')).jpeg().toBuffer(), 'jpeg');
  const title = item.title;
  const fontSize = title.length > 115 ? 38 : title.length > 75 ? 46 : 56;

  return new ImageResponse(
    <div style={{ display: 'flex', width, height, backgroundColor: '#13241d', color: '#fff', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '42px 84px' }}>
      <img src={photo} alt="" width={width} height={height} style={{ position: 'absolute', left: 0, top: 0, objectFit: 'cover' }} />
      <div style={{ position: 'absolute', left: 0, top: 0, width, height, backgroundImage: 'linear-gradient(180deg, rgba(19,36,29,.45), rgba(19,36,29,.93))' }} />
      <img src={inline(logo, 'png')} alt="" style={{ position: 'absolute', right: 48, top: 38, width: 100, height: 74, objectFit: 'contain' }} />
      <div style={{ display: 'flex', position: 'relative', flexShrink: 0, alignItems: 'center', justifyContent: 'center', width: 270, height: 270, borderRadius: 135, overflow: 'hidden', border: '3px solid #f2e8b5' }}>
        <img src={photo} alt="" width={264} height={264} style={{ position: 'absolute', left: 0, top: 0, objectFit: 'cover' }} />
        <img src={inline(portrait, 'png')} alt="" width={144} height={144} />
      </div>
      <div style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', marginTop: 26, fontSize, lineHeight: 1.12, fontWeight: 700, overflowWrap: 'break-word' }}>{title}</div>
    </div>,
    {
      width,
      height,
      headers: { 'Cache-Control': cover ? 'public, max-age=300, s-maxage=3600, stale-while-revalidate=3600' : 'public, max-age=60' },
    },
  );
}
