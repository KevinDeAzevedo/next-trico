import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Cards, Heading } from '@/components/editorial';
import { cms, newsPath, newsPagePath } from '@/lib/routes';
import { entry, read } from '@/lib/strapi';
import { seo } from '@/lib/seo';

async function pageNumber(searchParams) {
  const { page } = await searchParams;
  if (page === undefined) redirect(newsPagePath(1));
  if (typeof page !== 'string' || !/^[1-9]\d*$/.test(page) || !Number.isSafeInteger(Number(page))) notFound();
  return Number(page);
}

export async function generateMetadata({ searchParams }) {
  const page = await pageNumber(searchParams);
  return seo(await entry(cms.newsPage), newsPagePath(page), page > 1 ? 'Breaking News — Page ' + page : 'Breaking News', { paged: page > 1 });
}

export default async function News({ searchParams }) {
  const page = await pageNumber(searchParams);
  const [intro, result] = await Promise.all([entry(cms.newsPage), read(cms.news + '&pagination[page]=' + page)]);
  const count = result.meta?.pagination?.pageCount || 0;
  if (page > Math.max(count, 1)) notFound();
  return <><Heading title={intro.title || 'Breaking News'} intro={intro.intro} />
    <section className="wrap listing" id="list" aria-label="Actualités">
      <Cards titleElement="h2" items={result.data || []} makeHref={(item) => newsPath(item.id)} />
      {count > 1 && <nav className="pagination" aria-label="Pages des actualités">
        {page > 1 && <Link href={newsPagePath(page - 1)}>← Précédente</Link>}
        <span>Page {page} sur {count}</span>
        {page < count && <Link href={newsPagePath(page + 1)}>Suivante →</Link>}
      </nav>}
    </section></>;
}
