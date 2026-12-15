import { useEffect, useState, useCallback } from 'react';
import { Img } from './Media.jsx';

export default function Carousel({ slides, interval = 5000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [go, interval, paused]);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, idx) => (
        <div key={s.src} className={`slide ${idx === i ? 'active' : ''}`} aria-hidden={idx !== i}>
          <Img src={s.src} alt={s.caption} />
          <div className="slide-caption">{s.caption}</div>
        </div>
      ))}
      <button className="car-btn prev" onClick={() => go(-1)} aria-label="Previous slide">‹</button>
      <button className="car-btn next" onClick={() => go(1)} aria-label="Next slide">›</button>
      <div className="dots">
        {slides.map((s, idx) => (
          <button
            key={s.src}
            className={idx === i ? 'on' : ''}
            onClick={() => setI(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
