import { describe, expect, it } from 'vitest'
import { EmptyState } from '../components/EmptyState'
import { EMPTY_STATE_PRESETS } from '../components/EmptyState/EmptyState.constants'
import { emptyStateProps } from '../components/EmptyState/EmptyState.types'

describe('emptyState', () => {
  it('registers the component name for global installation', () => {
    expect(EmptyState.name).toBe('EmptyState')
  })

  it('exposes default props', () => {
    expect(emptyStateProps.type.default).toBe('empty')
    expect(emptyStateProps.title.default).toBe('')
    expect(emptyStateProps.description.default).toBe('')
    expect(emptyStateProps.icon.default).toBe('')
    expect(emptyStateProps.image.default).toBe('')
    expect(emptyStateProps.size.default).toBe('default')
  })

  it('leaves the empty preset to ElEmpty built-in image and locale text', () => {
    expect(EMPTY_STATE_PRESETS.empty).toEqual({ title: '', description: '', icon: '' })
  })

  it('provides copy and an icon for every non-empty preset type', () => {
    const types = ['search', 'error', 'network', 'permission'] as const

    types.forEach((type) => {
      const preset = EMPTY_STATE_PRESETS[type]

      expect(preset.title).not.toBe('')
      expect(preset.description).not.toBe('')
      expect(preset.icon).toMatch(/^ri:/)
    })
  })
})
