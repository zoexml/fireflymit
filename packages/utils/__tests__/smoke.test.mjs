import { describe, expect, it } from 'vitest'
import {
  chunk,
  getPasswordStrength,
  PasswordStrength,
  randomColor,
  trimSpaces,
  unique,
  validateEmail,
  version,
} from '../src/index'

describe('utils', () => {
  it('exposes a version string', () => {
    expect(typeof version).toBe('string')
  })

  it('trims whitespace', () => {
    expect(trimSpaces('  firefly  ')).toBe('firefly')
  })

  it('deduplicates arrays', () => {
    expect(unique([1, 1, 2])).toEqual([1, 2])
  })

  it('chunks arrays', () => {
    expect(chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]])
  })

  it('generates six-digit hex colors', () => {
    for (let i = 0; i < 100; i++) {
      expect(randomColor()).toMatch(/^#[0-9a-f]{6}$/)
    }
  })

  it('validates emails', () => {
    expect(validateEmail('a@b.com')).toBe(true)
    expect(validateEmail('not-an-email')).toBe(false)
  })

  it('rates password strength', () => {
    expect(getPasswordStrength('abc')).toBe(PasswordStrength.WEAK)
    expect(getPasswordStrength('abc123')).toBe(PasswordStrength.MEDIUM)
    expect(getPasswordStrength('Abc123!')).toBe(PasswordStrength.STRONG)
  })
})
