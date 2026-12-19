import { useEffect, useRef } from 'react';
import { profile } from '../data/portfolio';
import Icon from './Icons';

export default function VideoModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasVideo = Boolean(project.hasPreview && project.video);
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    `Video editing sample request — ${project.title}`,
  )}`;

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`project-modal${hasVideo ? ' has-video' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-desc"
        ref={dialogRef}
      >
        <button
          type="button"
          className="modal-close"
          aria-label="Close project preview"
          onClick={onClose}
          ref={closeRef}
        >
          <Icon name="close" size={20} />
        </button>

        <div className="modal-media">
          {hasVideo ? (
            <video
              className="modal-video"
              src={project.video}
              poster={project.thumbnail}
              controls
              autoPlay
              playsInline
              preload="metadata"
            >
              Your browser does not support embedded video.
            </video>
          ) : (
            <>
              <img
                src={project.thumbnail}
                alt={`Placeholder artwork for ${project.title}`}
                width="800"
                height="800"
              />
              <div className="modal-placeholder-overlay">
                <span className="modal-play" aria-hidden="true">
                  <Icon name="play" size={22} />
                </span>
                <strong>Preview coming soon</strong>
                <span>This edit is being polished and will be added here shortly.</span>
              </div>
            </>
          )}
        </div>

        <div className="modal-info">
          <p className="project-slot-label">
            Project {project.slot} <span aria-hidden="true">·</span> {project.category}
          </p>
          <h3 id="project-modal-title">{project.title}</h3>
          <p id="project-modal-desc" className="modal-description">
            {project.description}
          </p>

          <dl className="modal-meta">
            <div>
              <dt>Format</dt>
              <dd>{project.format}</dd>
            </div>
            {project.duration && (
              <div>
                <dt>Length</dt>
                <dd>{project.duration}</dd>
              </div>
            )}
          </dl>

          <ul className="tag-list" aria-label="Tools used">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>

          <div className="modal-note">
            <Icon name="mail" size={17} />
            <p>
              Want to see more samples?{' '}
              <a href={mailto}>Email me for work samples</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
