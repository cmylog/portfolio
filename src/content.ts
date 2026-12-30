export const projects = [
  [
    'Relay Notes',
    'relay-notes',
    'Webhook delivery',
    'A small service that captures webhooks and lets you replay failed deliveries.',
    'Go · PostgreSQL · Docker',
    '#d18860',
  ],
  [
    'Queue Lab',
    'queue-lab',
    'Background jobs',
    'A playground for watching jobs move through a queue, retry, and finish.',
    'Node.js · Redis · Docker',
    '#cead69',
  ],
  [
    'Pocket Index',
    'pocket-index',
    'Search API',
    'A tiny API for indexing personal notes and finding them again by keyword or tag.',
    'TypeScript · PostgreSQL',
    '#7092c4',
  ],
] as const

export const writing = [
  [
    'Graceful Shutdown in Code',
    'A Go server that drains requests, stops workers, and closes resources.',
    '2 nov 2026',
    'Backend First Principles',
  ],
  [
    'Resource Cleanup and Reverse Order',
    'What resources a backend acquires and why teardown runs in reverse order.',
    '2 nov 2026',
    'Backend First Principles',
  ],
  [
    'Observability Is a Team Practice',
    'How developers and operations teams use signals to understand production systems.',
    '29 oct 2026',
    'Backend First Principles',
  ],
  [
    'Week 1: Rebuilding My Portfolio',
    'Moving from a single-page portfolio to a site built around projects and writing.',
    '1 may 2026',
    'Building in Public',
  ],
  [
    'How I Think About Data Fetching in Next.js',
    'Where I fetch data in App Router projects and why.',
    '28 apr 2026',
    'Technical Notes',
  ],
  [
    'What I Learned Building DevMeet',
    'Notes on Prisma models and responsive UI from building an event platform.',
    '10 mar 2026',
    'Building in Public',
  ],
] as const

export const prs = [
  [
    'Clarify the three-day Lalibela itinerary and airfare in five languages',
    'sador-ethiopia-tour',
    '5',
    'dec ’26',
  ],
  ['Cloudinary image migration', 'sador-ethiopia-tour', '4', 'dec ’26'],
  [
    'SEO: metadata, structured data, content and performance',
    'sador-ethiopia-tour',
    '3',
    'dec ’26',
  ],
  [
    'Update Terms & Conditions with client’s refund fees',
    'extra-ordinary-tour',
    '26',
    'nov ’26',
  ],
  [
    'Cache locale pages and use Cloudinary image loader',
    'simien-ethio-tours',
    '2',
    'nov ’26',
  ],
] as const

export const books = [
  ['Deep Work', 'Cal Newport', '#234f59'],
  ['The Psychology of Money', 'Morgan Housel', '#b57839'],
  ['Clean Code', 'Robert C. Martin', '#7e584a'],
] as const

export const achievements = [
  [
    'Production-ready project work',
    'Delivered multilingual tourism websites and a full-stack resource library.',
    '2026',
  ],
  [
    'Software development journey',
    'Started building modern interfaces with JavaScript, TypeScript, and React.',
    '2025',
  ],
  [
    'Academic foundation',
    'Began university studies and developed a practice of analytical problem-solving.',
    '2024',
  ],
] as const

export const otherProjects = [
  ['Traceboard', 'A dashboard for comparing request traces', 'sample'],
  ['Night Shift', 'A scheduler for recurring background tasks', 'sample'],
  ['Tiny Cache', 'A cache with per-key expiry and basic metrics', 'sample'],
] as const

export const skills = {
  'Go': ['Go', 'Echo', 'pgx', 'Tern', 'Asynq', 'Koanf', 'zerolog'],
  'TypeScript': ['TypeScript', 'Node.js', 'NestJS', 'Express.js', 'Prisma'],
  'Data & tools': ['PostgreSQL', 'Redis', 'REST APIs', 'Git', 'Postman'],
  'Web & mobile': ['React', 'Next.js', 'React Native', 'Tailwind CSS'],
} as const

export const calendar = {
  title: '311 contributions in 2026',
  days: {
    '2026-11-22': 1,
    '2026-11-29': 2,
    '2026-12-06': 1,
    '2026-12-13': 2,
    '2026-12-27': 2,
    '2026-11-23': 3,
    '2026-11-30': 1,
    '2026-12-07': 2,
    '2026-12-14': 1,
    '2026-12-01': 1,
    '2026-12-08': 1,
    '2026-12-15': 3,
    '2026-12-29': 1,
    '2026-12-02': 1,
    '2026-12-03': 2,
    '2026-12-10': 1,
    '2026-12-17': 2,
    '2026-12-24': 1,
    '2026-11-27': 1,
    '2026-12-04': 2,
    '2026-12-11': 1,
    '2026-12-18': 1,
    '2026-12-25': 2,
    '2026-11-21': 1,
    '2026-11-28': 3,
    '2026-12-05': 1,
    '2026-12-12': 1,
    '2026-12-19': 1,
    '2026-12-26': 4,
  },
} as const
