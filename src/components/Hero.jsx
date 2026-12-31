import DotMark from './DotMark';
import { profile } from '../data/profile';
import './Hero.css';

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <h1 className="hero__name">
        {profile.name}
        <span className="quiet hero__headline">{profile.headline}</span>
      </h1>

      <DotMark />

      <div className="hero__intro">
        <p>{profile.intro}</p>
        <p className="quiet">{profile.introMore}</p>
        <div className="hero__actions">
          <a className="pill" href="#work">See the work</a>
          <a className="text-link" href={profile.cvUrl} download="ButrintBytyqiCV.pdf">
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <dl className="hero__stats">
        {profile.stats.map((stat) => (
          <div key={stat.label}>
            <dt className="quiet">{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
