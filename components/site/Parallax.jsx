'use client';

import { useEffect } from 'react';

// Satu loop untuk semua elemen [data-par="kecepatan"]. Posisi dihaluskan (lerp) supaya mulus.
// Memakai properti CSS `translate`, jadi tidak bentrok dengan transform untuk hover/animasi.
export default function Parallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const current = new WeakMap();
    let raf = 0;
    const frame = () => {
      raf = 0;
      let moving = false;
      const mid = window.innerHeight / 2;
      document.querySelectorAll('[data-par]').forEach((el) => {
        // diukur dari induknya, yang tidak ikut bergeser
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const target = (r.top + r.height / 2 - mid) * -Number(el.dataset.par);
        const prev = current.get(el) ?? target;
        const next = prev + (target - prev) * 0.12;
        if (Math.abs(target - next) > 0.3) moving = true;
        current.set(el, next);
        el.style.translate = `0 ${next.toFixed(1)}px`;
      });
      if (moving) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    kick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    const mo = new MutationObserver(kick);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { cancelAnimationFrame(raf); mo.disconnect(); window.removeEventListener('scroll', kick); window.removeEventListener('resize', kick); };
  }, []);
  return null;
}
