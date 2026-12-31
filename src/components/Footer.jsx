import { profile } from '../data/profile';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer container">
      {/* The prerendered year can be older than the visitor's. */}
      <p className="quiet" suppressHydrationWarning>
        © {new Date().getFullYear()} {profile.name} · No tracking
      </p>
      <ul className="footer__links">
        <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
        <li><a href={`mailto:${profile.email}`}>Email</a></li>
        <li><a href={profile.cvUrl} download="ButrintBytyqiCV.pdf">CV ↓</a></li>
      </ul>
    </footer>
  );
}
