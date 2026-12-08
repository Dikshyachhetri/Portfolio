import { existsSync, readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { featuredProjects, projects, projectThumbs } from '../src/lib/projects'

const root = process.cwd()
const appSource = readFileSync(resolve(root, 'src/App.tsx'), 'utf8')

/** every <Route path="/case/x" element={<CaseStudy htmlFile="x.html" />} /> */
const caseRoutes = [...appSource.matchAll(/path="([^"]+)"\s+element=\{<CaseStudy htmlFile="([^"]+)"/g)].map(
  (m) => ({ path: m[1], htmlFile: m[2] }),
)

describe('project list', () => {
  it('has unique ids and paths', () => {
    const ids = projects.map((p) => p.id)
    const paths = projects.map((p) => p.path)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(paths).size).toBe(paths.length)
  })

  it('orders the grid without duplicates', () => {
    expect(projects.length).toBe(caseRoutes.length)
  })

  it.each(projects)('$title: card art exists', ({ card }) => {
    const file = resolve(root, 'public/project-cards', card)
    expect(existsSync(file), `missing card ${card}`).toBe(true)
    expect(statSync(file).size, `${card} looks empty`).toBeGreaterThan(10_000)
  })

  it('features a unique subset for the home index', () => {
    const ids = featuredProjects.map((p) => p.id)
    expect(ids.length).toBe(6)
    expect(new Set(ids).size).toBe(ids.length)
    for (const project of featuredProjects) {
      expect(project.tags.length, `${project.id} needs tags`).toBeGreaterThan(0)
      expect(project.blurb.length, `${project.id} needs a blurb`).toBeGreaterThan(10)
      expect(project.outcome.length, `${project.id} needs an outcome`).toBeGreaterThan(3)
    }
  })

  it.each(projects)('$title: home thumbnail exists', ({ id }) => {
    const thumb = projectThumbs[id]
    expect(thumb, `no thumbnail mapping for ${id}`).toBeTruthy()
    const file = resolve(root, 'public/project-cards/thumbs', thumb)
    expect(existsSync(file), `missing thumbnail ${thumb}`).toBe(true)
    expect(statSync(file).size, `${thumb} looks empty`).toBeGreaterThan(10_000)
  })

  it.each(projects)('$title: route and page exist', ({ path }) => {
    const route = caseRoutes.find((r) => r.path === path)
    expect(route, `no <Route> for ${path}`).toBeDefined()
    expect(existsSync(resolve(root, 'public', route!.htmlFile)), `missing ${route!.htmlFile}`).toBe(true)
  })

  it('routes every case study page and no route is orphaned', () => {
    const routed = new Set(caseRoutes.map((r) => r.htmlFile))
    for (const project of projects) {
      const route = caseRoutes.find((r) => r.path === project.path)
      expect(route, `${project.path} is not routed`).toBeDefined()
      expect(routed.has(route!.htmlFile)).toBe(true)
    }
  })
})
