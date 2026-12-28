import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/gsap';

/** Slow drifting dots behind every section. Near ones join up, and they reach for the mouse. */
const Backdrop = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || prefersReducedMotion()) return;
    const mouse = { x: -999, y: -999 };
    let dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let scroll = window.scrollY;
    let color = '';
    const REACH = 130;

    const readColor = () => (color = getComputedStyle(document.documentElement).getPropertyValue('--violet').trim().split(/\s+/).join(','));
    const size = () => {
      // A phone's address bar changes the height while scrolling; keep the dots unless the width changes.
      const sameWidth = w === window.innerWidth;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (sameWidth) return;
      const n = Math.min(70, Math.round((w * h) / 17000));
      dots = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: 0.8 + Math.random() * 1.6 }));
    };
    const line = (ax: number, ay: number, bx: number, by: number, reach: number, strength: number) => {
      const d = Math.hypot(ax - bx, ay - by);
      if (d > reach) return;
      ctx.strokeStyle = `rgba(${color},${(1 - d / reach) * strength})`;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const draw = () => {
      frame = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, w, h);
      const shift = (window.scrollY - scroll) * 0.12; // nearer sections move faster than the dots
      scroll = window.scrollY;
      ctx.fillStyle = `rgba(${color},.55)`;
      dots.forEach((d) => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (((d.y + d.vy - shift * d.r) % h) + h) % h;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 7);
        ctx.fill();
      });
      dots.forEach((a, i) => {
        for (let j = i + 1; j < dots.length; j++) line(a.x, a.y, dots[j].x, dots[j].y, REACH, 0.22);
        line(a.x, a.y, mouse.x, mouse.y, 190, 0.6);
      });
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') Object.assign(mouse, { x: e.clientX, y: e.clientY });
    };
    const theme = new MutationObserver(readColor);
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] });
    readColor();
    size();
    draw();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />;
};

export default Backdrop;
