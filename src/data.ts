export type Project = { title: string; description: string; image: string; tech: string[]; liveUrl?: string; githubUrl?: string; appStoreUrl?: string; playStoreUrl?: string; featured: boolean };

export const projects: Project[] = [
  {
    title: 'MIGO Rider',
    description: 'A ride-hailing app for Android and iPhone. Riders search for a place, see the fare upfront, book a driver and follow the trip live on a map.',
    image: '/migo-rider.jpg',
    tech: ['React Native', 'Expo', 'TypeScript', 'Convex', 'Firebase'],
    appStoreUrl: 'https://apps.apple.com/app/id6837708774',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.migorider.migotech',
    githubUrl: '', // repo not public
    featured: true
  },
  {
    title: 'MIGO Driver',
    description: 'The driver side of MIGO, for Android and iPhone. Drivers go online, accept nearby ride requests, navigate each trip and keep track of their earnings.',
    image: '/migo-driver.jpg',
    tech: ['React Native', 'Expo', 'TypeScript', 'Convex', 'Firebase'],
    appStoreUrl: 'https://apps.apple.com/app/id6837708579',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.migodriver.migotech',
    githubUrl: '', // repo not public
    featured: true
  },
  {
    title: 'Audiophile E-Commerce Platform',
    description: 'A full-stack e-commerce solution built with React, Convex, and Paystack. Features include user authentication, payment processing etc.',
    image: '/image.png',
    tech: ['React', 'Typescript', 'TailwindCSS', 'Shadcn', 'Convex',],
    liveUrl: 'https://hng13-stage3-audiophile-store.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/hng13-stage3-audiophile-store',
    featured: true
  },
  {
    title: 'FarmMarket',
    description: 'An e-commerce marketplace that connects farmers directly with buyers, letting them buy and sell fresh farm produce online.',
    image: '/FM.png',
    tech: ['React', 'MongoDB', 'stripe', 'TailwindCSS', 'Material-UI'],
    liveUrl: 'https://rural-grow-connect.vercel.app/',
    githubUrl: '', // repo not public,
    featured: true
  },
  {
    title: 'Abelov Customer Relationship Management System',
    description: 'A customer relationship management system for a hardware maintainance company with a responsive design.',
    image: '/acrms.png',
    tech: ['React', 'Typescript', 'Supabase', 'Tailwind CSS'],
    liveUrl: 'https://acrms.vercel.app',
    githubUrl: 'https://github.com/DavidManiIbrahim/acrms',
    featured: false
  },
  {
    title: 'Abelov Technical Records',
    description: 'A comprehensive record management system for recording and tracking customers job request.',
    image: '/arms.png',
    tech: ['React', 'TypeScript', 'TailwindCSS', 'Node', 'Express', 'MongoDB'],
    liveUrl: 'https://abelov-technical-records-main.onrender.com/',
    githubUrl: 'https://github.com/DavidManiIbrahim/Abelov-Records-Management-System',
    featured: true
  },
  {
    title: 'FoodSpot',
    description: 'A restorant tracker that will help you fing the  nearest restaurant close to your location.',
    image: '/food.png',
    tech: ['Next.js', 'TypeScript', 'TailwindCSS', 'Node', 'Express', 'MongoDB'],
    liveUrl: 'https://foodspot.onrender.com/',
    githubUrl: '', // repo not public,
    featured: false
  },
  {
    title: 'Gabyto Inventory Management System',
    description: 'An inventory management system for Gabyto pharmacy to help them log their drugs and manage inventory.',
    image: '/GIMS.png',
    tech: ['React', 'Material UI', 'Supabase', 'TailwindCSS'],
    liveUrl: 'https://gabyto-inventory-management-system.vercel.app/',
    githubUrl: '', // repo not public,
    featured: true
  },
  {
    title: 'Suggestion Box',
    description: 'A modern feedback and suggestion platform with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Supabase.',
    image: '/box.jpg',
    tech: ['React', 'Supabase', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://incomparable-cocada-b8264f.netlify.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/University-Suggestion-Box',
    featured: false
  },
  {
    title: 'Doc-mgmt-system',
    description: 'An A document management system with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Supabase.',
    image: '/doc.png',
    tech: ['React', 'Supabase', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://doc-mgmt-sys.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/doc-mgmt-sys',
    featured: false
  },
  {
    title: 'exams-mgmt-system',
    description: 'An exam management system with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Supabase.',
    image: '/exams.png',
    tech: ['React', 'Supabase', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://exam-ace-beta.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/exam-mgmt-sys',
    featured: false
  },
  {
    title: 'attendance-mgmt-system',
    description: 'An exam management system with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Supabase.',
    image: '/attendance.png',
    tech: ['React', 'Supabase', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://attendance-mgmt-sys.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/attendance-mgmt-sys',
    featured: false
  },
  {
    title: 'Abelov IT Academy',
    description: 'An IT Academy management system with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Convex.',
    image: '/IT.png',
    tech: ['React', 'Convex', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://abelov-it-academy.onrender.com/',
    githubUrl: 'https://github.com/DavidManiIbrahim/abelov-it-academy',
    featured: false
  },
  {
    title: 'Abelov sales management system',
    description: 'An sales management system with real time updates, admin moderation, and secure authentication built using React, TypeScript.',
    image: '/sales.png',
    tech: ['React', 'MongoDB', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://abelov-sales-management-system.onrender.com/',
    githubUrl: 'https://github.com/DavidManiIbrahim/abelov-sales-management-system',
    featured: false
  },
  {
    title: 'Northling',
    description: 'An language learning management system with real time updates, admin moderation, and secure authentication built using React, TypeScript.',
    image: '/north.png',
    tech: ['React', 'MongoDB', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://northling.onrender.com/',
    githubUrl: 'https://github.com/DavidManiIbrahim/northling',
    featured: false
  },
  {
    title: 'Cyberdata Automations Limited',
    description: 'A management system for a local computer and tech school, built to run its day-to-day administration in one place.',
    image: '/cyber.jpg',
    tech: ['React', 'Supabase', 'TailwindCSS', 'TypeScript'],
    liveUrl: 'https://cyberdata-automations-limited.vercel.app/',
    githubUrl: '', // repo not public,
    featured: false
  },
  {
    title: 'MIGO Rides Website',
    description: 'The website for MIGO, a ride-hailing service in Calabar. It presents the rider and driver apps, explains safety and pricing, and collects launch sign-ups.',
    image: '/migo-rides.jpg',
    tech: ['Vue', 'Vite', 'GSAP', 'Convex'],
    liveUrl: 'https://www.migotech.org/',
    githubUrl: 'https://github.com/DavidManiIbrahim/MigoWebsite',
    featured: false
  },
  {
    title: 'Noble Path Academy',
    description: 'A school website and management portal covering admissions, academics, attendance, fees and results, with separate access for students, parents, teachers and administrators.',
    image: '/noble-path.jpg',
    tech: ['React', 'TypeScript', 'Supabase', 'TailwindCSS'],
    liveUrl: 'https://noble-path-academy-suite.onrender.com/',
    githubUrl: '', // repo not public
    featured: false
  },
  {
    title: 'Tungut-Dera',
    description: 'A community website for Shelleng and the Dera people, sharing their history, festivals, events, news and photo gallery.',
    image: '/tungut-dera.jpg',
    tech: ['React', 'TypeScript', 'Supabase', 'TailwindCSS'],
    liveUrl: 'https://tugutdera.vercel.app/',
    githubUrl: '', // repo not public
    featured: false
  },
  {
    title: 'RUBY Alumni Network',
    description: 'An alumni platform with member approval, a searchable directory, shared photo galleries, announcements and an AI assistant.',
    image: '/ruby-alumni.jpg',
    tech: ['React', 'TypeScript', 'Firebase', 'TailwindCSS'],
    liveUrl: 'https://ruby-alumni.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/RUBY-Alumni',
    featured: false
  },
  {
    title: 'Aid Tracker',
    description: 'A humanitarian aid platform for Nigeria that uses blockchain to make the path from donors to beneficiaries easier to follow.',
    image: '/aid-tracker.jpg',
    tech: ['Next.js', 'React', 'TailwindCSS'],
    liveUrl: 'https://aid-trackers.vercel.app/',
    githubUrl: '', // repo not public
    featured: false
  },
  {
    title: 'Wosa',
    description: 'An alumni social platform with real time updates, admin moderation, and secure authentication built using React, TypeScript, and Supabase.',
    image: '/wosa.jpg',
    tech: ['React', 'Supabase', 'Typescript', 'TailwindCSS'],
    liveUrl: 'https://wossa.vercel.app',
    githubUrl: '', // repo not public,
    featured: false
  },
  {
    title: "Sunday Yusuf Tonga",
    description: 'A cinematic biography site for Barrister Sunday Yusuf Tonga, a health economist and Special Adviser to the Governor of Taraba State.',
    image: '/sytonga.jpg',
    tech: ['React', 'TypeScript', 'TanStack Start', 'TailwindCSS', 'Framer Motion'],
    liveUrl: 'https://sytonga.vercel.app/',
    githubUrl: '', // repo not public
    featured: false
  },
  {
    title: "Kayeni Yusuf's Journey",
    description: 'An animated biography site for Kayeni Yusuf, a chartered accountant and entrepreneur, covering his life, ventures and achievements.',
    image: '/kayeni-yusuf.jpg',
    tech: ['React', 'TypeScript', 'TanStack Start', 'TailwindCSS', 'Framer Motion'],
    liveUrl: '',
    githubUrl: 'https://github.com/DavidManiIbrahim/kayeni-yusufs-journey',
    featured: false
  },
  {
    title: "Luxury Meets Culture",
    description: 'The landing site for a one-day workshop for luxury wedding planners, photographers and videographers, with the schedule, ticket tiers and a waitlist.',
    image: '/luxury-meets-culture.jpg',
    tech: ['React', 'TypeScript', 'TanStack Start', 'TailwindCSS'],
    liveUrl: 'https://luxury-meets-culture.vercel.app/',
    githubUrl: '', // repo not public
    featured: false
  },
  {
    title: 'Invoice App',
    description: 'An invoicing app for creating, editing and tracking invoices as draft, pending or paid, with status filters and light and dark themes.',
    image: '/invoice-app.jpg',
    tech: ['React', 'JavaScript', 'Vite'],
    liveUrl: 'https://hng-14-stage-2-task.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/HNG14-STAGE2TASK',
    featured: false
  },
  {
    title: 'Habit Tracker',
    description: 'A daily habit tracker with accounts, a personal dashboard and streaks to keep users going.',
    image: '/habit-tracker.jpg',
    tech: ['Next.js', 'TypeScript', 'TailwindCSS'],
    liveUrl: 'https://hng14-stage3-habit-tracker-next.vercel.app/',
    githubUrl: 'https://github.com/DavidManiIbrahim/hng14-stage3-habitTracker-next',
    featured: false
  }
];

export const profile = {
  name: 'David Mani Ibrahim',
  short: 'Mani',
  roles: ['Software Engineer', 'Cross-Platform Developer'],
  intro:
    'I build cross-platform apps for web, mobile and desktop that look good, feel fast and are easy to use.',
  email: 'ibrahimmanidavid@gmail.com',
  phone: '+234 803 0488 805',
  location: 'Adamawa State, Nigeria',
  photo: '/mani.jpg',
};

// Add your LinkedIn profile URL here; LinkedIn links stay hidden while it is empty.
export const LINKEDIN_URL = '';

export const socials = [
  { name: 'GitHub', url: 'https://github.com/DavidManiIbrahim' },
  { name: 'LinkedIn', url: LINKEDIN_URL },
  { name: 'X', url: 'https://x.com/Mhanee001' },
].filter((s) => s.url);

export const skills = [
  { name: 'React / Next.js', level: 75 },
  { name: 'JavaScript / TypeScript', level: 50 },
  { name: 'Vue', level: 45 },
  { name: 'React Native', level: 55 },
  { name: 'Bootstrap / Tailwind CSS', level: 72 },
  { name: 'HTML5 / CSS3', level: 100 },
  { name: 'Node.js / Express', level: 50 },
  { name: 'Vibe Coding', level: 82 },
  { name: 'Git / GitHub', level: 88 },
  { name: 'MongoDB', level: 60 },
];

export const tools = [
  'Convex', 'Postman', 'Vercel', 'OAuth', 'NextAuth', 'VS Code', 'Figma',
  'Canva', 'Firebase', 'Supabase', 'Expo', 'Render', 'PostgreSQL', 'MySQL',
];

export const strengths = [
  'Problem-solving mindset with attention to detail',
  'Collaborative approach and strong communication',
  'Continuous learning and adaptation to new technologies',
  'User-centered design thinking and accessibility focus',
];

export const features = [
  { title: 'Clean Code', description: 'Writing maintainable, scalable, and efficient code following best practices and industry standards.' },
  { title: 'Creative Design', description: 'Translating creative designs into pixel-perfect, responsive interfaces that engage users.' },
  { title: 'Performance', description: 'Optimizing applications for speed, accessibility, and seamless user experiences across all devices.' },
];

export const stats = [
  { value: 5, suffix: '+', label: 'Years experience' },
  { value: 50, suffix: '+', label: 'Projects completed' },
  { value: 700, suffix: '+', label: 'MIGO users' },
  { value: projects.length, suffix: '', label: 'Shown on this site' },
];
