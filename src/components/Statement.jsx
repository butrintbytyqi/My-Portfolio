import { useEffect, useRef } from 'react';
import SectionHeader from './SectionHeader';
import { about } from '../data/about';
import './Statement.css';

// The About text. Its words turn from gray to ink as they scroll up the screen.
export default function Statement() {
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    const words = [...text.querySelectorAll('span')];
    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = window.innerHeight;
      // 0 when the text enters low on the screen, 1 once it reaches the upper half.
      const box = text.getBoundingClientRect();
      const progress = (height * 0.85 - box.top) / (box.height + height * 0.3);
      words.forEach((word, i) => {
        word.classList.toggle('statement__word--waiting', i / words.length > progress);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="about" className="container">
      <SectionHeader number="02" title="About" />
      <div ref={textRef} className="statement">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>
            {paragraph.split(' ').map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </p>
        ))}
      </div>
      <p className="quiet statement__languages">
        {about.languages.map(({ name, level }) => `${name} (${level.toLowerCase()})`).join(', ')}
      </p>

      <h3 className="character__heading">What you can count on</h3>
      <ul className="character">
        {about.character.map(({ claim, proof }) => (
          <li key={claim}>
            <strong>{claim}</strong>
            <p className="quiet">{proof}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
