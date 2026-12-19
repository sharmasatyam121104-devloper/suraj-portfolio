import { hero, profile } from '../data/portfolio';
import Icon from './Icons';

const waveform = [34, 58, 42, 76, 52, 94, 66, 40, 82, 56, 30, 72, 48, 90, 62, 36, 78, 54, 86, 44, 64, 38];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-orb hero-orb--purple" />
        <span className="hero-orb hero-orb--blue" />
        <span className="hero-orb hero-orb--red" />
        <span className="hero-grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="eyebrow-tag">
              <span className="pulse-dot" aria-hidden="true" />
              Video Editor
            </span>
            <span className="eyebrow-loc">
              <Icon name="mapPin" size={14} />
              {profile.shortLocation}
            </span>
          </div>

          <p className="hero-name">{profile.name}</p>
          <span className="hero-name-line" aria-hidden="true" />

          <h1 id="hero-title" className="hero-title">
            Video <span className="grad-text">editor.</span>
          </h1>

          <p className="hero-tagline">{hero.tagline}</p>
          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#work">
              View my edits
              <Icon name="arrowRight" size={18} />
            </a>
            <a className="btn btn-ghost btn-lg" href={profile.resumeUrl} download="Suraj_Rajbhar_Resume.pdf">
              <Icon name="download" size={17} />
              Download resume
            </a>
          </div>

          <ul className="hero-facts" aria-label="Quick highlights">
            {hero.facts.map((fact) => (
              <li key={fact}>
                <Icon name="check" size={15} />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />
          <div className="hero-backdrop-card" aria-hidden="true">
            <div className="backdrop-head">
              <span>SEQ_01</span>
              <span>TC 00:00:24:12</span>
            </div>
            <div className="backdrop-timeline">
              <span style={{ width: '38%' }} />
              <span style={{ width: '22%' }} />
              <span style={{ width: '28%' }} />
            </div>
            <div className="backdrop-head backdrop-head--bottom">
              <span>1080 × 1920</span>
              <span>24 FPS</span>
            </div>
          </div>

          <figure className="hero-photo">
            <img
              src={profile.photo.src}
              srcSet={profile.photo.srcSet}
              sizes="(max-width: 900px) 82vw, 420px"
              width="1280"
              height="1280"
              alt={profile.photo.alt}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-photo-caption">
              <strong>{profile.shortName}</strong>
              <span>{profile.role}</span>
            </figcaption>
          </figure>

          <div className="float-card float-card--timeline" aria-hidden="true">
            <div className="float-head">
              <span className="rec-dot" />
              <span>Timeline</span>
              <span>00:24</span>
            </div>
            <div className="waveform">
              {waveform.map((height, index) => (
                <span key={index} style={{ height: `${height}%`, '--bar-index': index }} />
              ))}
            </div>
          </div>

          <div className="float-card float-card--badge" aria-hidden="true">
            <span className="float-badge-icon">
              <Icon name="film" size={20} />
            </span>
            <span className="float-badge-text">
              <strong>Reels + Shorts</strong>
              <span>2–3 years hands-on practice</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
