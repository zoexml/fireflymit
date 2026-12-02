// @vitest-environment jsdom

import type { Ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import { useLockScroll } from '../src/composables/useLockScroll'

const CLASS_NAME = 'er-overflow-hidden'

async function setTrigger(trigger: Ref<boolean>, value: boolean) {
  trigger.value = value
  await nextTick()
}

beforeEach(() => {
  vi.useFakeTimers()
  document.body.className = ''
  document.body.style.width = ''
})

afterEach(() => {
  vi.useRealTimers()
  document.body.className = ''
  document.body.style.width = ''
})

describe('useLockScroll()', () => {
  it('unlocks 200ms after the trigger turns false', async () => {
    const trigger = ref(false)
    const scope = effectScope()
    scope.run(() => useLockScroll(trigger))

    await setTrigger(trigger, true)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(true)

    await setTrigger(trigger, false)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(true)

    vi.advanceTimersByTime(200)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(false)
    scope.stop()
  })

  it('cancels the pending unlock when the trigger turns true again', async () => {
    const trigger = ref(false)
    const scope = effectScope()
    scope.run(() => useLockScroll(trigger))

    await setTrigger(trigger, true)
    await setTrigger(trigger, false)
    await setTrigger(trigger, true)

    vi.advanceTimersByTime(300)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(true)

    scope.stop()
  })

  it('replaces an earlier pending timer instead of stacking them', async () => {
    const trigger = ref(false)
    const scope = effectScope()
    scope.run(() => useLockScroll(trigger))

    await setTrigger(trigger, true)
    await setTrigger(trigger, false)
    await setTrigger(trigger, false)

    vi.advanceTimersByTime(199)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(true)

    vi.advanceTimersByTime(1)
    expect(document.body.classList.contains(CLASS_NAME)).toBe(false)

    scope.stop()
  })

  it('clears the pending timer and unlocks on scope dispose', async () => {
    const trigger = ref(false)
    const scope = effectScope()
    scope.run(() => useLockScroll(trigger))

    await setTrigger(trigger, true)
    await setTrigger(trigger, false)

    scope.stop()
    expect(document.body.classList.contains(CLASS_NAME)).toBe(false)
    expect(vi.getTimerCount()).toBe(0)
  })
})
