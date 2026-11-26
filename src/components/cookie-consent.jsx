'use client';

import { GoogleTagManager } from '@next/third-parties/google';
import { useState, useSyncExternalStore } from 'react';

const storageKey = 'trico-cookie-consent';
const changeEvent = 'trico-cookie-consent-change';

function getConsent() {
  try {
    const value = localStorage.getItem(storageKey);
    return value === 'accepted' || value === 'refused' ? value : null;
  } catch {
    return null;
  }
}

function subscribe(update) {
  function onStorage(event) {
    if (event.key !== storageKey && event.key !== null) return;
    if (event.newValue !== 'accepted' && (event.key === null || event.oldValue === 'accepted')) {
      window.location.reload();
    } else {
      update();
    }
  }

  window.addEventListener('storage', onStorage);
  window.addEventListener(changeEvent, update);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(changeEvent, update);
  };
}

export function CookieConsent({ gtmId }) {
  const consent = useSyncExternalStore(subscribe, getConsent, () => undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [error, setError] = useState(false);
  const isOpen = consent !== undefined && (consent === null || settingsOpen);

  function choose(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      setError(true);
      return;
    }

    if (consent === 'accepted' && value === 'refused') {
      // Removing the component alone cannot stop scripts already executed.
      window.location.reload();
      return;
    }
    setError(false);
    setSettingsOpen(false);
    window.dispatchEvent(new Event(changeEvent));
  }

  return <>
    <button className="cookie-settings" type="button" onClick={() => setSettingsOpen(true)} aria-controls="cookie-notice" aria-expanded={isOpen}>
      Gérer les cookies
    </button>
    <section id="cookie-notice" className="cookie-notice" aria-labelledby="cookie-notice-title" hidden={!isOpen}>
      <div className="cookie-notice-copy">
        <h2 id="cookie-notice-title">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 1 1-9-9 4 4 0 0 0 4 4 5 5 0 0 0 5 5Z" />
            <path d="M8 9h.01M7 14h.01M11 17h.01M14 12h.01M16 16h.01" strokeWidth="2.5" />
          </svg>
          Cookies facultatifs
        </h2>
        <p>Avec votre accord, Google Tag Manager peut charger des outils de mesure d’audience ou de publicité. Vous pouvez modifier votre choix à tout moment.</p>
      </div>
      <div className="cookie-actions">
        <button className="button" type="button" onClick={() => choose('refused')}>Refuser</button>
        <button className="button" type="button" onClick={() => choose('accepted')}>Accepter</button>
        {settingsOpen && consent !== null && <button className="cookie-settings" type="button" onClick={() => setSettingsOpen(false)}>Fermer</button>}
      </div>
      {error && <p role="alert">Votre choix n’a pas pu être enregistré dans ce navigateur.</p>}
    </section>
    {consent === 'accepted' && <GoogleTagManager gtmId={gtmId} />}
  </>;
}
