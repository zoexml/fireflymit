import { describe, expect, it } from 'vitest'
import config from '../index.mjs'

describe('commitlint-config', () => {
  it('extends conventional commits config', () => {
    expect(config.extends).toEqual(['@commitlint/config-conventional'])
  })
})
