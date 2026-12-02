import antfu from '@antfu/eslint-config'

/**
 * 团队共享规则。
 *
 * 所有项目统一从这里取规则，**不要在各自项目里重复追加自定义规则**。
 * 风格类规则（无分号、单引号、缩进等）由 antfu 底座提供，
 * 这里只维护团队额外的约定与对底座规则的覆盖。
 */
export const teamRules = {
  // ==================== 代码风格 ====================
  // 大括号换行风格：1tbs，允许单行
  'style/brace-style': ['error', '1tbs', { allowSingleLine: true }],
  // 多行语句必须加大括号
  'curly': ['error', 'multi-line'],
  // 单行多语句：关闭（交由 brace-style 约束）
  'style/max-statements-per-line': 'off',

  // ==================== 团队放宽的规则 ====================
  // 允许使用 console
  'no-console': 'off',
  // 允许使用 process（Node 项目常见）
  'node/prefer-global/process': 'off',
  // Vue 模板属性使用 camelCase 或 kebab-case 均可
  'vue/attribute-hyphenation': 'off',
  // 不强制显式函数返回类型
  'ts/explicit-function-return-type': 'off',
  // 未使用变量由 TS/编辑器提示，不在 lint 中强制
  'unused-imports/no-unused-vars': 'off',
  // 该规则强制写入 pnpm 行为设置（shellEmulator / trustPolicy 等），会改变包管理器行为，暂不启用
  'pnpm/yaml-enforce-settings': 'off',
}

/** antfu 底座配置：语法支持、格式化器、忽略目录 */
const baseOptions = {
  typescript: true,
  lessOpinionated: true,
  unocss: true,
  vue: true,
  formatters: {
    css: true,
    html: true,
    markdown: 'prettier',
  },
  ignores: [
    '**/node_modules',
    'pnpm-lock.yaml',
    'dist*',
  ],
}

/**
 * 创建项目 ESLint 配置。
 *
 * 用法：
 * ```js
 * // eslint.config.js
 * import fireflymit from '@fireflymit/eslint-config'
 * export default fireflymit()
 * ```
 *
 * 单个项目如需追加或覆盖规则，通过 `rules` 传入，团队默认规则仍然生效：
 * ```js
 * export default fireflymit({ rules: { 'no-debugger': 'error' } })
 * ```
 *
 * @param {Record<string, any>} [options] antfu 配置项与 `rules` 覆盖
 * @returns {ReturnType<typeof antfu>} ESLint flat config 数组
 */
export function fireflymit(options = {}) {
  // type / projectName 是脚手架写入生成配置的元信息，不透传给 antfu
  const { rules: customRules = {}, type: _type, projectName: _projectName, ...rest } = options

  return antfu({
    ...baseOptions,
    ...rest,
    rules: { ...teamRules, ...customRules },
  })
}

export default fireflymit
