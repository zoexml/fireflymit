import type { FormItem } from '../_utils/form-helpers'
import { ElInput, ElInputNumber } from 'element-plus'
import { describe, expect, it } from 'vitest'
import {
  defaultSanitizeOptions,
  getFormItemComponent,
  getFormItemProps,
  sanitizeFormOutput,
} from '../_utils/form-helpers'

const field = (overrides: Partial<FormItem> = {}): FormItem => ({
  key: 'field',
  label: 'Field',
  ...overrides,
})

describe('form helpers', () => {
  it('maps known field types to their component', () => {
    expect(getFormItemComponent(field({ type: 'number' }))).toBe(ElInputNumber)
  })

  it('falls back to input for unknown field types', () => {
    expect(getFormItemComponent(field({ type: 'unknown' }))).toBe(ElInput)
  })

  it('uses render as the field component when provided', () => {
    const render = () => 'rendered'
    expect(getFormItemComponent(field({ render }))).toBe(render)
  })

  it('strips reserved root props from field props', () => {
    const props = getFormItemProps({
      key: 'name',
      label: 'Name',
      placeholder: 'Enter name',
      hidden: false,
      type: 'input',
    })

    expect(props).toEqual({ placeholder: 'Enter name' })
  })

  it('sanitizes empty values while preserving valid zero and false', () => {
    expect(
      sanitizeFormOutput(
        { a: '', b: [], c: {}, d: 0, e: false, f: '<p><br></p>' },
        defaultSanitizeOptions,
      ),
    ).toEqual({ d: 0, e: false })
  })
})
