import { describe, expect, it } from 'vitest'
import fireflymit from '../index.mjs'

describe('eslint-config', () => {
  it('exports a callable config factory', () => {
    expect(typeof fireflymit).toBe('function')
  })

  it('resolves to an ESLint flat config array', async () => {
    expect(Array.isArray(await fireflymit())).toBe(true)
  })

  it('merges project rules on top of team rules', async () => {
    const config = await fireflymit({ rules: { 'no-debugger': 'error' } })

    expect(config.some(item => item.rules?.['no-debugger'] === 'error')).toBe(true)
  })
})
