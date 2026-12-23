# fireflymit

基于 pnpm Monorepo + Turborepo 构建的前端组件库与工具集。

## 技术栈

- Vue 3 + TypeScript
- [Element Plus](https://element-plus.org/) — UI 基础组件库
- [UnoCSS](https://unocss.dev/) — 原子化 CSS 引擎
- [Vitest](https://vitest.dev/) — 单元测试
- [Vite / Rolldown](https://vite.dev/) — 构建工具
- [antfu ESLint Config](https://github.com/antfu/eslint-config) — 代码规范与格式化（无分号风格）
- Stylelint — 样式检查
- [Changesets](https://github.com/changesets/changesets) — 版本管理与发包

## 快速开始

```bash
# 安装依赖（必须使用 pnpm）
pnpm install

# 启动开发
pnpm dev                    # 启动所有 dev server
pnpm dev:play               # 启动 playground 预览
pnpm dev:docs               # 启动 VitePress 文档站点

# 构建
pnpm build                  # 构建所有 package
pnpm build:ui               # 仅构建 UI 组件库
pnpm build:utils            # 仅构建工具库

# 检查 & 格式化（格式化统一由 ESLint 负责）
pnpm lint                   # ESLint 检查
pnpm lint:fix               # ESLint 自动修复

# 测试
pnpm test                   # 运行 Vitest
```

## 项目结构

```
fireflymit/
├── packages/
│   ├── ui/                        # Vue 3 UI 组件库 (@fireflymit/ui)
│   │   ├── src/
│   │   │   ├── components/        # 组件
│   │   │   ├── styles/            # 全局样式与变量
│   │   │   └── _utils/            # 内部工具函数 (bem, install)
│   │   └── ...
│   ├── utils/                     # 工具函数库 (@fireflymit/utils)
│   ├── hooks/                     # Vue 组合式函数 (@fireflymit/hooks)
│   ├── uno-preset/                # UnoCSS 预设 (@fireflymit/uno-preset)
│   ├── lint-configs/               # 统一 lint 配置
│   │   ├── eslint-config/
│   │   ├── typescript-config/
│   │   └── commitlint-config/
│   ├── scaffold/                     # 工程脚手架 CLI (@fireflymit/scaffold)
├── apps/
│   ├── playground/                # 开发测试环境 (Vue 3 应用)
│   └── docs/                      # VitePress 文档站点
├── scripts/                       # 维护与生成脚本
├── turbo.json                     # Turborepo 流水线配置
├── pnpm-workspace.yaml            # Workspace 配置
└── tsconfig.json                  # 根 TypeScript 配置
```

## Packages

### @fireflymit/ui

[![npm version](https://img.shields.io/npm/v/@fireflymit/ui)](https://www.npmjs.com/package/@fireflymit/ui)
[![npm downloads](https://img.shields.io/npm/dm/@fireflymit/ui)](https://www.npmjs.com/package/@fireflymit/ui)

基于 Element Plus 封装的 Vue 3 业务组件库。

#### 安装

```bash
pnpm add @fireflymit/ui
pnpm add element-plus @vueuse/core
```

> `@fireflymit/ui` 的 peerDependencies 需要 Vue 3、Element Plus 与 `@vueuse/core`。

#### 全局注册

```ts
import FireflyUI from '@fireflymit/ui'
import 'element-plus/dist/index.css'
import '@fireflymit/ui/style.css'

app.use(FireflyUI)
```

### @fireflymit/utils

[![npm version](https://img.shields.io/npm/v/@fireflymit/utils)](https://www.npmjs.com/package/@fireflymit/utils)
[![npm downloads](https://img.shields.io/npm/dm/@fireflymit/utils)](https://www.npmjs.com/package/@fireflymit/utils)

轻量级工具函数库，支持 Tree Shaking。已 re-export 到 `@fireflymit/ui`，安装 UI 包即可直接使用。

```ts
// 或直接从 UI 包导入
import { copyToClipboard, randomString } from '@fireflymit/ui'
import { camelToKebab, chunk, unique } from '@fireflymit/utils'
```

### @fireflymit/hooks

[![npm version](https://img.shields.io/npm/v/@fireflymit/hooks)](https://www.npmjs.com/package/@fireflymit/hooks)
[![npm downloads](https://img.shields.io/npm/dm/@fireflymit/hooks)](https://www.npmjs.com/package/@fireflymit/hooks)

Vue 3 组合式函数库。已 re-export 到 `@fireflymit/ui`，安装 UI 包即可直接使用。

```ts
import { useLockScroll } from '@fireflymit/hooks'
// 或直接从 UI 包导入
import { useLockScroll, vCopy } from '@fireflymit/ui'
```

### @fireflymit/typescript-config

项目共享 TypeScript 基础配置 (`base.json`, `vite.json`, `vue.json` 等)。

### @fireflymit/eslint-config

项目统一的代码规范配置，基于 [antfu/eslint-config](https://github.com/antfu/eslint-config)。代码格式化由 ESLint 负责，不使用独立 Prettier 配置；样式规则配置在根 `stylelint.config.mjs`，不单独发包。

### @fireflymit/scaffold

一键给新项目或已有项目套上团队工程规范的 CLI 工具。支持三种预设（vue-monorepo / node-lib / basic），可单独应用或组合各种 config（ESLint、TypeScript、Stylelint 等）。

```bash
# 初始化新项目
firefly init my-app --preset vue-monorepo

# 往已有项目增量添加 config
firefly apply . --config eslint,typescript,git-hooks --yes
```

详见 [packages/scaffold/README.md](packages/scaffold/README.md)

## 常用操作

### 新增依赖

```bash
# 安装到根目录（工作区）
pnpm i <package> -w
pnpm i <package> -Dw          # 开发依赖

# 安装到指定 package
pnpm add <package> --filter @fireflymit/ui
pnpm add <package> -D --filter @fireflymit/utils
```

### 包间依赖

```bash
# 为指定 workspace 包安装其他包（例如给 playground 添加 @fireflymit/ui）
pnpm add @fireflymit/ui@workspace:* --filter playground

# 在 package.json 中引用 workspace 包
"dependencies": { "@fireflymit/ui": "workspace:*" }
```

### 运行单个 package 的脚本

```bash
pnpm dev --filter playground
pnpm build --filter @fireflymit/utils
```

### 依赖更新

```bash
pnpm deps:check               # 检查过期依赖
pnpm deps:update              # 将所有包依赖升级到最新版本（含跨 major）
```

## 版本发布

项目使用 Changesets 管理版本和 changelog，合并到 `main` 后由 GitHub Actions 发布到 npm（trusted publishing + provenance）：

```bash
pnpm changeset:add            # 创建变更描述
```

完整流程（含新包首发、trusted publisher 配置、provenance 要求与常见错误）见文档站：<https://zoexml.github.io/fireflymit/project/release>。

## 项目打包格式说明

| 格式 | 说明                                                     |
| ---- | -------------------------------------------------------- |
| ESM  | `import / export` 现代模块标准，推荐格式；所有库包均输出 |
| CJS  | CommonJS，Node.js 兼容格式；当前仅 `@fireflymit/ui` 输出 |

## 有用链接

- [Turborepo 官方文档](https://turborepo.com/docs)
- [pnpm workspace 指南](https://pnpm.io/zh/workspaces)
- [组件库 template 参考](https://github.com/huangmingfu/vue3-turbo-component-lib-template)
- [pnpm-monorepo + Turborepo 业务组件库按需引入](https://juejin.cn/post/7572480736362119174)
