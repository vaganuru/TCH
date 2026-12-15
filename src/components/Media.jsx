import { useState } from 'react';

// Image with a graceful placeholder if the file is missing
export function Img({ src, alt = '', className = '', ...rest }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <span>🪔</span>
      </div>
    );
  }
  return (
    <img src={src} alt={alt} className={className} loading="lazy" onError={() => setBroken(true)} {...rest} />
  );
}

export function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

// Click-to-enlarge lightbox
export function Lightbox({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox-close" aria-label="Close" onClick={onClose}>×</button>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.caption || ''} />
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    </div>
  );
}
