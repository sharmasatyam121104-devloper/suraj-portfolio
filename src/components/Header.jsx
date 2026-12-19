import { useEffect, useState } from 'react';
import { navLinks } from '../data/portfolio';
import Icon from './Icons';
import Logo from './Logo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <Logo onClick={closeMenu} />

          <nav id="primary-nav" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Primary navigation">
            <ul className="nav-list">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link ${active === link.href ? 'is-active' : ''}`}
                    aria-current={active === link.href ? 'location' : undefined}
                    onClick={closeMenu}
                    style={{ '--nav-index': index }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-primary nav-cta-mobile" href="#contact" onClick={closeMenu}>
              Let&apos;s talk
              <Icon name="arrowUpRight" size={16} />
            </a>
          </nav>

          <div className="header-actions">
            <a className="btn btn-primary btn-sm header-cta" href="#contact">
              Let&apos;s talk
              <Icon name="arrowUpRight" size={15} />
            </a>
            <button
              type="button"
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="primary-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
      <button
        type="button"
        className={`nav-backdrop ${open ? 'is-open' : ''}`}
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={closeMenu}
      />
    </>
  );
}
