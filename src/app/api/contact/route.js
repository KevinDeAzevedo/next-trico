import { verifyContactCaptcha } from '@/lib/contact-captcha';
import { strapiUrl } from '@/lib/strapi';
import { cms } from '@/lib/routes';

export async function POST(request) {
  const result = (state) => new Response(null, { status: 303, headers: { Location: '/contact?envoi=' + state } });
  const token = process.env.STRAPI_FORM_TOKEN;
  if (request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 });
  const length = Number(request.headers.get('content-length'));
  if (length > 24000) return new Response(null, { status: 413 });
  try {
    const fields = await request.formData();
    if (fields.get('website')) return result('ok');
    if (!verifyContactCaptcha(fields.get('captchaToken'), fields.get('captchaAnswer'))) return result('captcha');
    if (!token) return result('erreur');
    const name = String(fields.get('name') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const message = String(fields.get('message') || '').trim();
    if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000) return result('erreur');
    const response = await fetch(strapiUrl + cms.form, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { name, email, message } }),
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    });
    return result(response.ok ? 'ok' : 'erreur');
  } catch {
    return result('erreur');
  }
}
