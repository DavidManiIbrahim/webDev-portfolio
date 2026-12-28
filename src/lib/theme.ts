import { useState } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from './gsap';

export type Theme = 'dark' | 'light';

const current = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#faf8fc' : '#0b090d');
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Private windows can block storage. The choice then lasts until the page is reloaded.
  }
};

/** The new theme spreads out in a circle from the button, where the browser supports it. */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(current);

  const toggle = (from: HTMLElement) => {
    const next: Theme = current() === 'light' ? 'dark' : 'light';
    const swap = () => {
      apply(next);
      flushSync(() => setTheme(next));
    };
    if (!document.startViewTransition || prefersReducedMotion()) return swap();

    const box = from.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(swap)
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
        )
      )
      .catch(() => {});
  };

  return { theme, toggle };
};
