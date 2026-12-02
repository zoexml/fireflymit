import fireflymit from '@fireflymit/eslint-config'

export default [
  ...await fireflymit(),
  // 历史团队文档：锚点由旧版 GitHub 生成，标题层级也不统一，暂不校验
  {
    files: [
      'apps/docs/src/standard/guide/html.md',
      'apps/docs/src/standard/guide/vue-doc.md',
    ],
    rules: {
      'markdown/heading-increment': 'off',
      'markdown/no-missing-link-fragments': 'off',
    },
  },
]
