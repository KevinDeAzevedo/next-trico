import { ProgressiveImage } from './progressive-image';
import Link from 'next/link';
import Markdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import { rehypeContentAnchors } from '@/lib/content-anchors';
import { Share } from './story-actions';
import { ArticlePhoto } from './article-photo';
import { mediaUrl, strapiUrl } from '@/lib/strapi';
import { articleSchema, site } from '@/lib/seo';
import { countryPath } from '@/lib/routes';

export function Photo({ media, src, alt, priority = false, sizes = '(max-width: 700px) 100vw, 50vw', className = '', as: Wrapper = 'div', fit = 'cover' }) {
  const item = media?.data ?? media;
  const url = src || mediaUrl(media);
  if (!url) return null;
  const optimizable = url.startsWith('/') || url.startsWith(strapiUrl + '/uploads/');
  const aspectRatio = fit === 'contain' && item?.width > 0 && item?.height > 0 ? `${item.width} / ${item.height}` : undefined;
  return <Wrapper className={'photo ' + className} style={{ aspectRatio }}><ProgressiveImage key={url} src={url} alt={alt ?? item?.alternativeText ?? ''} fill sizes={sizes} preload={priority} unoptimized={!optimizable} style={fit === 'contain' ? { objectFit: 'contain' } : undefined} /></Wrapper>;
}

export function ButtonLink({ href, children, className = '' }) {
  return <Link className={'button ' + className} href={href}>{children} <span aria-hidden="true">↗</span></Link>;
}

export function DateLabel({ value }) {
  if (!value || Number.isNaN(Date.parse(value))) return null;
  return <time dateTime={value}>{new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'Europe/Paris' }).format(new Date(value))}</time>;
}

export function Heading({ title, intro, label, cover, coverFit, crumbs, children }) {
  return <header className={'wrap page-heading' + (cover ? ' heading-split' : '')}>
    <div>
      {crumbs && <nav className="breadcrumbs" aria-label="Fil d’Ariane">{crumbs.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>}
      {label && <p className="eyebrow">{label}</p>}
      <h1>{title}</h1>
      {intro && <p className="lead">{intro}</p>}
      {children}
    </div>
    {cover && <Photo media={cover} priority className="heading-photo" fit={coverFit} />}
  </header>;
}

export function SectionTitle({ title, link, action }) {
  return <div className="section-title"><h2>{title}</h2>{link && <Link className="text-link" href={link}>{action} <span aria-hidden="true">↗</span></Link>}</div>;
}

export function Cards({ items, makeHref, titleElement: Title = 'h3' }) {
  return <ul className="card-grid">{items.map((item) => <li key={item.id ?? item.slug}>
    <article><Link className="card" href={makeHref(item)}>
      <Photo media={item.cover} sizes="(max-width: 700px) 92vw, 45vw" />
      <div className="card-body">
        <DateLabel value={item.date || item.publishedAt} />
        <Title className="card-title">{item.title}</Title>
        {item.intro && <p>{item.intro}</p>}
        <span className="card-arrow" aria-hidden="true">↗</span>
      </div>
    </Link></article>
  </li>)}</ul>;
}

export function Countries({ items }) {
  return <ul className="country-grid">{items.map((item) => <li key={item.slug}>
    <Link href={countryPath(item.slug)} className="country-card">
      <Photo media={item.cover} alt="" sizes="(max-width: 700px) 46vw, 30vw" />
      <div><span>{item.greeting}</span><strong>{item.name}</strong></div>
      <span aria-hidden="true" className="country-arrow">↗</span>
    </Link>
  </li>)}</ul>;
}

function contentUrl(url) {
  return url.startsWith('/uploads/') ? strapiUrl + url : defaultUrlTransform(url);
}

export function RichText({ content, article = false }) {
  if (typeof content !== 'string') return null;
  // Legacy MDX uses standalone breaks before lists and headings. Start a new
  // Markdown block there so the HTML parser does not swallow the next lines.
  const markdown = content.replace(/^ {0,3}<br[ \t]*\/?>[ \t]*(?=\r?\n[ \t]*(?:[-+*]|#{1,6})[ \t])/gim, '');
  return <div className="prose"><Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeContentAnchors]} urlTransform={contentUrl} components={{
    img: ({ src, alt, title }) => {
      if (!src) return null;
      const description = alt || title || '';
      if (article) {
        return <ArticlePhoto key={src} src={src} alt={description} optimizable={src.startsWith('/') || src.startsWith(strapiUrl + '/uploads/')} />;
      }
      return <Photo src={src} alt={description} sizes="(max-width: 760px) 94vw, 720px" className="in-text-photo" as="span" />;
    },
  }}>{markdown}</Markdown></div>;
}

export function Story({ item, path, crumbs, share = false, children }) {
  const photos = item.slideshow?.data || [];
  return <article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(item, path, crumbs)).replace(/</g, '\\u003c') }} />
    <Heading title={item.title} intro={item.intro} cover={item.cover?.data} crumbs={crumbs}>
      <DateLabel value={item.date || item.publishedAt} />
    </Heading>
    <div className="wrap story">
      {children}
      <RichText content={item.content} article />
      {!!photos.length && <section className="gallery" aria-label="Galerie photo">{photos.map((photo) => {
        const url = mediaUrl(photo);
        return url && <a key={photo.id || url} href={url} target="_blank" rel="noreferrer" aria-label={photo.alternativeText || 'Agrandir la photo'}><Photo media={photo} sizes="(max-width: 600px) 90vw, 360px" /></a>;
      })}</section>}
      {share && <Share title={item.title} url={site + path} />}
      <Link className="text-link" href={crumbs.at(-1)[1]}>← {crumbs.at(-1)[0]}</Link>
    </div>
    <a className="back-to-top" href="#top" aria-label="Retour en haut de la page" title="Retour en haut">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </a>
  </article>;
}
