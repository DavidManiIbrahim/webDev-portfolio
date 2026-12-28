import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { currentPath, RouterContext } from '../lib/router';

const COLUMNS = 5;

/** Two pages, with a curtain of columns that covers the screen while they swap. */
const Router = ({ children }: { children: ReactNode }) => {
  const [path, setPath] = useState(currentPath);
  const shown = useRef(path);
  const curtain = useRef<HTMLDivElement>(null);
  const homeScroll = useRef(0);

  const show = useCallback((next: string, scroll: () => void) => {
    const swap = () => {
      shown.current = next;
      flushSync(() => setPath(next));
      ScrollTrigger.refresh();
      scroll();
    };
    const columns = curtain.current?.children;
    if (!columns || prefersReducedMotion()) return swap();
    gsap.killTweensOf(columns);
    gsap
      .timeline()
      .set(curtain.current, { visibility: 'visible' })
      .fromTo(columns, { yPercent: 101 }, { yPercent: 0, duration: 0.5, ease: 'power3.inOut', stagger: 0.05 })
      .add(swap)
      .to(columns, { yPercent: -101, duration: 0.6, ease: 'power3.inOut', stagger: 0.05 }, '+=0.1')
      .set(curtain.current, { visibility: 'hidden' });
  }, []);

  const navigate = useCallback(
    (to: string) => {
      const url = new URL(to, window.location.origin);
      if (shown.current === '/') homeScroll.current = window.scrollY;
      window.history.pushState(null, '', url);
      show(currentPath(), () => {
        const target = url.hash && document.querySelector(url.hash);
        if (target) target.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      });
    },
    [show]
  );

  useEffect(() => {
    const onPop = () => {
      const next = currentPath();
      if (next === shown.current) return; // only the #section changed
      show(next, () => window.scrollTo({ top: next === '/' ? homeScroll.current : 0, behavior: 'instant' }));
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [show]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
      <div ref={curtain} aria-hidden="true" className="invisible fixed inset-0 z-[80] flex overflow-hidden">
        {Array.from({ length: COLUMNS }, (_, i) => (
          <div key={i} className="-mr-px h-full flex-1 bg-gradient-to-b from-violet-deep to-violet" />
        ))}
      </div>
    </RouterContext.Provider>
  );
};

export default Router;
