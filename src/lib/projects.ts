export type Project = {
  /** slug, also used as the card anchor id */
  id: string
  title: string
  /** file in public/project-cards */
  card: string
  /** route registered in App.tsx */
  path: string
  /** short scope labels shown in the work index */
  tags: string[]
  /** one-line explanation of the product problem */
  blurb: string
  /** measured outcome, or the scope when there is no honest metric */
  outcome: string
  /** featured on the home page */
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'raraspace',
    title: 'RaraSpace EMS',
    card: 'rara-card.png',
    path: '/case/raraspace',
    tags: ['Enterprise', 'ERP', 'Web / PWA'],
    blurb: 'Employee management, rebuilt around the people who run it.',
    outcome: '100% ops efficiency gain',
    featured: true,
  },
  {
    id: 'intellix',
    title: 'Intellix Diagnostics',
    card: 'intellix-card.png',
    path: '/case/intellix',
    tags: ['Healthcare', 'KPI dashboard'],
    blurb: 'Clinical KPIs that fit the way care teams actually work.',
    outcome: '30% satisfaction lift',
    featured: true,
  },
  {
    id: 'loksewa',
    title: 'Loksewa Pro',
    card: 'loksewa-card.png',
    path: '/case/loksewa',
    tags: ['EdTech', 'Mobile'],
    blurb: 'Civil-service exam prep for 10,000+ candidates.',
    outcome: '10K+ downloads · 4.4\u2605',
    featured: true,
  },
  {
    id: 'myra',
    title: 'Myra Cooperative ERP',
    card: 'myra-card.png',
    path: '/case/myra',
    tags: ['Fintech', 'ERP', 'Enterprise'],
    blurb: 'A cooperative platform built for the whole country.',
    outcome: 'National cooperative network',
    featured: true,
  },
  {
    id: 'xuno',
    title: 'XUNO Payments',
    card: 'xuno-card.png',
    path: '/case/xuno',
    tags: ['Fintech', 'Payments', 'Web / Mobile'],
    blurb: 'Remittance and money transfer, without the friction.',
    outcome: 'Remittance + transfers',
    featured: true,
  },
  {
    id: 'ai-workflow',
    title: 'Designing and Building with AI',
    card: 'ai-card.png',
    path: '/case/ai-workflow',
    tags: ['AI', 'Workflow', 'Process'],
    blurb: 'From vibe coding to a structured design-and-build workflow.',
    outcome: 'Design + build, end to end',
    featured: true,
  },
  {
    id: 'nac',
    title: 'NAC Ground Support',
    card: 'nac-card.png',
    path: '/case/nac',
    tags: ['Aviation', 'Inventory', 'Billing'],
    blurb: "Ground support software for Nepal's national carrier.",
    outcome: 'Ops, billing + inventory',
    featured: false,
  },
  {
    id: 'heliski',
    title: 'Heliski International',
    card: 'heliski-card.png',
    path: '/case/heliski',
    tags: ['Travel', 'Booking', 'Web'],
    blurb: 'Booking for heli-ski adventures, without the guesswork.',
    outcome: 'End-to-end booking',
    featured: false,
  },
  {
    id: 'passion',
    title: 'Passion Projects',
    card: 'passion-card.png',
    path: '/case/passion',
    tags: ['Illustration', 'Side projects'],
    blurb: 'The work made for the love of making.',
    outcome: 'Illustration + side projects',
    featured: false,
  },
]

export const featuredProjects = projects.filter(project => project.featured)

/** card art resized for the home-page index; keeps the full PNGs for /work */
export const projectThumbs: Record<string, string> = {
  raraspace: 'rara.jpg',
  intellix: 'intellix.jpg',
  loksewa: 'loksewa.jpg',
  myra: 'myra.jpg',
  xuno: 'xuno.jpg',
  'ai-workflow': 'ai.jpg',
  nac: 'nac.jpg',
  heliski: 'heliski.jpg',
  passion: 'passion.jpg',
}
