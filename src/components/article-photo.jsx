'use client';

import { ProgressiveImage } from './progressive-image';
import { useState } from 'react';

export function ArticlePhoto({ src, alt, optimizable }) {
  const [portrait, setPortrait] = useState(false);

  return <span className="in-text-photo" data-portrait={portrait || undefined}>
    <ProgressiveImage src={src} alt={alt} width={0} height={0} sizes="(max-width: 760px) 94vw, 720px"
      unoptimized={!optimizable} onLoad={({ currentTarget: image }) => {
        setPortrait(image.naturalHeight > image.naturalWidth);
      }} />
  </span>;
}
