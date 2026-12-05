'use client';

import { useEffect, useState } from 'react';

const SIZES = [15, 17, 19, 21];

// Alat baca: progres, ukuran huruf, kembali ke atas, zoom gambar, dan animasi muncul per blok.
export default function ReadingTools({ target, minutes = 0 }) {
  const [pct, setPct] = useState(0);
  const [size, setSize] = useState(1);
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem('x-read-size'));
      if (window.localStorage.getItem('x-read-size') !== null && SIZES[saved]) setSize(saved);
    } catch { /* penyimpanan tidak tersedia */ }
  }, []);

  useEffect(() => {
    document.querySelector(target)?.style.setProperty('--read-size', `${SIZES[size]}px`);
  }, [size, target]);

  useEffect(() => {
    const root = document.querySelector(target);
    if (!root) return undefined;
    const update = () => {
      const r = root.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight * 0.4);
      setPct(Math.round(Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / span)) * 100));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    // hanya blok yang masih di bawah layar yang disembunyikan dulu
    let io;
    const hidden = [];
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('r-in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -8% 0px' });
      [...root.children].forEach((el) => {
        // judul tidak ikut digeser, supaya posisi lompatan daftar isi tepat
        if (/^(H[1-6]|STYLE)$/.test(el.tagName) || el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('r-wait'); hidden.push(el); io.observe(el);
      });
    }

    const click = (e) => {
      const img = e.target.closest('img');
      if (img && !img.closest('a, .xi-logo-marquee')) setZoom({ src: img.currentSrc || img.src, alt: img.alt });
    };
    root.addEventListener('click', click);
    return () => {
      io?.disconnect();
      hidden.forEach((el) => el.classList.remove('r-wait', 'r-in'));
      root.removeEventListener('click', click);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [target]);

  useEffect(() => {
    if (!zoom) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setZoom(null); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [zoom]);

  const pick = (n) => {
    setSize(n);
    try { window.localStorage.setItem('x-read-size', String(n)); } catch { /* abaikan */ }
  };
  const left = Math.ceil(minutes * (1 - pct / 100));

  return (
    <>
      <div className="r-tools">
        <div className="r-meter">
          <b>{pct}<small>%</small></b>
          <span><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
          <em>{pct >= 100 ? 'Selesai dibaca' : minutes ? `± ${left} menit lagi` : 'Progres baca'}</em>
        </div>
        <div className="r-size" role="group" aria-label="Ukuran huruf">
          <button type="button" onClick={() => pick(size - 1)} disabled={size === 0} aria-label="Perkecil huruf">A−</button>
          <button type="button" onClick={() => pick(size + 1)} disabled={size === SIZES.length - 1} aria-label="Perbesar huruf">A+</button>
        </div>
        <button type="button" className="r-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ Ke atas</button>
      </div>
      {zoom ? (
        <button type="button" className="r-zoom" onClick={() => setZoom(null)} aria-label="Tutup gambar" autoFocus>
          <img src={zoom.src} alt={zoom.alt} />
          <span>Klik atau tekan Esc untuk menutup</span>
        </button>
      ) : null}
    </>
  );
}
