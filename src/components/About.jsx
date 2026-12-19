import { about, skills, tools } from '../data/portfolio';
import Icon from './Icons';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about-bg" aria-hidden="true" />
      <div className="container">
        <SectionHeading id="about-title" kicker="Who I am" title="About me" align="center" />

        <div className="about-copy" data-reveal>
          <p className="about-lead">{about.lead}</p>
          {about.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="about-paragraph">
              {paragraph}
            </p>
          ))}
          <ul className="about-chips" aria-label="At a glance">
            {about.chips.map((chip) => (
              <li key={chip}>
                <Icon name="check" size={14} />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="toolkit">
          <div className="toolkit-tools" data-reveal>
            {tools.map((tool) => (
              <article className="tool-card" key={tool.name}>
                <span className="tool-mark" aria-hidden="true">
                  {tool.name === 'VN Video Editor' ? 'VN' : 'CC'}
                </span>
                <div className="tool-card-body">
                  <p className="tool-label">{tool.label}</p>
                  <h3>{tool.name}</h3>
                  <p>{tool.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="skills-panel" data-reveal style={{ '--reveal-delay': '110ms' }}>
            <div className="skills-panel-head">
              <span className="skills-panel-icon" aria-hidden="true">
                <Icon name="film" size={18} />
              </span>
              <h3>Skills &amp; tools</h3>
            </div>
            <ul className="chip-list" aria-label="Editing skills">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
