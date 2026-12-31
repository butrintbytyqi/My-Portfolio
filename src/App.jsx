import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Statement from './components/Statement';
import Experience from './components/Experience';
import Background from './components/Background';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // The guide needs a browser and is not urgent, so it loads after the page.
  const [Guide, setGuide] = useState(null);
  useEffect(() => {
    import('./components/Guide').then((module) => setGuide(() => module.default));
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Statement />
        <Experience />
        <Background />
        <Skills />
        <Contact />
      </main>
      <Footer />
      {Guide && <Guide />}
    </>
  );
}
