// import type { ButtonType } from '../components/Button'
// import { mount } from '@vue/test-utils'
import { describe, it } from 'vitest'
// import Button from '../components/Button/Button.vue'

const benchIt = (name: string, fn: () => void) => {
  it(name, ({ bench }) => bench(name, fn).run())
}

describe('button Performance', () => {
  benchIt('button mount', () => {
    // mount(Button, {
    //   slots: {
    //     default: 'Test Button',
    //   },
    // })
  })

  benchIt('button with props mount', () => {
    // mount(Button, {
    //   props: {
    //     type: 'primary',
    //     size: 'large',
    //     disabled: false,
    //     round: true,
    //   },
    //   slots: {
    //     default: 'Test Button',
    //   },
    // })
  })

  benchIt('multiple Button mounts', () => {
    for (let i = 0; i < 100; i++) {
      // mount(Button, {
      //   props: {
      //     type: i % 2 === 0 ? 'primary' : ('default' as ButtonType),
      //   },
      //   slots: {
      //     default: `Button ${i}`,
      //   },
      // })
    }
  })
})
