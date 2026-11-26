'use client';

import { useId, useRef } from 'react';

export function Share({ title, url }) {
  const dialog = useRef(null);
  const headingId = useId();
  const address = encodeURIComponent(url);
  const subject = encodeURIComponent(title);

  return <div className="share">
    <button className="button" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
      Partager l’article <span aria-hidden="true">↗</span>
    </button>
    <dialog className="share-dialog" ref={dialog} aria-labelledby={headingId}>
      <div className="share-dialog-header">
        <h2 id={headingId}>Partager l’article</h2>
        <form method="dialog">
          <button className="share-close" type="submit" aria-label="Fermer">×</button>
        </form>
      </div>
      <ul className="share-options">
        <li><a className="button" href={`mailto:?subject=${subject}&body=${address}`}>E-mail</a></li>
        <li><a className="button" href={`https://www.facebook.com/sharer/sharer.php?u=${address}`} target="_blank" rel="noopener noreferrer">Facebook <span aria-hidden="true">↗</span></a></li>
        <li><a className="button" href={`https://twitter.com/intent/tweet?text=${subject}&url=${address}`} target="_blank" rel="noopener noreferrer">X <span aria-hidden="true">↗</span></a></li>
      </ul>
    </dialog>
  </div>;
}
