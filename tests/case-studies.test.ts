import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseHTML } from 'linkedom'
import { describe, expect, it } from 'vitest'

const root = process.cwd()
const appSource = readFileSync(resolve(root, 'src/App.tsx'), 'utf8')

/** every case study page that is wired to a route */
const pages = [...new Set([...appSource.matchAll(/htmlFile="([^"]+)"/g)].map((m) => m[1]))]

function load(file: string) {
  const html = readFileSync(resolve(root, 'public', file), 'utf8')
  return { html, document: parseHTML(html).document }
}

describe.each(pages)('%s', (file) => {
  it('has a title and a meta description', () => {
    const { document } = load(file)
    expect((document.querySelector('title')?.textContent ?? '').trim().length).toBeGreaterThan(10)
    const description = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''
    expect(description.length).toBeGreaterThan(40)
  })

  it('uses house punctuation (no em dashes)', () => {
    const { html } = load(file)
    expect(html).not.toContain('\u2014')
    expect(html).not.toContain('&mdash;')
  })

  it('keeps every .sec section as a direct child of main', () => {
    const { document } = load(file)
    for (const section of document.querySelectorAll('section.sec')) {
      expect(section.parentElement?.tagName.toLowerCase(), 'section nested inside another block').toBe('main')
    }
  })

  it('has a rail whose links all resolve to sections', () => {
    const { document } = load(file)
    const rail = document.querySelector('.rail')
    if (!rail) return

    const links = [...rail.querySelectorAll('a[href^="#"]')]
    expect(links.length).toBeGreaterThan(0)

    const seen = new Set<string>()
    for (const link of links) {
      const id = link.getAttribute('href')!.slice(1)
      expect(seen.has(id), `duplicate rail link #${id}`).toBe(false)
      seen.add(id)

      const target = document.getElementById(id)
      expect(target, `rail points at missing #${id}`).not.toBeNull()
      expect(target!.tagName.toLowerCase()).toBe('section')
    }
  })

  it('handles the portfolio iframe shell when it has a rail', () => {
    const { html, document } = load(file)
    if (!document.querySelector('.rail')) return
    expect(html).toContain('embed=1')
    expect(html).toContain('embed-view')
  })

  it('keeps the stepper tabs and panels in sync', () => {
    const { document } = load(file)
    const stepper = document.querySelector('[data-stepper]')
    if (!stepper) return

    const tabs = [...stepper.querySelectorAll('[role="tab"]')]
    const panels = [...stepper.querySelectorAll('[role="tabpanel"]')]

    expect(tabs.length).toBeGreaterThan(1)
    expect(panels.length).toBe(tabs.length)
    expect(tabs.filter((t) => t.getAttribute('aria-selected') === 'true')).toHaveLength(1)

    for (const tab of tabs) {
      const panelId = tab.getAttribute('aria-controls')
      expect(panelId, 'tab without aria-controls').toBeTruthy()

      const panel = document.getElementById(panelId!)
      expect(panel, `missing panel #${panelId}`).not.toBeNull()
      expect(panel!.tagName.toLowerCase()).toBe('div')
    }
  })
})
