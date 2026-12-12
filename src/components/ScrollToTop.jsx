import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => clearTimeout(id);
  }, [pathname]);

  return null;
}
