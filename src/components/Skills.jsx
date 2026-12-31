import SectionHeader from './SectionHeader';
import { skillClusters } from '../data/skills';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="container">
      <SectionHeader number="05" title="What I work with" />
      <div className="skills">
        {skillClusters.map((cluster) => (
          <div key={cluster.label}>
            <h3>{cluster.label}</h3>
            <ul className="tags">
              {cluster.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
