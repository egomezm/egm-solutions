import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { useI18n } from './hooks/useI18n';
import About from './pages/About';
import CaseStudyPage from './pages/CaseStudyPage';
import Contact from './pages/Contact';
import Credentials from './pages/Credentials';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';

/** Layout + routes. Router and providers are supplied by main.tsx (HashRouter) or by tests. */
export default function App() {
  const { t } = useI18n();
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  const first = useRef(true);

  // On client-side navigation, return to top and move focus to the new page for assistive tech.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      {/* A hash href would break HashRouter, so the skip link focuses <main> directly. */}
      <button type="button" className="skip-link" onClick={() => main.current?.focus()}>
        {t.common.skip}
      </button>
      <Nav />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:id" element={<CaseStudyPage />} />
          <Route path="/credentials" element={<Credentials />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
