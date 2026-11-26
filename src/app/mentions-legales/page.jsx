import { Heading, RichText } from '@/components/editorial';
import { cms } from '@/lib/routes';
import { entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

export async function generateMetadata() {
  return seo(await entry(cms.legal), '/mentions-legales', 'Mentions légales');
}

export default async function Legal() {
  const item = await entry(cms.legal);
  return <><Heading title={item.title || 'Mentions légales'} /><div className="wrap story"><RichText content={item.content} /></div></>;
}
