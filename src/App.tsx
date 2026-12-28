import { useState } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { prefersReducedMotion, ScrollTrigger } from './lib/gsap';

function App() {
  const [ready, setReady] = useState(prefersReducedMotion);

  return (
    <div className="grain">
      {!ready && (
        <Loader
          onDone={() => {
            setReady(true);
            requestAnimationFrame(() => ScrollTrigger.refresh());
          }}
        />
      )}
      <Cursor />
      <Header />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
