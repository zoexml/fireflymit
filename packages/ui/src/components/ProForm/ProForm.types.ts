import type { ExtractPropTypes, PropType } from 'vue'
import type { FormItem, SanitizeOutputOptions } from '~/_utils/form-helpers'

export type { FormItem, SanitizeOutputOptions } from '~/_utils/form-helpers'

export const formProps = {
  /** 表单项配置数组 */
  items: { type: Array as () => FormItem[], default: () => [] },
  /** 每列的宽度（基于 24 格布局） */
  span: { type: Number, default: 6 },
  /** 表单控件间隙 */
  gutter: { type: Number, default: 12 },
  /** 表单域标签的位置 */
  labelPosition: { type: String as () => 'left' | 'right' | 'top', default: 'right' },
  /** 文字宽度 */
  labelWidth: { type: [String, Number] as unknown as PropType<string | number>, default: '70px' },
  /** 按钮靠左对齐限制（表单项小于等于该值时） */
  buttonLeftLimit: { type: Number, default: 2 },
  /** 是否显示重置按钮 */
  showReset: { type: Boolean, default: true },
  /** 是否显示提交按钮 */
  showSubmit: { type: Boolean, default: true },
  /** 是否禁用提交按钮 */
  disabledSubmit: { type: Boolean, default: false },
  /** 提交时是否清洗空值 */
  sanitizeOutput: { type: Object as () => Partial<SanitizeOutputOptions>, default: () => ({}) },
  /** 重置按钮文本 */
  resetText: { type: String, default: '重置' },
  /** 提交按钮文本 */
  submitText: { type: String, default: '提交' },
} as const

export type FormProps = ExtractPropTypes<typeof formProps>

export interface FormEmits {
  reset: []
  submit: [Record<string, any>]
}
