import { describe, expect, it } from 'vitest'
import * as hooks from '../src/index'

const composables = ['useChildren', 'useCompRef', 'useLockScroll']
const directives = [
  'vClickOutside',
  'vCopy',
  'vDebounce',
  'vEmoji',
  'vInput',
  'vLazyLoad',
  'vLongpress',
  'vRipple',
  'vThrottle',
]

describe('hooks', () => {
  it.each(composables)('exports %s composable', (name) => {
    expect(hooks[name]).toBeTypeOf('function')
  })

  it.each(directives)('exports %s directive', (name) => {
    expect(hooks[name]).toBeTypeOf('object')
  })
})
