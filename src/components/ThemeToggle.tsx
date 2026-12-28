import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme';

const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  const icon = 'absolute transition duration-500';
  return (
    <button
      type="button"
      onClick={(e) => toggle(e.currentTarget)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg transition-colors hover:border-violet hover:text-violet"
    >
      <Sun size={18} className={`${icon} ${dark ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
      <Moon size={18} className={`${icon} ${dark ? '-rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
    </button>
  );
};

export default ThemeToggle;
