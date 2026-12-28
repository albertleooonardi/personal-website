// Everything personal on the site lives here and in projects.ts / gallery.ts.

export interface Source {
  name: string;
  role: string;
  dates: string;
  summary: string;
  href: string;
  /** Optional square logo in /public. Without one, the card shows a monogram. */
  icon?: string;
  /** A source that stands for several others shows each one in its card. */
  group?: string[];
}

export const site = {
  name: 'Albert Leonardi',
  role: 'Machine Learning Engineer',
  focus: 'I build AI automation, data pipelines, and production ML systems.',
  description: 'Albert Leonardi, machine learning engineer in Jakarta, Indonesia, building AI automation, data pipelines, and production ML systems.',
  url: 'https://albertleonardii.vercel.app',
  /** Shown on the home and blog pages, e.g. { label: 'GitHub', href: 'https://github.com/…' }. */
  socials: [
    { label: 'GitHub', href: 'https://github.com/albertleooonardi' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/albert-leonardi/' },
  ] as { label: string; href: string }[],
  /** Linked from the gallery once it has works. */
  instagram: '',
};

// People and places behind the hover cards on the home page, and the
// timeline on the blog page.
export const sources: Record<string, Source> = {
  // Background from Albert’s public LinkedIn profile, reviewed October 2026.
  cpi: {
    name: 'Charoen Pokphand Indonesia',
    role: 'Machine Learning Engineer',
    dates: '2025–present',
    summary: 'Building AI automation, data infrastructure, and real-time web applications with FastAPI, n8n, Airflow, Kafka, and Next.js.',
    href: 'https://www.linkedin.com/in/albert-leonardi/',
  },
  bncc: {
    name: 'Bina Nusantara Computer Club',
    role: 'Back-End & Java Mentor',
    dates: '2024–2025',
    summary: 'Mentored students in back-end development and Java, covering Laravel, MySQL, object-oriented programming, and practical projects.',
    href: 'https://www.linkedin.com/in/albert-leonardi/',
  },
  binus: {
    name: 'BINUS University',
    role: 'Computer Science',
    dates: '2022–2026',
    summary: 'Bachelor’s degree in Computer Science.',
    href: 'https://www.linkedin.com/in/albert-leonardi/',
  },
  aether: {
    name: 'Aether',
    role: 'Weather, maps & AI',
    dates: '2026',
    summary: 'A weather app that checks rain along your route, with live radar and an AI assistant.',
    href: '/projects/aether',
  },
  leo: {
    name: 'L.E.O.',
    role: 'LLM Efficiency Orchestrator',
    dates: '2026 · open source',
    summary: 'An open-source, local-first orchestrator you run yourself, routing every task to the cheapest model that can do it well — still actively being built.',
    href: '/projects/leo',
  },
};
