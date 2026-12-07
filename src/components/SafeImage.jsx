import { useState } from 'react';
import { FALLBACK_LAND_IMAGE, FALLBACK_PROJECT_IMAGE } from '../assets/fallbackImages';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackType = 'land',
  loading = 'lazy',
}) {
  const fallback =
    fallbackType === 'project' ? FALLBACK_PROJECT_IMAGE : FALLBACK_LAND_IMAGE;
  const [failedSrc, setFailedSrc] = useState(null);

  const effectiveSrc = !src || failedSrc === src ? fallback : src;

  return (
    <img
      src={effectiveSrc}
      alt={alt || 'Landora Estates Property'}
      className={className}
      loading={loading}
      onError={() => {
        if (src && failedSrc !== src) {
          setFailedSrc(src);
        }
      }}
    />
  );
}
