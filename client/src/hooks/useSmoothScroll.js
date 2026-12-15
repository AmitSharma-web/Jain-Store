import { useEffect } from 'react';
import Lenis from 'lenis';

function updateParallax() {
  const nodes = document.querySelectorAll('[data-parallax]');
  if (!nodes.length) return;
  const vh = window.innerHeight || 800;
  const center = vh / 2;

  for (const el of nodes) {
    const speed = Number.parseFloat(el.dataset.parallax || '0');
    if (!Number.isFinite(speed) || speed === 0) continue;
    const rect = el.getBoundingClientRect();
    const elCenter = rect.top + rect.height / 2;
    const delta = elCenter - center;
    const offset = Math.max(-110, Math.min(110, delta * speed * -0.28));
    el.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
  }
}

export default function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      anchors: { offset: -96 },
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    window.__lenis = lenis;

    let raf = 0;
    const scheduleParallax = () => {
      if (reduced || raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        updateParallax();
      });
    };

    if (!reduced) {
      updateParallax();
      lenis.on('scroll', scheduleParallax);
      window.addEventListener('resize', scheduleParallax, { passive: true });
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', scheduleParallax);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);
}
