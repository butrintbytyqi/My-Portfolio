import { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader';
import ProjectDiagram from './ProjectDiagram';
import ProjectTile from './ProjectTile';
import { projects, featuredProjects, earlierProjects } from '../data/projects';
import './Projects.css';

// The carousel opens on the first project with others visible on both sides, so
// the last two come before it.
const slides = [...projects.slice(-2), ...projects.slice(0, -2)];
const FIRST = 2;

const when = (project) => [project.status, project.year].filter(Boolean).join(' · ');

function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Swiped or scrolled sideways, or moved with the arrows. The project nearest the
// middle is the current one, and only its text is shown.
function Carousel() {
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(FIRST);

  const offsetOf = (slide) => {
    const track = trackRef.current;
    return slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2;
  };

  useEffect(() => {
    const track = trackRef.current;
    const onScroll = () => {
      const distances = [...track.children].map((s) => Math.abs(offsetOf(s) - track.scrollLeft));
      setCurrent(distances.indexOf(Math.min(...distances)));
    };
    // Links such as #dora-finance open the carousel on that project.
    const linked = () => slides.findIndex((project) => `#${project.id}` === window.location.hash);
    const show = (index) => {
      track.scrollTo({ left: offsetOf(track.children[index]), behavior: 'instant' });
      onScroll();
    };
    const onHashChange = () => {
      if (linked() >= 0) show(linked());
    };
    show(linked() >= 0 ? linked() : FIRST);
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const goTo = (index) => {
    trackRef.current.scrollTo({ left: offsetOf(trackRef.current.children[index]) });
  };

  return (
    <div className="carousel" role="group" aria-label="Projects">
      <ol className="carousel__track" ref={trackRef}>
        {slides.map((project, i) => (
          <li
            key={project.id}
            id={project.id}
            className={`slide ${i === current ? 'slide--current' : ''}`}
            onClick={i === current ? undefined : () => goTo(i)}
          >
            <ProjectTile id={project.id} />
            <div className="slide__text">
              <h3>{project.title}</h3>
              <p className="quiet">{when(project)}</p>
              <p className="slide__desc">{project.tagline}</p>
              <p className="quiet slide__role">{project.description}</p>
              <p className="quiet slide__role">
                {[project.role, project.outcome].filter(Boolean).join(' ')}
              </p>
              {project.caseStudy && (
                <a className="text-link" href={project.caseStudy}>
                  Read the case study <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="carousel__controls">
        <button
          type="button"
          aria-label="Previous project"
          disabled={current === 0}
          onClick={() => goTo(current - 1)}
        >
          ←
        </button>
        <span className="visually-hidden" aria-live="polite">{slides[current].title}</span>
        <span className="carousel__dots" aria-hidden="true">
          {slides.map((project, i) => (
            <i key={project.id} className={i === current ? 'is-current' : undefined} />
          ))}
        </span>
        <button
          type="button"
          aria-label="Next project"
          disabled={current === slides.length - 1}
          onClick={() => goTo(current + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="projects">
      <SectionHeader number="01" title="Selected projects" />
      <Carousel />

      <div className="container projects__more">
        <h3 className="projects__heading">How the main three work</h3>
        <ul className="projects__cards">
          {featuredProjects.map((project) => (
            <li className="card" key={project.id}>
              <ProjectDiagram id={project.id} />
              <h4>
                {project.title} <span className="quiet">· {project.status}</span>
              </h4>
              <p className="quiet card__problem">{project.challenge}</p>
              <Tags items={project.stack} />
              {project.caseStudy && (
                <a className="text-link card__link" href={project.caseStudy}>
                  {project.title} case study <span aria-hidden="true">→</span>
                </a>
              )}
            </li>
          ))}
        </ul>

        <details className="projects__earlier">
          <summary>
            Earlier projects <span className="quiet">· {earlierProjects.length}</span>
          </summary>
          <ul>
            {earlierProjects.map((project) => (
              <li className="earlier" key={project.title}>
                <div>
                  <h4>
                    {project.live ? (
                      <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer">
                        {project.title} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      project.title
                    )}
                  </h4>
                  <p className="quiet">{when(project)}</p>
                </div>
                <div>
                  <p>{project.description}</p>
                  <Tags items={project.stack} />
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
