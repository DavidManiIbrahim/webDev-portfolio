import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { projects, thumb } from '../data';

const GAP = 420; // distance between one item and the next, in px of depth
const WORDS: Record<number, string> = { 4: 'Web', 10: 'Mobile', 16: 'Desktop' };

type Item = { word: string } | { image: string };
const items: Item[] = [];
for (const p of projects.slice(0, 20)) {
  if (WORDS[items.length]) items.push({ word: WORDS[items.length] });
  // Small copies: twenty full-size screenshots would make the scroll stutter.
  items.push({ image: thumb(p) });
}
const DEPTH = items.length * GAP;

/** Scrolling flies the camera through a twisting tunnel of project screenshots, up to the project count. */
const FlyThrough = () => {
  const root = useRef<HTMLElement>(null);
  const still = prefersReducedMotion();

  useGSAP(
    () => {
      if (still) return;
      const els = gsap.utils.toArray<HTMLElement>('.fly-item');
      const finale = root.current!.querySelector<HTMLElement>('.fly-finale')!;
      const clamp = gsap.utils.clamp(0, 1);

      const draw = (progress: number) => {
        const camera = clamp(progress / 0.86) * (DEPTH + 500);
        const tall = window.innerHeight > window.innerWidth;
        const radiusX = Math.min(window.innerWidth * 0.46, 640);
        const radiusY = tall ? window.innerHeight * 0.36 : radiusX * 0.62;
        els.forEach((el, i) => {
          const z = camera - (i + 1) * GAP - 300;
          const visible = z > -3000 && z < 820;
          el.style.visibility = visible ? 'visible' : 'hidden';
          if (!visible) return;
          const image = 'image' in items[i];
          const angle = i * 2.4 + progress * 2.6;
          const x = image ? Math.cos(angle) * radiusX : 0;
          const y = image ? Math.sin(angle) * radiusY : 0;
          // Fade in out of the distance, and out again just before hitting the camera.
          el.style.opacity = String(Math.min(clamp((z + 3000) / 1500), clamp((820 - z) / 320)));
          el.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${image ? -x * 0.045 : 0}deg) rotateZ(${image ? Math.sin(angle) * 8 : 0}deg)`;
        });
        const end = clamp((progress - 0.72) / 0.2);
        finale.style.opacity = String(end);
        finale.style.transform = `scale(${0.25 + 0.75 * (1 - Math.pow(1 - end, 3))})`;
      };

      draw(0);
      const state = { p: 0 };
      gsap.to(state, {
        p: 1,
        ease: 'none',
        onUpdate: () => draw(state.p),
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });

      // The whole tunnel leans towards the mouse, and warps a little with scroll speed.
      const lean = { x: gsap.quickTo('.fly-world', 'rotationY', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo('.fly-world', 'rotationX', { duration: 0.9, ease: 'power3' }) };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        lean.x((e.clientX / window.innerWidth - 0.5) * 10);
        lean.y((0.5 - e.clientY / window.innerHeight) * 8);
      };
      window.addEventListener('pointermove', move, { passive: true });
      const roll = gsap.quickTo('.fly-world', 'rotationZ', { duration: 0.8, ease: 'power3' });
      ScrollTrigger.create({ trigger: root.current, onUpdate: (self) => roll(gsap.utils.clamp(-9, 9, self.getVelocity() / 350)), onLeave: () => roll(0), onLeaveBack: () => roll(0) });
      const settle = () => roll(0);
      ScrollTrigger.addEventListener('scrollEnd', settle);
      return () => {
        window.removeEventListener('pointermove', move);
        ScrollTrigger.removeEventListener('scrollEnd', settle);
      };
    },
    { scope: root }
  );

  if (still) return null;

  return (
    <section ref={root} aria-hidden="true" className="relative h-[420vh] md:h-[520vh]">
      <div className="sticky top-0 h-screen overflow-hidden [perspective:900px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgb(var(--violet)/.28),transparent_60%)]" />
        <div className="fly-world absolute inset-0 [transform-style:preserve-3d]">
          {items.map((item, i) =>
            'image' in item ? (
              <img
                key={i}
                src={item.image}
                alt=""
                decoding="async"
                loading="lazy"
                className="fly-item invisible absolute left-1/2 top-1/2 aspect-[16/10] w-[58vw] max-w-[30rem] rounded-2xl border border-fg/15 object-cover object-top will-change-transform"
              />
            ) : (
              <span key={i} className="fly-item heading gradient-text invisible absolute left-1/2 top-1/2 whitespace-nowrap px-4 pb-4 text-[24vw] will-change-transform md:text-[17vw]">
                {item.word}
              </span>
            )
          )}
        </div>
        <div className="fly-finale absolute inset-0 flex flex-col items-center justify-center text-center opacity-0">
          <span className="heading gradient-text px-4 pb-2 text-[42vw] leading-none md:text-[26vw]">{projects.length}</span>
          <span className="heading text-3xl md:text-6xl">projects and counting</span>
        </div>
      </div>
    </section>
  );
};

export default FlyThrough;
