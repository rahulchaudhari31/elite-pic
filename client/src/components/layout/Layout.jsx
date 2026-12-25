import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import CTAStrip from './CTAStrip.jsx';
import Footer from './Footer.jsx';
import FloatingActions from './FloatingActions.jsx';
import SEO from '../seo/SEO.jsx';
import useReveal from '../../hooks/useReveal.js';

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  useReveal();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SEO />
      <Navbar />
      <main id="main-content" className="site-main" tabIndex={-1}>
        <Outlet />
      </main>
      <CTAStrip />
      <FloatingActions />
      <Footer />
    </div>
  );
}
