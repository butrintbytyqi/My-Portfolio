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
import Guide from './components/Guide';

export default function App() {
  // The guide needs a browser, so it is left out of the prerendered page.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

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
      {ready && <Guide />}
    </>
  );
}
