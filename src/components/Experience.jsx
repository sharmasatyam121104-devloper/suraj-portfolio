import { education, experience, languages } from '../data/portfolio';
import Icon from './Icons';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="section journey" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          kicker="Experience & education"
          title="The journey so far."
        />

        <div className="journey-grid">
          <article className="exp-card" data-reveal>
            <div className="exp-top">
              <span className="exp-kicker">{experience.kicker}</span>
              <span className="exp-period">
                <Icon name="clock" size={15} />
                {experience.period}
              </span>
            </div>
            <h3>{experience.role}</h3>
            <p className="exp-context">{experience.context}</p>
            <ul className="check-list">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>
                  <span className="check-icon" aria-hidden="true">
                    <Icon name="check" size={13} strokeWidth={2.4} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="journey-side">
            <div className="edu-list">
              {education.map((item, index) => (
                <article
                  className="edu-card"
                  key={item.qualification}
                  data-reveal
                  style={{ '--reveal-delay': `${80 + index * 90}ms` }}
                >
                  <span className="edu-icon" aria-hidden="true">
                    <Icon name="graduation" size={21} />
                  </span>
                  <div>
                    <p className="edu-period">{item.period}</p>
                    <h3>{item.qualification}</h3>
                    <p className="edu-institute">{item.institute}</p>
                  </div>
                </article>
              ))}
            </div>

            <article className="language-card" data-reveal style={{ '--reveal-delay': '260ms' }}>
              <div className="language-head">
                <span className="edu-icon" aria-hidden="true">
                  <Icon name="globe" size={20} />
                </span>
                <h3>Languages</h3>
              </div>
              <ul className="language-list">
                {languages.map((language) => (
                  <li key={language.name}>
                    <span>{language.name}</span>
                    <strong>{language.level}</strong>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
