import { m } from 'framer-motion';
import { useId } from 'react';
import { ease } from './Reveal';

/* 4 blobs únicos en coordenadas objectBoundingBox (rango 0-1) */
const BLOBS = [
  /* 0 · oval, ligeramente izquierda */
  'M .50 .08 C .68 .04 .92 .22 .92 .42 C .92 .62 .78 .90 .60 .93 C .44 .97 .22 .94 .12 .80 C .02 .68 .04 .44 .08 .30 C .14 .14 .34 .04 .50 .08 Z',
  /* 1 · más alto, ligeramente descentrado */
  'M .52 .06 C .70 .02 .94 .18 .95 .40 C .96 .62 .82 .88 .62 .94 C .46 .99 .24 .96 .12 .82 C .00 .68 .02 .44 .10 .28 C .18 .12 .38 .04 .52 .06 Z',
  /* 2 · más ancho, cuadrangular */
  'M .46 .10 C .64 .04 .90 .20 .92 .44 C .94 .66 .80 .88 .58 .94 C .40 .99 .18 .94 .08 .78 C -.02 .62 .02 .40 .12 .26 C .22 .12 .34 .10 .46 .10 Z',
  /* 3 · asimétrico, pesado a la derecha */
  'M .54 .06 C .74 .02 .96 .20 .96 .44 C .96 .66 .80 .88 .60 .94 C .42 .99 .18 .92 .08 .75 C -.02 .58 .04 .36 .14 .22 C .26 .08 .40 .06 .54 .06 Z',
];

export function BlobImage({ src, alt = '', blobIndex = 0, href, delay = 0.15 }) {
  const uid = useId();
  const clipId = `blob${uid.replace(/[^a-z0-9A-Z]/g, '')}`;
  const path = BLOBS[blobIndex % BLOBS.length];

  const inner = (
    <m.div
      className="blob-img"
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.2, ease, delay }}
    >
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="blob-defs">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={path} />
          </clipPath>
        </defs>
      </svg>
      <div className="blob-sizer" style={{ clipPath: `url(#${clipId})` }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
    </m.div>
  );

  if (!href) return inner;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="blob-link">
      {inner}
    </a>
  );
}
