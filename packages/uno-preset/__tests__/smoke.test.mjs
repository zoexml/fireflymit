import { describe, expect, it } from 'vitest'
import { presetFireflymit } from '../src/index'

const preset = presetFireflymit()

describe('uno-preset', () => {
  it('returns a named preset', () => {
    expect(preset.name).toBe('preset-fireflymit')
  })

  it('provides brand design tokens', () => {
    expect(preset.theme?.colors?.brand?.primary).toBe('#409eff')
    expect(preset.theme?.colors?.text?.primary).toBe('#303133')
  })

  it('provides rules', () => {
    expect(Array.isArray(preset.rules)).toBe(true)
  })
})
