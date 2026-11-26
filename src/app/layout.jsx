import Link from 'next/link';
import { CookieConsent } from '@/components/cookie-consent';
import { indexable, site, siteName } from '@/lib/seo';
import './theme.css';
import './globals.css';

export const dynamic = 'force-dynamic';
export const metadata = {
  metadataBase: new URL(site),
  title: siteName,
  robots: { index: indexable, follow: indexable },
  icons: { icon: '/icon.png', apple: '/apple-icon.png' },
};

const links = [
  ['/carnet-de-route', 'Carnet de route'],
  ['/le-van-trico', 'Le van Trico'],
  ['/news', 'Breaking News'],
  ['/contact', 'Nous écrire'],
];

const socialLinks = [
  ['Instagram', 'https://www.instagram.com/trico_ontheroad/', '/social/instagram.svg'],
  ['TikTok', 'https://www.tiktok.com/@trico_ontheroad', '/social/tiktok.svg'],
];

function SocialLinks() {
  return <div className="social-links">{socialLinks.map(([name, href, icon]) => (
    <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
      <span aria-hidden="true" style={{ maskImage: `url(${icon})` }} />
    </a>
  ))}</div>;
}

export default function Layout({ children }) {
  const gtmId = process.env.GTM?.trim();
  return <html lang="fr"><body>
    <a href="#contenu" className="skip-link">Aller au contenu</a>
    <header className="site-header">
      <div className="wrap nav-row">
        <Link className="brand" href="/" aria-label="Trico on the Road, accueil"><img src="/logo-trico.svg" alt="" width="52" height="52" /><span>Trico on<br />the Road</span></Link>
        <nav aria-label="Navigation principale" className="desktop-nav">{links.map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}</nav>
        <div className="header-actions">
          <SocialLinks />
          <details className="mobile-nav">
            <summary>Menu <span aria-hidden="true">☰</span></summary>
            <nav aria-label="Navigation mobile">{links.map(([href, name]) => <a key={href} href={href}>{name}</a>)}</nav>
          </details>
        </div>
      </div>
    </header>
    <main id="contenu">{children}</main>
    <footer className="site-footer"><div className="wrap footer-row">
      <Link href="/" className="brand"><img src="/logo-trico.svg" alt="" width="60" height="60" /><span>Trico on the Road</span></Link>
      <nav aria-label="Pied de page">{[...links, ['/mentions-legales', 'Mentions légales']].map(([href, name]) => <Link key={href} href={href}>{name}</Link>)}</nav>
      <SocialLinks />
      {gtmId && <CookieConsent gtmId={gtmId} />}
    </div></footer>
  </body></html>;
}
