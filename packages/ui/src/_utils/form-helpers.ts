import type { Component, VNode, VNodeChild } from 'vue'
import {
  ElCascader,
  ElCheckbox,
  ElCheckboxGroup,
  ElDatePicker,
  ElInput,
  ElInputNumber,
  ElRadioGroup,
  ElRate,
  ElSelect,
  ElSlider,
  ElSwitch,
  ElTimePicker,
  ElTimeSelect,
  ElTreeSelect,
} from 'element-plus'
import { toRaw } from 'vue'

export const formComponentMap: Record<string, Component> = {
  input: ElInput,
  number: ElInputNumber,
  select: ElSelect,
  switch: ElSwitch,
  checkbox: ElCheckbox,
  checkboxgroup: ElCheckboxGroup,
  radiogroup: ElRadioGroup,
  date: ElDatePicker,
  daterange: ElDatePicker,
  datetime: ElDatePicker,
  datetimerange: ElDatePicker,
  rate: ElRate,
  slider: ElSlider,
  cascader: ElCascader,
  timepicker: ElTimePicker,
  timeselect: ElTimeSelect,
  treeselect: ElTreeSelect,
}

export type ComponentMapKey = keyof typeof formComponentMap

export interface FormItem {
  /** 表单项的唯一标识，支持嵌套路径如 'a.b' */
  key: string
  /** 表单项的标签文本或自定义渲染函数 */
  label: string | (() => VNode) | Component
  /** 表单项标签的宽度，会覆盖 Form 的 labelWidth */
  labelWidth?: string | number
  /** 表单项类型，支持预定义的组件类型 */
  type?: ComponentMapKey | string
  /** 自定义渲染函数或组件，用于渲染自定义组件（优先级高于 type） */
  render?: (() => VNode) | Component
  /** 是否隐藏该表单项 */
  hidden?: boolean
  /** 表单项占据的列宽，基于24格栅格系统 */
  span?: number
  /** 选项数据，用于 select、checkbox-group、radio-group 等 */
  options?: Record<string, any>
  /** 传递给表单项组件的属性 */
  props?: Record<string, any>
  /** 表单项的插槽配置 */
  slots?: Record<string, (() => any) | undefined>
  /** 表单项的占位符文本 */
  placeholder?: string
}

const ROOT_PROPS = ['label', 'labelWidth', 'key', 'type', 'hidden', 'span', 'slots', 'render']

export const getFormItemProps = (item: FormItem): Record<string, any> => {
  if (item.props) return item.props
  const itemProps = { ...item } as Record<string, any>
  ROOT_PROPS.forEach(key => delete itemProps[key])
  return itemProps
}

export const getFormItemSlots = (item: FormItem): Record<string, () => VNodeChild> => {
  if (!item.slots) return {}
  const validSlots: Record<string, () => VNodeChild> = {}
  Object.entries(item.slots).forEach(([key, slotFn]) => {
    if (slotFn) validSlots[key] = slotFn
  })
  return validSlots
}

export const getFormItemComponent = (item: FormItem): Component => {
  if (item.render) return item.render as Component
  return formComponentMap[item.type as ComponentMapKey] || formComponentMap.input || ElInput
}

export interface SanitizeOutputOptions {
  removeEmptyString?: boolean
  removeEmptyArray?: boolean
  removeEmptyObject?: boolean
  removeEmptyRichText?: boolean
  keepZero?: boolean
  keepFalse?: boolean
}

const isRichTextEmpty = (value: string) => {
  if (/<(?:img|video|audio|iframe|embed|object)\b/i.test(value)) return false
  return value
    .replace(/&nbsp;/gi, '')
    .replace(/<br\s*\/?>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim() === ''
}

export const sanitizeFormOutput = (value: unknown, options: SanitizeOutputOptions): unknown => {
  if (Array.isArray(value)) {
    const sanitized = value.map(item => sanitizeFormOutput(item, options)).filter(item => item !== undefined)
    return sanitized.length === 0 && options.removeEmptyArray ? undefined : sanitized
  }

  if (value && typeof value === 'object') {
    const raw = toRaw(value) as Record<string, unknown>
    const sanitized = Object.entries(raw).reduce<Record<string, unknown>>((acc, [key, item]) => {
      const clean = sanitizeFormOutput(item, options)
      if (clean !== undefined) acc[key] = clean
      return acc
    }, {})
    return Object.keys(sanitized).length === 0 && options.removeEmptyObject ? undefined : sanitized
  }

  if (typeof value === 'string') {
    if (options.removeEmptyString && value.trim() === '') return undefined
    if (options.removeEmptyRichText && isRichTextEmpty(value)) return undefined
    return value
  }

  if (value === 0) return options.keepZero ? value : undefined
  if (value === false) return options.keepFalse ? value : undefined

  return value ?? undefined
}

const DEEP_CLONE_MAX_DEPTH = 20

export const deepCloneModelValue = (value: unknown, depth = 0): unknown => {
  if (depth > DEEP_CLONE_MAX_DEPTH) return value

  if (Array.isArray(value)) return value.map(item => deepCloneModelValue(item, depth + 1))

  if (value && typeof value === 'object') {
    const raw = toRaw(value) as Record<string, unknown>
    return Object.keys(raw).reduce<Record<string, unknown>>((acc, key) => {
      acc[key] = deepCloneModelValue(raw[key], depth + 1)
      return acc
    }, {})
  }

  return value
}

export const defaultSanitizeOptions: SanitizeOutputOptions = {
  removeEmptyString: true,
  removeEmptyArray: true,
  removeEmptyObject: true,
  removeEmptyRichText: true,
  keepZero: true,
  keepFalse: true,
}
