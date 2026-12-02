import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const readJson = name =>
  JSON.parse(readFileSync(fileURLToPath(new URL(`../${name}`, import.meta.url)), 'utf8'))

describe('typescript-config', () => {
  it.each([
    'base.json',
    'build.json',
    'node.json',
    'vite.json',
    'vitepress.json',
    'vue.json',
  ])('parses %s', (file) => {
    expect(readJson(file)).toBeTypeOf('object')
  })

  it('base config enables strict mode', () => {
    expect(readJson('base.json').compilerOptions.strict).toBe(true)
  })

  it('vite config extends base and disables declaration maps', () => {
    const vite = readJson('vite.json')

    expect(vite.extends).toBe('./base.json')
    expect(vite.compilerOptions.declaration).toBe(false)
    expect(vite.compilerOptions.declarationMap).toBe(false)
  })
})
