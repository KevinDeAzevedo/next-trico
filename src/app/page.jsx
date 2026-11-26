import { HeroVideo } from '@/components/hero-video';
import Link from 'next/link';
import { ButtonLink, Cards, Countries, Photo, SectionTitle } from '@/components/editorial';
import { cms, articlePath, locationPath, newsPath } from '@/lib/routes';
import { collection, entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

export async function generateMetadata() {
  return seo(await entry(cms.home), '/', 'Trico on the Road | Entre voyages et détours');
}

export default async function Home() {
  const [home, journal, van, stories, countries, articles, news] = await Promise.all([
    entry(cms.home), entry(cms.journal), entry(cms.van), entry(cms.latest),
    collection(cms.countries), collection(cms.articles), entry(cms.news),
  ]);
  const latestNews = news?.[0];
  return <>
    <section className="home-hero">
      <Photo src="/pyrenees.webp" alt="" priority sizes="100vw" className="home-hero-image" />
      <HeroVideo />
      <div className="wrap hero-copy">
        <p className="eyebrow">Voyage &amp; van aménagé</p>
        <h1>{home.firstTitle || 'Entre voyages et détours'}</h1>
        <p>{journal.intro}</p>
        <ButtonLink href="/carnet-de-route">Explorer le carnet de route</ButtonLink>
      </div>
    </section>
    {latestNews && <div className="news-strip"><div className="wrap"><Link href={newsPath(latestNews.id)}><strong>Breaking News</strong><span>{latestNews.title}<span aria-hidden="true">&nbsp;↗</span></span></Link></div></div>}
    <section className="wrap section-space">
      <SectionTitle title="Les derniers articles" link="/carnet-de-route" action="Tout le carnet" />
      <Cards items={stories.filter((item) => item.country?.data?.slug)} makeHref={(item) => locationPath(item.country.data.slug, item.slug)} />
    </section>
    <section className="destination-section"><div className="wrap section-space" id="list">
      <SectionTitle title="Carnet de route" link="/carnet-de-route" action="Toutes les destinations" />
      <Countries items={countries} />
    </div></section>
    <section className="wrap section-space" id="fabrication-du-van-trico">
      <div className="feature">
        <div><h2>{home.secondTitle || 'La fabrication du van'}</h2><p>{van.intro}</p><ButtonLink href="/le-van-trico" className="button-dark">Découvrir le van</ButtonLink></div>
        <Photo src="/trico-van.webp" alt="Le van Trico" />
      </div>
      <Cards items={articles.slice(-2)} makeHref={(item) => articlePath(item.slug)} />
    </section>
    <section className="about-section"><div className="wrap section-space about">
      <Photo media={home.avatar} alt="Kévin et Célestine" />
      <div><h2>{home.thirdTitle || 'À deux, nous allons plus loin !'}</h2><p>{home.aboutUs}</p><ButtonLink href="/contact" className="button-dark">Nous écrire</ButtonLink></div>
    </div></section>
  </>;
}
