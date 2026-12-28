import { Bot, ShieldCheck } from 'lucide-react';

// Files in public/tools. Black logos are turned white on the dark theme.
const logos: Record<string, string> = {
  React: 'react', 'React Native': 'react', 'Next.js': 'nextjs', JavaScript: 'javascript', TypeScript: 'typescript', Vue: 'vuejs', Electron: 'electron',
  Bootstrap: 'bootstrap', 'Tailwind CSS': 'tailwindcss', Tailwind: 'tailwindcss', HTML5: 'html5', CSS3: 'css3', 'Node.js': 'nodejs', Express: 'express',
  Git: 'git', GitHub: 'github', MongoDB: 'mongodb', Convex: 'convex', Postman: 'postman', Vercel: 'vercel', OAuth: 'oauth', 'VS Code': 'vscode',
  Figma: 'figma', Canva: 'canva', Firebase: 'firebase', Supabase: 'supabase', Expo: 'expo', Render: 'render', PostgreSQL: 'postgresql', MySQL: 'mysql',
};
const black = ['nextjs', 'express', 'github', 'vercel', 'expo', 'render', 'oauth'];

/** Decorative: the tool's name is always written next to it. */
const ToolLogo = ({ name, className = 'h-5 w-5' }: { name: string; className?: string }) => {
  if (name === 'NextAuth') return <ShieldCheck aria-hidden="true" className={`${className} text-violet`} />;
  if (name === 'Agentic Engineering') return <Bot aria-hidden="true" className={`${className} text-violet`} />;
  const file = logos[name];
  return file ? <img src={`/tools/${file}.svg`} alt="" className={`${className} object-contain ${black.includes(file) ? 'dark:invert' : ''}`} /> : null;
};

export default ToolLogo;
