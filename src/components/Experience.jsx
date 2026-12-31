import SectionHeader from './SectionHeader';
import { experiences } from '../data/experience';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="container">
      <SectionHeader number="03" title="Where I’ve worked" />
      <ol className="exp">
        {experiences.map((exp) => (
          <li className="exp__row" key={`${exp.company}-${exp.period}`}>
            <p className="quiet">
              {exp.period}
              <span className="exp__location">{exp.location}</span>
            </p>
            <div>
              <h3>
                {exp.company} <span className="quiet">· {exp.role}</span>
              </h3>
              <p className="exp__summary">{exp.summary}</p>
              <ul className="exp__points">
                {exp.points.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
