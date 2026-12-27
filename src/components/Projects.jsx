import SectionHeader from './SectionHeader';
import ProjectDiagram from './ProjectDiagram';
import { featuredProjects, otherProjects, earlierProjects } from '../data/projects';
import './Projects.css';

const statusClass = {
  'Production': 'proj__status--production',
  'In Development': 'proj__status--dev',
  'Completed': 'proj__status--done',
  'Demo': 'proj__status--demo',
  'Prototype': 'proj__status--demo',
};

// Optional detail lines. A line renders only when its field has text, so a
// project without verified detail simply shows nothing here.
const FACTS = [
  ['role', 'Role'],
  ['challenge', 'Problem'],
  ['contribution', 'Contribution'],
  ['outcome', 'Outcome'],
];

function ProjectMeta({ project }) {
  return (
    <p className="mono-label proj__meta">
      <span className={`proj__status ${statusClass[project.status] || ''}`}>
        {project.status}
      </span>
      {project.year && <span className="proj__year"> · {project.year}</span>}
      {project.github && project.live && (
        <>
          {' · '}
          <a
            className="proj__code"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Code <span aria-hidden="true">↗</span>
          </a>
        </>
      )}
      {project.caseStudy && (
        <>
          {' · '}
          <a className="proj__code" href={project.caseStudy}>
            Case study <span aria-hidden="true">→</span>
          </a>
        </>
      )}
    </p>
  );
}

function ProjectName({ project }) {
  const href = project.live || project.github;
  if (!href) return project.title;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {project.title} <span aria-hidden="true">↗</span>
    </a>
  );
}

function FeaturedProject({ project, index }) {
  const facts = FACTS.filter(([key]) => project[key]);
  return (
    <article className="proj__feature">
      <div className="proj__body">
        <span className="mono-label proj__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="proj__title">
          <ProjectName project={project} />
        </h3>
        <p className="proj__desc">{project.description}</p>
        {facts.length > 0 && (
          <dl className="proj__facts">
            {facts.map(([key, label]) => (
              <div className="proj__fact" key={key}>
                <dt className="mono-label">{label}</dt>
                <dd>{project[key]}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mono-label proj__stack">{project.stack.join(' · ')}</p>
        <ProjectMeta project={project} />
      </div>
      <ProjectDiagram id={project.id} />
    </article>
  );
}

// A short row, used for the other and the earlier projects.
function ProjectRow({ project }) {
  const facts = FACTS.map(([key]) => project[key]).filter(Boolean);
  return (
    <li className="proj__row" id={project.id}>
      <h3 className="proj__row-title">
        <ProjectName project={project} />
      </h3>
      <div>
        <p className="proj__row-desc">{project.description}</p>
        {facts.length > 0 && <p className="proj__row-desc proj__row-facts">{facts.join(' ')}</p>}
        <p className="mono-label proj__stack">{project.stack.join(' · ')}</p>
        <ProjectMeta project={project} />
      </div>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="work" className="projects">
      <div className="container">
        <SectionHeader number="01" label="Work" title="Selected projects" />
        <ol>
          {featuredProjects.map((project, i) => (
            <li key={project.id} id={project.id}>
              <FeaturedProject project={project} index={i} />
            </li>
          ))}
        </ol>

        <ul>
          {otherProjects.map((project) => (
            <ProjectRow project={project} key={project.id} />
          ))}
        </ul>

        {earlierProjects.length > 0 && (
          <details className="proj__earlier">
            <summary className="mono-label proj__earlier-toggle">
              <span>Earlier projects · {earlierProjects.length}</span>
            </summary>
            <ul>
              {earlierProjects.map((project) => (
                <ProjectRow project={project} key={project.title} />
              ))}
            </ul>
          </details>
        )}
      </div>
    </section>
  );
}
