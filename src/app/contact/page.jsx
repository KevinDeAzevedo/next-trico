import { ContactCaptcha } from '@/components/contact-captcha';
import { createContactCaptcha } from '@/lib/contact-captcha';
import { Photo } from '@/components/editorial';
import { cms } from '@/lib/routes';
import { entry } from '@/lib/strapi';
import { seo } from '@/lib/seo';

export async function generateMetadata() {
  return seo(await entry(cms.contact), '/contact', 'Nous écrire');
}

export default async function Contact({ searchParams }) {
  const [item, query] = await Promise.all([entry(cms.contact), searchParams]);
  const captcha = createContactCaptcha();
  return <><header className="wrap page-heading contact-heading">
    <Photo media={item.avatar} priority sizes="(max-width: 760px) 112px, 144px" className="contact-portrait" />
    <h1>{item.title || 'Nous écrire'}</h1>
    {item.intro && <p className="lead">{item.intro}</p>}
  </header>
    <div className="wrap story"><form className="contact-form" action="/api/contact" method="post">
      <label>Nom et prénom<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Adresse e-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
      <label>Message<textarea name="message" rows={7} required maxLength={5000} /></label>
      <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <ContactCaptcha {...captcha} />
      {query.envoi === 'captcha' && <p role="alert">La vérification a échoué ou a expiré. Réponds à la nouvelle addition.</p>}
      <button className="button button-dark" type="submit">Envoyer le message <span aria-hidden="true">↗</span></button>
      {query.envoi === 'ok' && <p role="status">Ton message a bien été envoyé.</p>}
      {query.envoi === 'erreur' && <p role="alert">L’envoi a échoué. Réessaie dans un instant.</p>}
    </form></div></>;
}
