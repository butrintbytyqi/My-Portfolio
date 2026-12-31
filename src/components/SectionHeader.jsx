import './SectionHeader.css';

export default function SectionHeader({ number, title }) {
  return (
    <header className="section-header">
      <span className="section-header__number" aria-hidden="true">{number}</span>
      <h2>{title}</h2>
    </header>
  );
}
