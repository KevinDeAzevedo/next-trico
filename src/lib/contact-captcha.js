import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';

function sign(challenge) {
  const secret = process.env.STRAPI_FORM_TOKEN || process.env.STRAPI_TOKEN;
  return createHmac('sha256', secret).update('contact-captcha:' + challenge).digest();
}

export function createContactCaptcha() {
  const left = randomInt(1, 10);
  const right = randomInt(1, 10);
  const expires = Date.now() + 30 * 60 * 1000;
  const challenge = `${left}.${right}.${expires}`;
  return { left, right, token: challenge + '.' + sign(challenge).toString('hex') };
}

export function verifyContactCaptcha(token, answer) {
  if (typeof token !== 'string' || typeof answer !== 'string') return false;
  const match = /^([1-9])\.([1-9])\.(\d{13})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return false;
  const [, left, right, expires, signature] = match;
  if (Number(expires) <= Date.now()) return false;
  return timingSafeEqual(sign(`${left}.${right}.${expires}`), Buffer.from(signature, 'hex'))
    && answer.trim() === String(Number(left) + Number(right));
}
