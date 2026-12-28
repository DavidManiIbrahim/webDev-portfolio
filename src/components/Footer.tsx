import { ArrowUp } from 'lucide-react';
import { profile, socials } from '../data';

const Footer = () => (
  <footer className="overflow-hidden border-t border-line pt-16">
    <div className="container-x">
      <div className="flex flex-col justify-between gap-10 md:flex-row">
        <div>
          <p className="text-haze">Have an idea?</p>
          <a href={`mailto:${profile.email}`} className="heading mt-2 inline-block text-2xl transition hover:text-violet md:text-4xl">
            {profile.email}
          </a>
        </div>
        <div className="flex items-start gap-6 text-sm text-haze">
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
              {s.name}
            </a>
          ))}
          <a href="#home" className="inline-flex items-center gap-1 transition hover:text-white">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <p aria-hidden="true" className="heading mt-16 select-none whitespace-nowrap text-center text-[14vw] uppercase xl:text-[12.5rem] leading-[0.8] text-white/[0.04]">
        Mani.dev
      </p>
      <div className="flex flex-col justify-between gap-2 border-t border-line py-6 text-sm text-haze md:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and developed with React, Tailwind &amp; GSAP</span>
      </div>
    </div>
  </footer>
);

export default Footer;
