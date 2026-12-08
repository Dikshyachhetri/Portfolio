import { existsSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { TOOLBOX } from '../src/lib/toolbox'

const root = process.cwd()

describe('toolbox', () => {
  it('contains the 25 tools from the CV, once each', () => {
    expect(TOOLBOX).toHaveLength(25)
    expect(new Set(TOOLBOX.map((tool) => tool.name)).size).toBe(TOOLBOX.length)
  })

  it('never repeats an icon', () => {
    const icons = TOOLBOX.map((tool) => tool.icon)
    expect(new Set(icons).size).toBe(icons.length)
  })

  it.each(TOOLBOX)('$name: icon exists', ({ icon }) => {
    const file = resolve(root, 'public/skill-icons', icon)
    expect(existsSync(file), `missing icon ${icon}`).toBe(true)
    expect(statSync(file).size, `${icon} looks empty`).toBeGreaterThan(100)
  })
})
