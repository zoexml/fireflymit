import { withInstall } from '~/_utils'
import _EmptyState from './EmptyState.vue'

export const EmptyState = withInstall(_EmptyState)
export default EmptyState

export * from './EmptyState.types'

// 添加类型, 可以在模板中被解析
declare module 'vue' {
  export interface GlobalComponents {
    EmptyState: typeof EmptyState
  }
}
