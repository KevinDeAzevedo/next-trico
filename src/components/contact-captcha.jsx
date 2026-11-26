'use client';

export function ContactCaptcha({ left, right, token }) {
  return <>
    <input type="hidden" name="captchaToken" value={token} />
    <label className="contact-captcha">
      Combien font {left} + {right} ?
      <input name="captchaAnswer" inputMode="numeric" autoComplete="off" required maxLength={2}
        onChange={(event) => {
          const input = event.currentTarget;
          input.setCustomValidity(input.value && input.value.trim() !== String(left + right) ? 'Vérifie le résultat de l’addition.' : '');
        }} />
    </label>
  </>;
}
