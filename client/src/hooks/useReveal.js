import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const EXCLUDED = '.home-hero, .hero-banner-wrap, .not-found';

export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(
      document.querySelectorAll('.site-main > section')
    ).filter((section) => !section.matches(EXCLUDED));

    if (sections.length === 0) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('reveal', 'is-visible'));
      return () => {
        sections.forEach((section) => section.classList.remove('reveal', 'is-visible'));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -8% 0px' }
    );

    sections.forEach((section, index) => {
      section.classList.add('reveal');
      section.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 60}ms`);

      const bounds = section.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.94) {
        section.classList.add('is-visible');
      } else {
        observer.observe(section);
      }
    });

    root.classList.add('reveal-ready');

    return () => {
      observer.disconnect();
      root.classList.remove('reveal-ready');
      sections.forEach((section) => {
        section.classList.remove('reveal', 'is-visible');
        section.style.removeProperty('--reveal-delay');
      });
    };
  }, [pathname]);
}
