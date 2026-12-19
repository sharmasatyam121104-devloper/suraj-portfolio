import { navLinks, profile } from '../data/portfolio';
import Icon from './Icons';
import Logo from './Logo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Short-form video editor from Vasai, Maharashtra — turning simple clips into stories worth
              watching.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <p className="footer-heading">Explore</p>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <p className="footer-heading">Get in touch</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phoneDisplay}</a>
            <span>{profile.location}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="footer-made">Edited with intent. Built to stay light.</p>
          <a href="#home" className="back-to-top" aria-label="Back to top">
            Back to top
            <Icon name="arrowUp" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
