// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { normalizeRippleColor, vRipple } from '../src/directives/ripple'

const DEFAULT_COLOR = 'rgba(0, 0, 0, 0.1)'

describe('normalizeRippleColor()', () => {
  it.each([
    '#fff',
    '#ffff',
    '#ffffff',
    '#ffffffff',
    'rgb(0, 0, 0)',
    'rgba(0, 0, 0, 0.1)',
    'rgb(255 255 255 / 50%)',
    'hsl(120deg 75% 25%)',
    'RED',
    'transparent',
    'rebeccapurple',
  ])('accepts the legal color %s', (color) => {
    expect(normalizeRippleColor(color)).toBe(color)
  })

  it.each([
    'red; position: fixed; inset: 0',
    'red;position:fixed;inset:0',
    'rgb(1, 2, 3); position: fixed',
    'url(javascript:alert(1))',
    'expression(alert(1))',
    '#ggg',
    '#ff',
    'not-a-color',
    '   ',
    '',
  ])('falls back to the default color for %o', (color) => {
    expect(normalizeRippleColor(color)).toBe(DEFAULT_COLOR)
  })

  it('falls back for non-string values', () => {
    expect(normalizeRippleColor()).toBe(DEFAULT_COLOR)
    expect(normalizeRippleColor(42 as never)).toBe(DEFAULT_COLOR)
  })
})

describe('vRipple', () => {
  it('keeps injected declarations out of the ripple cssText', () => {
    const el = document.createElement('div')
    document.body.appendChild(el)

    vRipple.mounted!(el as never, { value: 'red; position: fixed; inset: 0' } as never)
    const handler = (el as unknown as { __rippleHandler: (event: MouseEvent) => void }).__rippleHandler
    handler(new MouseEvent('mousedown', { clientX: 10, clientY: 10 }))

    const container = el.lastElementChild as HTMLElement
    const ripple = container.firstElementChild as HTMLElement

    expect(ripple.style.position).toBe('absolute')
    expect(ripple.style.backgroundColor).toBe(DEFAULT_COLOR)
    expect(ripple.style.inset).toBe('')

    el.remove()
  })
})
