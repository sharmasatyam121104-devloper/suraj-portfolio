import Icon from '../components/Icons';
import Logo from '../components/Logo';

export default function NotFound() {
  return (
    <main className="not-found" id="main">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb hero-orb--purple" />
        <span className="hero-orb hero-orb--blue" />
      </div>
      <div className="not-found-inner">
        <Logo />
        <p className="kicker">Error 404</p>
        <p className="not-found-code" aria-hidden="true">
          4<span>0</span>4
        </p>
        <h1>This frame doesn’t exist.</h1>
        <p className="not-found-text">
          The page you’re looking for may have been moved, cut, or never made it to the timeline.
        </p>
        <a className="btn btn-primary btn-lg" href="/">
          <Icon name="arrowLeft" size={18} />
          Back to the portfolio
        </a>
      </div>
    </main>
  );
}
