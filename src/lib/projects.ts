export type Project = {
  /** slug, also used as the card anchor id */
  id: string
  title: string
  /** file in public/project-cards */
  card: string
  /** route registered in App.tsx */
  path: string
}

export const projects: Project[] = [
  {
    id: 'raraspace',
    title: 'RaraSpace EMS',
    card: 'rara-card.png',
    path: '/case/raraspace',
  },
  {
    id: 'intellix',
    title: 'Intellix Diagnostics',
    card: 'intellix-card.png',
    path: '/case/intellix',
  },
  {
    id: 'loksewa',
    title: 'Loksewa Pro',
    card: 'loksewa-card.png',
    path: '/case/loksewa',
  },
  {
    id: 'myra',
    title: 'Myra Cooperative ERP',
    card: 'myra-card.png',
    path: '/case/myra',
  },
  {
    id: 'nac',
    title: 'NAC Ground Support',
    card: 'nac-card.png',
    path: '/case/nac',
  },
  {
    id: 'xuno',
    title: 'XUNO Payments',
    card: 'xuno-card.png',
    path: '/case/xuno',
  },
  {
    id: 'heliski',
    title: 'Heliski International',
    card: 'heliski-card.png',
    path: '/case/heliski',
  },
  {
    id: 'ai-workflow',
    title: 'Designing and Building with AI',
    card: 'ai-card.png',
    path: '/case/ai-workflow',
  },
  {
    id: 'passion',
    title: 'Passion Projects',
    card: 'passion-card.png',
    path: '/case/passion',
  },
]
