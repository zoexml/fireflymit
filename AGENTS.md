# AGENTS.md

本文件为 Codex（Codex.ai/code）提供在此仓库中工作时的指引。

## 构建与开发命令

```bash
# 安装依赖（需要 pnpm）
pnpm install

# 开发
pnpm dev                    # 通过 Turbo 启动所有 dev server
pnpm dev:play               # 仅启动 playground 开发服务
pnpm dev:docs               # 启动 VitePress 文档站

# 构建
pnpm build                  # 通过 Turbo 构建所有包
pnpm build:ui               # 仅构建 UI 组件库
pnpm build:utils            # 仅构建 utils

# Lint 与格式化（格式化统一由 ESLint 负责）
pnpm lint                   # ESLint 检查（含格式化）
pnpm lint:fix               # ESLint 自动修复
pnpm lint:style             # Stylelint 检查（css / scss / vue）
pnpm lint:style:fix         # Stylelint 自动修复

# 测试（vitest：ui / scaffold / utils / hooks / uno-preset / eslint-config / commitlint-config / typescript-config）
pnpm test                   # 通过 Turbo 运行 vitest

# 针对单个包执行命令
pnpm <cmd> --filter <package>  # 为指定包执行命令
pnpm build --filter @fireflymit/ui
```

## 架构说明

**Monorepo 结构**（pnpm workspaces + Turborepo）

```
fireflymit/
├── apps/
│   ├── playground/             # 用于测试组件的 Vue 3 应用
│   └── docs/                   # VitePress 文档站
├── packages/
│   ├── ui/                     # @fireflymit/ui — Vue 3 组件库（基于 Element Plus，vite build）
│   ├── hooks/                  # @fireflymit/hooks — composables 与指令（unbuild）
│   ├── utils/                  # @fireflymit/utils — 工具函数库（unbuild）
│   ├── uno-preset/             # @fireflymit/uno-preset — UnoCSS 预设（unbuild）
│   ├── scaffold/               # @fireflymit/scaffold — 工程化脚手架 `firefly` CLI
│   └── lint-configs/           # 3 个独立配置包（eslint-config 发布，其余 private）
│       ├── eslint-config/      # @fireflymit/eslint-config（antfu 风格，可对外发布）
│       ├── typescript-config/  # @fireflymit/typescript-config（packages/ui 等通过 extends 引用）
│       └── commitlint-config/  # @fireflymit/commitlint-config
├── scripts/                    # 维护与生成脚本（rename-package、reset-trial、generate-component）
└── turbo.json                  # Turborepo 流水线配置
```

**技术栈**

- Vue 3 + TypeScript
- Element Plus（UI 基础）
- UnoCSS（原子化 CSS，由 `@fireflymit/uno-preset` 提供主题令牌）
- Vitest（测试，测试位于 `ui` / `hooks` / `utils` / `uno-preset` / `scaffold` 以及 `lint-configs/*`）
- Vite（应用与 ui 构建）+ unbuild（库包构建）
- Turborepo（任务编排）
- VitePress（文档站）
- ESLint（antfu 配置，同时负责格式化）+ Stylelint + Commitlint

**包导出**

- `@fireflymit/ui` - 主 UI 组件库（16 个组件：ProForm、ProTable、SearchBar、DialogForm、DrawerForm、Upload、DragVerify、Avatar、Badge、Banner、EmptyState 等）
- `@fireflymit/hooks` - Vue composables（`useChildren`、`useCompRef`、`useLockScroll`）与指令（`vClickOutside`、`vCopy`、`vDebounce`、`vThrottle`、`vLazyLoad`、`vLongpress`、`vRipple`、`vEmoji`、`vInput`）
- `@fireflymit/utils` - 工具函数（`array`、`date`、`dev`、`dom`、`string`、`tools`、`validate`）
- `@fireflymit/uno-preset` - 与 Element Plus 对齐设计令牌的 UnoCSS 预设
- `@fireflymit/scaffold` - `firefly` CLI（`init` / `apply`），内置 `basic` / `node-lib` / `vue-monorepo` 三套模板
- `@fireflymit/*-config` - 共享的 ESLint / TypeScript / Commitlint 配置（Stylelint 与 Prettier 均不单独发包，配置在本仓库根文件）

**包依赖关系**

```
ui ──> hooks, utils          （element-plus / vue / @vueuse/core 为 peerDependencies）
scaffold                     独立 CLI
*-config                     独立，通过 extends/require 消费
apps/docs ──> ui
apps/playground ──> ui, hooks
```

**路径别名**（来自根 tsconfig.json）

- `@ffm/*` → `packages/*`
- `@ffm/ui/*` → `packages/ui/src/*`
- `@fireflymit/ui`、`@fireflymit/hooks`、`@fireflymit/utils`、`@fireflymit/uno-preset`（及 `/*`）→ 对应包的 `src/`，便于在 monorepo 内直接引用源码

**关键约定**

- 库包使用 `unbuild` 输出 ESM（`emitCJS: false`）；`@fireflymit/ui` 使用 `vite build` 同时输出 ESM 与 CJS
- 组件使用带 TypeScript 的 `.vue` SFC 格式
- 团队 ESLint 规则统一维护在 `packages/lint-configs/eslint-config` 的 `teamRules`，新项目只需 `export default fireflymit()`，不要在项目内重复追加规则
- 测试统一使用 vitest，放在包根 `__tests__/`（`packages/ui` 为 `src/__tests__/`）
- Lint-staged 在 pre-commit 钩子上运行 ESLint（`eslint --fix`）与 Stylelint（`stylelint --fix`）
- 提交信息遵循 conventional commits（由 commitlint 校验）
