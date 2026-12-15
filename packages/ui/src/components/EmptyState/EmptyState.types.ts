import type { ExtractPropTypes, PropType } from 'vue'

/** 预设状态类型 */
export type EmptyStateType = 'empty' | 'search' | 'error' | 'network' | 'permission'

/** 尺寸 */
export type EmptyStateSize = 'small' | 'default' | 'large'

export const emptyStateProps = {
  /** 补充说明，为空时使用 type 对应的预设文案 */
  description: {
    type: String,
    default: '',
  },
  /** Iconify 图标名，传入后替代预设图标 */
  icon: {
    type: String,
    default: '',
  },
  /** 图片地址，同 ElEmpty 的 image，传入后替代图标 */
  image: {
    type: String,
    default: '',
  },
  /** 尺寸，default 与 ElEmpty 一致 */
  size: {
    type: String as PropType<EmptyStateSize>,
    default: 'default',
  },
  /** 主文案，为空时使用 type 对应的预设文案 */
  title: {
    type: String,
    default: '',
  },
  /** 预设状态类型：empty 使用 ElEmpty 内置插画与 locale 文案，其余使用预设图标与文案 */
  type: {
    type: String as PropType<EmptyStateType>,
    default: 'empty',
  },
} as const

export type EmptyStateProps = ExtractPropTypes<typeof emptyStateProps>
