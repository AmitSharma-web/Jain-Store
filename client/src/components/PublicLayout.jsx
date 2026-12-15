import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import FloatingContact from '../components/FloatingContact';
import useSmoothScroll from '../hooks/useSmoothScroll';

export default function PublicLayout() {
  useSmoothScroll();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (!target) return;
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -88 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      const t1 = window.setTimeout(scrollToTarget, 120);
      const t2 = window.setTimeout(scrollToTarget, 480);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    window.__lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
    });
    return undefined;
  }, [pathname, hash]);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
