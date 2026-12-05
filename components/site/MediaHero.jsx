'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import SIcon from './SIcon.jsx';
import FiberArt from './FiberArt.jsx';

const DURATION = 7000;

// Hero sinematik: latar berganti (gambar/video dari CMS), parallax mengikuti kursor & scroll,
// daftar bernomor di kanan sebagai navigasi.
export default function MediaHero({ slides }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const root = useRef(null);
  const n = slides.length;
  const go = useCallback((i) => setIdx((i + n) % n), [n]);

  useEffect(() => {
    if (n < 2 || paused) return undefined;
    const t = setTimeout(() => go(idx + 1), DURATION);
    return () => clearTimeout(t);
  }, [idx, paused, n, go]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const set = (k, v) => el.style.setProperty(k, v);
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      set('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      set('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; set('--sy', String(Math.min(window.scrollY, 900))); });
    };
    el.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { el.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const s = slides[idx];
  const href = s.cta_url && s.cta_url !== '#' ? s.cta_url : '/artikel';
  const external = /^https?:/i.test(href);

  return (
    <section className="m-hero" ref={root} aria-roledescription="carousel" aria-label="Sorotan">
      <div className="m-hero-bg" aria-hidden="true">
        {slides.map((sl, i) => (
          <div key={sl.id} className={`m-hero-layer art-${i % 3}${i === idx ? ' on' : ''}`}>
            {sl.media_url ? (sl.media_type === 'video'
              ? <video src={sl.media_url} autoPlay muted loop playsInline preload="metadata" />
              : <img src={sl.media_url} alt="" />) : <FiberArt />}
          </div>
        ))}
      </div>

      <div className="x-wrap m-hero-in">
        <div className="m-hero-copy" key={s.id}>
          {s.eyebrow ? <p className="m-kicker">{s.eyebrow}</p> : null}
          <h1>
            {String(s.title || '').split(/\s+/).map((w, i) => (
              <span className="m-word" key={i}><span style={{ animationDelay: `${i * 70}ms` }}>{w}</span> </span>
            ))}
          </h1>
          {s.description ? <p className="m-hero-desc">{s.description}</p> : null}
          {external
            ? <a href={href} className="m-cta" target="_blank" rel="noreferrer">{s.cta_label || 'Baca Artikel'} <SIcon name="arrow" size={16} /></a>
            : <Link href={href} className="m-cta">{s.cta_label || 'Baca Artikel'} <SIcon name="arrow" size={16} /></Link>}
        </div>

        {n > 1 && (
          <ol className="m-index" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {slides.map((sl, i) => (
              <li key={sl.id}>
                <button type="button" className={i === idx ? 'on' : ''} aria-current={i === idx} onClick={() => go(i)}>
                  <span>{sl.eyebrow || sl.title}</span>
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {i === idx && <i key={`${idx}-${paused}`} style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
