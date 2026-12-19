import Icon from './Icons';

export default function ProjectCard({ project, onOpen, index }) {
  return (
    <article className="project-card" data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
      <button
        type="button"
        className="project-media"
        onClick={onOpen}
        aria-label={`Open ${project.title} preview — ${project.category}`}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.category} preview placeholder`}
          width="800"
          height="800"
          loading="lazy"
          decoding="async"
        />
        <span className="project-overlay" aria-hidden="true" />
        <span className="project-play" aria-hidden="true">
          <Icon name="play" size={22} />
        </span>
        <span className="project-slot" aria-hidden="true">
          {project.slot}
        </span>
        {project.duration && (
          <span className="project-duration" aria-hidden="true">
            {project.duration}
          </span>
        )}
        <span className="project-status" aria-hidden="true">
          {project.hasPreview ? 'Play preview' : 'Preview coming soon'}
        </span>
      </button>

      <div className="project-info">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          <span className="project-category">{project.category}</span>
        </div>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={`Tools used for ${project.title}`}>
          {project.tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
