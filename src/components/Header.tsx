import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from './Link';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useRouter } from '../lib/router';

const navItems = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Work' },
  { href: '/#contact', label: 'Contact' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const { path } = useRouter();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Slide away while reading down, come back as soon as the page moves up.
      if (Math.abs(y - last) > 8) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    setActive('');
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`/#${e.target.id}`)),
      { rootMargin: '-50% 0px -50% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 focus-within:translate-y-0 ${hidden && !open ? '-translate-y-full' : ''} ${scrolled ? 'border-b border-line/60 bg-ink/75 py-3 backdrop-blur-xl' : 'py-6'}`}>
      <nav className="container-x flex items-center justify-between">
        <Link href="/" className="block py-1">
          <Logo className="text-[1.35rem]" />
        </Link>

        <div className={`hidden items-center gap-1 rounded-full border border-line px-2 py-1.5 md:flex`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-1.5 text-sm transition duration-300 hover:bg-fg/10 hover:text-fg ${active === item.href ? 'bg-fg/10 text-fg' : 'text-haze'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="relative z-50 flex items-center gap-4">
          <ThemeToggle />
          <Link href="/#contact" className="btn-primary hidden !px-5 !py-2 text-sm md:inline-flex">
            Let's talk
          </Link>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
        </div>
      </nav>
    </header>

      <div className={`fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 transition-all duration-500 md:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        {navItems.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="heading border-b border-line py-4 text-5xl transition-all duration-500"
            style={{ transitionDelay: open ? `${i * 60}ms` : '0ms', transform: open ? 'none' : 'translateY(20px)' }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Header;
