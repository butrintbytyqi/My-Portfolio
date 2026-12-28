import SectionHeader from './SectionHeader';
import { about } from '../data/about';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <SectionHeader number="02" label="About" title="Profile" />
        <div className="grid">
          <div className="about__body">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="about__para">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about__aside">
            <div className="about__block">
              <h3 className="mono-label about__block-label">Languages</h3>
              <ul className="about__languages">
                {about.languages.map((language) => (
                  <li key={language.name}>
                    <span>{language.name}</span>
                    <span className="about__level">{language.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
