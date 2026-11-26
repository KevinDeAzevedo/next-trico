'use client';

import Image from 'next/image';
import { useState } from 'react';

export function ProgressiveImage({ src, unoptimized, preload, style, onLoad, ...props }) {
  const [previewReady, setPreviewReady] = useState(false);
  const [finished, setFinished] = useState(false);
  const preview = !unoptimized && !/\.(svg|gif)(?:[?#]|$)/i.test(src)
    ? '/_next/image?url=' + encodeURIComponent(src) + '&w=32&q=75'
    : null;

  return <>
    {preview && <span className="photo-preview" aria-hidden="true" data-finished={finished || undefined}>
      <img src={preview} alt="" loading={preload ? 'eager' : 'lazy'} decoding="async"
        style={style} onLoad={() => setPreviewReady(true)} />
    </span>}
    <Image {...props} src={src} unoptimized={unoptimized} preload={preload} style={style}
      className="progressive-image" data-preview-visible={previewReady && !finished || undefined}
      onLoad={(event) => {
        onLoad?.(event);
        setFinished(true);
      }} onError={() => setFinished(true)} />
  </>;
}
