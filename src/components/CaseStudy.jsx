import { projects } from '../data/projects';
import { caseStudies } from '../data/caseStudies';
import { profile } from '../data/profile';
import './CaseStudy.css';

// Case study pages sit two folders below the main page.
const HOME = '../../';

const showDrafts = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === 'true';

const pathFor = (slug) => `case-studies/${slug}/`;
const projectFor = (slug) => projects.find((project) => project.caseStudy === pathFor(slug));

function Section({ title, children }) {
  return (
    <section className="case__section">
      <h2 className="case__heading">{title}</h2>
      <div className="case__content">{children}</div>
    </section>
  );
}

export default function CaseStudy({ slug }) {
  const study = caseStudies[slug];
  const project = projectFor(slug);
  const slugs = Object.keys(caseStudies);
  const nextSlug = slugs[(slugs.indexOf(slug) + 1) % slugs.length];

  const facts = [
    ['Role', project.role],
    ['Year', project.year],
    ['Status', project.status],
    ['Stack', project.stack.join(', ')],
  ].filter(([, value]) => value);

  return (
    <>
      <header className="container case__bar">
        <a href={HOME} className="case__name">{profile.name}</a>
        <a href={`${HOME}#work`} className="mono-label case__back">
          <span aria-hidden="true">←</span> All work
        </a>
      </header>

      <main className="container">
        {showDrafts && (
          <p className="case__draft case__banner">
            Draft view. Boxes with a dashed outline are unconfirmed or missing, and do not appear on
            the published site.
          </p>
        )}

        <div className="case__intro">
          <p className="mono-label case__kicker">Case study</p>
          <h1 className="case__title">{project.title}</h1>
          <p className="case__summary">{study.summary}</p>
          <dl className="case__facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="mono-label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Section title="The problem">
          <p className="case__lead">{study.problem}</p>
        </Section>

        <Section title={study.stepsTitle}>
          <ol className="case__steps">
            {study.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        {showDrafts && study.screenshots?.length > 0 && (
          <Section title="Screenshots">
            <ul className="case__shots">
              {study.screenshots.map((label) => (
                <li className="case__draft case__shot" key={label}>
                  <span className="mono-label">Screenshot needed, demo data only</span>
                  {label}
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title="Key decisions">
          <ul className="case__decisions">
            {study.decisions.map((decision) => (
              <li key={decision.title}>
                <h3>{decision.title}</h3>
                <p>{decision.text}</p>
                {decision.why && <p>{decision.why}</p>}
                {showDrafts && decision.guess && (
                  <p className="case__draft">
                    <span className="mono-label">Guess, please confirm</span>
                    {decision.guess}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Outcome">
          <p className="case__lead">{study.outcome}</p>
          {showDrafts && study.missing?.length > 0 && (
            <div className="case__draft">
              <span className="mono-label">Would make this stronger</span>
              <ul>
                {study.missing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      </main>

      <footer className="container case__footer">
        <a href={`${HOME}${pathFor(nextSlug)}`}>
          <span className="mono-label">Next case study</span>
          <span className="case__next">
            {projectFor(nextSlug).title} <span aria-hidden="true">→</span>
          </span>
        </a>
        <a className="mono-label case__back" href={`mailto:${profile.email}`}>Email me</a>
      </footer>
    </>
  );
}
