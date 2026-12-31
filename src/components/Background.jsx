import SectionHeader from './SectionHeader';
import { education, recognition, additional } from '../data/background';
import './Background.css';

const COLUMNS = [
  [
    'Education',
    education.map((entry) => ({
      title: entry.degree,
      by: entry.school,
      when: `${entry.period} · ${entry.location}`,
      note: entry.note,
    })),
  ],
  ['Recognition', recognition.map((entry) => ({ ...entry, by: entry.issuer, when: entry.year }))],
  ['Additional', additional.map((entry) => ({ ...entry, by: entry.issuer, when: entry.year }))],
];

export default function Background() {
  return (
    <section id="background" className="container">
      <SectionHeader number="04" title="Education & recognition" />
      <div className="bg">
        {COLUMNS.map(([label, entries]) => (
          <div className="bg__panel" key={label}>
            <h3 className="quiet">{label}</h3>
            {entries.map((entry) => (
              <article key={entry.title}>
                <h4>{entry.title}</h4>
                <p>{entry.by}</p>
                <p className="quiet">{entry.when}</p>
                {entry.note && <p className="quiet bg__note">{entry.note}</p>}
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
