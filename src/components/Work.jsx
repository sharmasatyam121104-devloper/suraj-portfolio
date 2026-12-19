import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '../data/portfolio';
import Icon from './Icons';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';
import VideoModal from './VideoModal';

export default function Work() {
  const trackRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const [scrollState, setScrollState] = useState({ scrollable: false, canPrev: false, canNext: false });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const scrollable = maxScroll > 4;
    const canPrev = scrollable && track.scrollLeft > 4;
    const canNext = scrollable && track.scrollLeft < maxScroll - 4;
    setScrollState((current) =>
      current.scrollable === scrollable && current.canPrev === canPrev && current.canNext === canNext
        ? current
        : { scrollable, canPrev, canNext },
    );
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    let observer;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(track);
    }
    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (observer) observer.disconnect();
    };
  }, [updateScrollState]);

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('.project-card');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    const amount = (card ? card.getBoundingClientRect().width : track.clientWidth * 0.8) + gap;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: direction * amount, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const openProject = (project, event) => {
    lastTriggerRef.current = event.currentTarget;
    setActiveProject(project);
  };

  const closeProject = useCallback(() => {
    setActiveProject(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0);
  }, []);

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-top">
          <SectionHeading id="work-title" kicker="Selected work" title="My best edits" />
          <div className="work-aside" data-reveal style={{ '--reveal-delay': '100ms' }}>
            <p>
              Short-form videos for Instagram Reels and YouTube Shorts. These preview slots are ready for my
              latest edits — real thumbnails and videos are on the way.
            </p>
            <div className={`carousel-controls ${scrollState.scrollable ? '' : 'is-static'}`}>
              <button
                type="button"
                className="carousel-btn"
                aria-label="Scroll projects backward"
                aria-controls="work-track"
                onClick={() => scrollTrack(-1)}
                disabled={!scrollState.canPrev}
              >
                <Icon name="chevronLeft" size={20} />
              </button>
              <button
                type="button"
                className="carousel-btn"
                aria-label="Scroll projects forward"
                aria-controls="work-track"
                onClick={() => scrollTrack(1)}
                disabled={!scrollState.canNext}
              >
                <Icon name="chevronRight" size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="work-track" id="work-track" ref={trackRef}>
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={(event) => openProject(project, event)}
            />
          ))}
        </div>
      </div>

      <VideoModal project={activeProject} onClose={closeProject} />
    </section>
  );
}
