export default {
  root: true,
  extends: [
    'stylelint-config-standard', // 标准配置
    'stylelint-config-recommended-vue', // Vue 推荐配置
    'stylelint-config-recess-order', // CSS 属性排序配置
    'stylelint-config-standard-scss', // SCSS 标准配置
  ],
  overrides: [
    {
      files: ['**/*.(scss|css|vue|html)'],
      customSyntax: 'postcss-scss',
    },
    {
      files: ['**/*.(vue|html)'],
      customSyntax: 'postcss-html',
    },
  ],
  rules: {
    // 基础规则
    'selector-class-pattern': null,
    'no-descending-specificity': null,
    'no-invalid-double-slash-comments': null,

    // SCSS 特定规则
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
    'function-no-unknown': null,
    'scss/function-no-unknown': [
      true,
      {
        ignoreFunctions: ['mix', 'lighten', 'darken', 'rgba', 'v-bind'],
      },
    ],
    // 允许 global、export、v-deep 等伪类
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'export', 'deep', 'v-deep'],
      },
    ],
    'scss/no-global-function-names': null,

    // 其他规则
    'property-no-unknown': [
      true,
      {
        ignoreProperties: ['//'],
        ignoreSelectors: [':export', ':import'],
      },
    ],
    'no-empty-source': null,
  },
  allowEmptyInput: true,
  ignoreFiles: [
    'node_modules/**/*',
    'dist*/**/*',
  ],
}
