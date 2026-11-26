import Link from 'next/link';

export default function NotFound() {
  return <section className="wrap page-heading"><p className="eyebrow">Page introuvable</p><h1>Un détour de trop ?</h1><Link className="button button-dark" href="/">Retour à l’accueil</Link></section>;
}
