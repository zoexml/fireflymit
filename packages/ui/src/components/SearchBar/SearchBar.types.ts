import type { FormItem, SanitizeOutputOptions } from '~/_utils/form-helpers'

export type { SanitizeOutputOptions } from '~/_utils/form-helpers'

export type SearchFormItem = FormItem

export interface SearchBarProps {
  /** 表单项配置数组 */
  items?: SearchFormItem[]
  /** 每列的宽度（基于 24 格布局） */
  span?: number
  /** 表单控件间隙 */
  gutter?: number
  /** 展开/收起 */
  isExpand?: boolean
  /** 默认是否展开（仅在 showExpand 为 true 且 isExpand 为 false 时生效） */
  defaultExpanded?: boolean
  /** 表单域标签的位置 */
  labelPosition?: 'left' | 'right' | 'top'
  /** 文字宽度 */
  labelWidth?: string | number
  /** 是否需要展示展开/收起按钮 */
  showExpand?: boolean
  /** 按钮靠左对齐限制（表单项小于等于该值时） */
  buttonLeftLimit?: number
  /** 是否显示重置按钮 */
  showReset?: boolean
  /** 是否显示搜索按钮 */
  showSearch?: boolean
  /** 是否禁用搜索按钮 */
  disabledSearch?: boolean
  /** 搜索时是否清洗空值 */
  sanitizeOutput?: Partial<SanitizeOutputOptions>
  /** 展开/收起按钮文本（展开） */
  expandText?: string
  /** 展开/收起按钮文本（收起） */
  collapseText?: string
  /** 重置按钮文本 */
  resetText?: string
  /** 搜索按钮文本 */
  searchText?: string
}

export interface SearchBarEmits {
  reset: []
  search: [Record<string, any>]
}
