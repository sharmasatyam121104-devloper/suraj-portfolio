import { strengths } from '../data/portfolio';
import Icon from './Icons';
import SectionHeading from './SectionHeading';

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths" aria-labelledby="strengths-title">
      <div className="strengths-bg" aria-hidden="true" />
      <div className="container">
        <SectionHeading id="strengths-title" kicker="What I bring" title="More than just cuts." align="center">
          <p className="section-lede">
            The habits behind every edit — from the first pass to the final export.
          </p>
        </SectionHeading>

        <div className="strengths-grid">
          {strengths.map((item, index) => (
            <article
              className="strength-card"
              key={item.number}
              data-reveal
              style={{ '--reveal-delay': `${index * 100}ms` }}
            >
              <div className="strength-top">
                <span className="strength-number">{item.number}</span>
                <span className="strength-icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </span>
              </div>
              <h3>{item.title}</h3>
              <p className="strength-subtitle">{item.subtitle}</p>
              <p className="strength-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
