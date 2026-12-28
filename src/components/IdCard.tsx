import { useRef } from 'react';
import { Globe, MapPin, Monitor, Smartphone } from 'lucide-react';
import { gsap, Draggable, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { profile, stats } from '../data';

const platforms = [
  { name: 'Web', Icon: Globe },
  { name: 'Mobile', Icon: Smartphone },
  { name: 'Desktop', Icon: Monitor },
];

/** A name badge on a lanyard. It swings into view, and can be pulled with a mouse. */
const IdCard = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.set('.badge', { transformOrigin: '50% 0%' });
      gsap.fromTo(
        '.badge',
        { rotation: -16 },
        { rotation: 0, duration: 3.2, ease: 'elastic.out(1, 0.22)', scrollTrigger: { trigger: root.current, start: 'top 75%' } }
      );
      // Mouse only: on a touch screen, dragging here has to keep scrolling the page.
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const [drag] = Draggable.create('.badge', {
        type: 'rotation',
        bounds: { minRotation: -28, maxRotation: 28 },
        onPress: () => gsap.killTweensOf('.badge'),
        onRelease: () => gsap.to('.badge', { rotation: 0, duration: 2.6, ease: 'elastic.out(1, 0.22)' }),
      });
      return () => drag.kill();
    },
    { scope: root }
  );

  return (
    <div ref={root} className="mx-auto w-full max-w-[20rem] select-none" role="group" aria-label={`ID card for ${profile.name}`}>
      <div className="badge">
        <div aria-hidden="true" className="mx-auto h-28 w-7 bg-gradient-to-b from-violet-deep to-violet" />
        <div aria-hidden="true" className="mx-auto -mt-1 h-6 w-10 rounded-md border-2 border-haze bg-panel" />
        <div className="-mt-2 overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl shadow-black/60">
          <div className="flex items-center justify-between bg-gradient-to-r from-violet-deep to-violet px-5 pb-4 pt-5">
            <span className="font-display text-xl font-black">
              {profile.short}
              <span className="text-aqua">.</span>
            </span>
            <span aria-hidden="true" className="h-2.5 w-14 rounded-full bg-ink" />
            <span className="text-sm font-medium">Cross-platform</span>
          </div>
          <img src={profile.photo} alt={profile.name} draggable={false} className="aspect-[5/4] w-full object-cover object-top" />
          <div className="p-5">
            <p className="heading text-2xl">{profile.name}</p>
            <p className="gradient-text mt-1.5 font-bold">{profile.roles[0]}</p>
            <ul className="mt-5 grid grid-cols-3 gap-2" aria-label="Platforms">
              {platforms.map(({ name, Icon }) => (
                <li key={name} className="flex flex-col items-center gap-1.5 rounded-xl bg-white/5 py-3 text-sm">
                  <Icon size={18} className="text-aqua" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-sm text-haze">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} aria-hidden="true" /> {profile.location}
              </span>
              <span className="whitespace-nowrap text-white">
                {stats[1].value}
                {stats[1].suffix} projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdCard;
