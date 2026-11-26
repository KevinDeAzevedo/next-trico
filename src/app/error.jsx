'use client';

export default function ErrorPage({ reset }) {
  return <section className="wrap page-heading"><h1>Le contenu est momentanément indisponible.</h1><button type="button" className="button button-dark" onClick={reset}>Réessayer</button></section>;
}
