import { useEffect } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Strengths from './components/Strengths';
import WhatsAppButton from './components/WhatsAppButton';
import Work from './components/Work';
import { marqueeItems } from './data/portfolio';
import NotFound from './pages/NotFound';

function isPortfolioPath() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return path === '/' || path === '/index.html';
}

export default function App() {
  const knownPath = isPortfolioPath();

  useEffect(() => {
    if (!knownPath) {
      document.title = 'Page not found — Suraj Rajbhar';
      return undefined;
    }

    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [knownPath]);

  if (!knownPath) {
    return <NotFound />;
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Marquee items={marqueeItems} />
        <Work />
        <Strengths />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
