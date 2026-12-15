import { useState } from 'react';
import { PageHeader, Img, Lightbox } from '../components/Media.jsx';
import { GALLERY_IMAGES, GALLERY_VIDEOS } from '../data/site.js';

export default function Gallery() {
  const [active, setActive] = useState(null);
  return (
    <>
      <PageHeader title="Gallery" subtitle="A glimpse into our cultural celebrations and community moments." />
      <section className="section">
        <div className="container">
          <h2 className="section-title">📸 Event photos</h2>
          <div className="gallery-grid">
            {GALLERY_IMAGES.map((g) => (
              <button key={g.src} className="gallery-item" onClick={() => setActive(g)}>
                <Img src={g.src} alt={g.caption} />
                <span>{g.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">🎥 Event videos</h2>
          <div className="video-grid">
            {GALLERY_VIDEOS.map((v) => (
              <video key={v} src={v} controls playsInline preload="metadata" />
            ))}
          </div>
        </div>
      </section>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
