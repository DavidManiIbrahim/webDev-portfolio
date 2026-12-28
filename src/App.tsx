import { useEffect, useState } from 'react';
import Effects from './components/Effects';
import ProjectsPage from './components/ProjectsPage';
import { useRouter } from './lib/router';
import Loader from './components/Loader';
import Backdrop from './components/Backdrop';
import Cursor from './components/Cursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import FlyThrough from './components/FlyThrough';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { prefersReducedMotion, ScrollTrigger } from './lib/gsap';

function App() {
  const { path } = useRouter();
  const onProjects = path === '/projects';
  const [loading, setLoading] = useState(() => !onProjects && !prefersReducedMotion());
  const [ready, setReady] = useState(!loading);

  useEffect(() => {
    document.title = `${onProjects ? 'Projects | ' : ''}David Mani Ibrahim | Software Engineer`;
  }, [onProjects]);

  return (
    <div className="grain overflow-x-clip">
      {loading && (
        <Loader
          onReveal={() => setReady(true)}
          onDone={() => {
            setReady(true);
            setLoading(false);
            requestAnimationFrame(() => ScrollTrigger.refresh());
          }}
        />
      )}
      <Backdrop />
      <Cursor />
      <Header />
      <main>
        {onProjects ? (
          <ProjectsPage />
        ) : (
          <>
            <Hero ready={ready} />
            <Marquee />
            <About />
            <Skills />
            <FlyThrough />
            <Projects />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {/* After the page, so its content exists when the effects look for it. */}
      <Effects />
    </div>
  );
}

export default App;
