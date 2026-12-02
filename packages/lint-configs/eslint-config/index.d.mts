import type { Linter } from 'eslint'

/** 团队共享规则 */
export const teamRules: Record<string, any>

export function fireflymit(options?: Record<string, any>): Promise<Linter.Config[]>

export default fireflymit
