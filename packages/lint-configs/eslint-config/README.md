# `@fireflymit/eslint-config`

团队共享 ESLint 配置，基于 [@antfu/eslint-config](https://github.com/antfu/eslint-config)，内置团队自定义规则。

## 安装

```bash
pnpm add -D @fireflymit/eslint-config eslint
```

## 使用

```js
// eslint.config.js
import fireflymit from '@fireflymit/eslint-config'

export default fireflymit()
```

项目需要追加或覆盖规则时，通过 `rules` 传入，团队默认规则仍然生效：

```js
export default fireflymit({
  rules: {
    'no-debugger': 'error',
  },
})
```

## 内置内容

- **语法支持**：TypeScript、Vue、UnoCSS
- **格式化**：`@stylistic` 风格（无分号、单引号、2 空格），CSS / HTML / Markdown 由 `eslint-plugin-format` 格式化
- **忽略**：`node_modules`、`pnpm-lock.yaml`、`dist*`
- **团队规则**（`teamRules` 导出）：大括号风格、`curly`、放宽 `no-console` / `process` / `vue/attribute-hyphenation` 等

新增团队规则请只修改 `index.mjs` 中的 `teamRules`，不要在各自项目里重复追加。
