/**
 * The software list from Dikshya's CV, kept in one place so the hero
 * toolbox and any future toolkit UI stay in sync.
 */
export type Tool = {
  name: string
  /** file in public/skill-icons */
  icon: string
  /** small printed badge for future Figma variants */
  badge?: 'M' | 'AI'
}

export const TOOLBOX: Tool[] = [
  { name: 'Figma', icon: 'figma.svg' },
  { name: 'Claude', icon: 'claude.svg' },
  { name: 'Lovable', icon: 'lovable.svg' },
  { name: 'v0', icon: 'v0.svg' },
  { name: 'Cursor AI', icon: 'cursor.svg' },
  { name: 'Uizard', icon: 'uizard.svg' },
  { name: 'Stitch', icon: 'stitch.png' },
  { name: 'Adobe Illustrator', icon: 'illustrator.svg' },
  { name: 'Adobe XD', icon: 'xd.svg' },
  { name: 'Adobe Photoshop', icon: 'photoshop.svg' },
  { name: 'Sketch', icon: 'sketch.svg' },
  { name: 'DaVinci Resolve', icon: 'davinci-resolve.svg' },
  { name: 'Procreate', icon: 'procreate.png' },
  { name: 'FigJam', icon: 'figjam.svg' },
  { name: 'Miro', icon: 'miro.svg' },
  { name: 'Google Analytics', icon: 'google-analytics.svg' },
  { name: 'Hotjar', icon: 'hotjar.svg' },
  { name: 'Elementor', icon: 'elementor.svg' },
  { name: 'DeepSeek', icon: 'deepseek.svg' },
  { name: 'HTML', icon: 'html5.svg' },
  { name: 'CSS', icon: 'css3.svg' },
  { name: 'SCSS', icon: 'sass.svg' },
  { name: 'JavaScript', icon: 'javascript.svg' },
  { name: 'Bootstrap', icon: 'bootstrap.svg' },
  { name: 'Git', icon: 'git.svg' },
]

/**
 * Optical fit measured from each file's alpha bounds rather than eyeballed:
 * `scale` enlarges the artwork until its longest side reaches the tile edge,
 * `x`/`y` (in % of the tile) nudge it so the artwork's own centre lands dead
 * centre in the square. Only icons that need a nudge are listed.
 */
export type IconFit = { scale: number; x?: number; y?: number }

export const ICON_FIT: Record<string, IconFit> = {
  'google-analytics.svg': { scale: 1.369, y: -4.28 },
  'cursor.svg': { scale: 1.231 },
  'figjam.svg': { scale: 1.202 },
  'uizard.svg': { scale: 1.185, x: -4.86, y: -4.86 },
  'claude.svg': { scale: 1.049 },
  'html5.svg': { scale: 1.024 },
  'css3.svg': { scale: 1.02 },
  'javascript.svg': { scale: 1.02 },
  'bootstrap.svg': { scale: 1.016, y: -0.6 },
  'git.svg': { scale: 1.012 },
  'figma.svg': { scale: 1, x: -2.34 },
}
