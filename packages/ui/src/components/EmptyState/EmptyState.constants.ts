import type { EmptyStateType } from './EmptyState.types'

/**
 * 各预设状态的默认文案与图标。
 * `empty` 不设默认值：文案交给 ElEmpty 的 locale（el.table.emptyText），插画用 ElEmpty 内置图。
 */
export const EMPTY_STATE_PRESETS: Record<EmptyStateType, { title: string, description: string, icon: string }> = {
  empty: {
    title: '',
    description: '',
    icon: '',
  },
  search: {
    title: '未找到匹配结果',
    description: '请尝试调整筛选条件或关键词',
    icon: 'ri:search-line',
  },
  error: {
    title: '加载失败',
    description: '数据获取异常，请稍后重试',
    icon: 'ri:error-warning-line',
  },
  network: {
    title: '网络连接异常',
    description: '请检查网络后重试',
    icon: 'ri:wifi-off-line',
  },
  permission: {
    title: '暂无访问权限',
    description: '请联系管理员开通相应权限',
    icon: 'ri:lock-line',
  },
}
