import { useState } from 'react';
import { webImage } from '../lib/images';

export default function Img({ src, alt = '', sizes = '100vw', className = '', position, eager = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  // Fall back to the original file when it has no web-sized copy yet
  const image = failedSrc === src ? { src } : webImage(src);

  return (
    <img
      {...image}
      sizes={image.srcSet ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedSrc(src)}
      style={position && { objectPosition: position }}
      className={className}
    />
  );
}
