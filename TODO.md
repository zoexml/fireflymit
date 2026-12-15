# TODO

> 最近更新：2026-12-03

## 下一步优先级

- [ ] **P1** 发布 `@fireflymit/typescript-config` / `@fireflymit/commitlint-config`（或模板内联），修复脚手架生成项目无法安装依赖的问题
- [ ] **P1** 统一包治理：LICENSE、README、PR/issue 模板（现有 `pull_reuqest_template.md` 文件名拼写错误）、CODEOWNERS、SECURITY
- [ ] **P2** 测试深化：utils/hooks 边界输入、组件 props/事件、关键交互 E2E、视觉回归
- [ ] **P2** 文档补全：Resolver 接入、主题变量、FAQ、CardBanner 演示页、发布通道说明
- [ ] **P3** 新业务组件：PageContainer、ImagePreview、CopyButton（EmptyState 已完成）

## 已完成

- [x] CI 校验、Changesets 发布、文档部署的稳定流程
  - `.github/workflows/ci.yml`：build / lint / lint:style / check-types / test
  - Publish 工作流：OIDC trusted publishing + provenance，不创建 GitHub Releases、不打 git tag
  - Deploy Docs：GitHub Pages 自动部署
- [x] `@fireflymit/eslint-config` 公开发布（0.2.0），集中团队规则并启用未使用变量检查；smart-price 已接入
- [x] 样式工具链统一：Stylelint 根配置（忽略规则单一来源）、pre-commit 与 CI 接入；移除独立 Prettier
- [x] 测试基础设施：8 个包接入 vitest（76 个用例），CI 执行；`check-types` / `test` 自动先构建依赖
- [x] 文档站导航：Hooks / Utils 入口、组件文档置顶、相关链接精简
- [x] UI 组件文档导航与组件总览页（`/ui/` 16 个组件页）
- [x] 业务组件：EmptyState（基于 ElEmpty 封装；ProTable 空态默认接入）
- [x] 组件 Props / Events / Slots / 实例方法文档
- [x] Hooks、Directives、Utils 的 API 文档页
- [x] `@fireflymit/utils` 全部导出文档（`/tools/utils/`）
- [x] 根 README 项目结构图（已同步移除 admin）
- [x] CI 使用 `pnpm install --frozen-lockfile`
- [x] CI 执行 lint、typecheck、test
- [x] 发布增加 npm provenance / trusted publishing 配置
- [x] Resolver 测试（组件名、前缀、样式导入、未知组件）
- [x] 清理并忽略构建产物、缓存、临时文件（`.gitignore`、空目录、Storybook 残留）
- [x] VS Code 推荐插件与 workspace settings
- [x] 业务组件：ProTable、DialogForm、DrawerForm、Upload（组件 + 文档 + 演示 + 测试）
- [x] 组件生成脚手架 `scripts/generate-component.mjs`（SFC、类型、导出、文档、演示、测试）
- [x] CI 执行 `pnpm build`，并把 CI 设为 `main` 的必需检查（分支保护已开启）

## 待办

### 组件库文档

- [ ] 组件示例补全
  - [ ] 基础用法、复杂场景、禁用态、加载态、边界态示例
  - [ ] `@fireflymit/ui/resolver` 自动按需引入示例
  - [ ] 主题变量、样式覆盖、暗色模式使用示例
  - [ ] 安装、全量引入、手动按需引入、自动按需引入文档（安装与基础按需已覆盖，缺 Resolver 自动按需）
  - [ ] 常见问题：样式未生效、组件未自动导入、类型声明缺失、Element Plus peer 依赖

### 组件开发

- [ ] 新增业务组件
  - [ ] `PageContainer`：页面标题、面包屑、操作区、内容区布局
  - [ ] `ImagePreview`：图片预览、缩放、旋转、列表切换
  - [ ] `CopyButton`：文本复制、反馈提示、禁用态
- [ ] 已有组件能力补强
  - [ ] `Avatar`：图片加载失败兜底、尺寸预设、形状配置
  - [ ] `Badge`：自定义颜色、图标插槽、点状/数字/文本模式
  - [ ] `Banner` / `CardBanner`：背景图、操作区插槽、关闭事件、响应式布局
  - [ ] `ContextMenu`：键盘导航、禁用项、分组、右键定位边界修正
  - [ ] `CountTo`：前后缀、精度、小数动画、手动开始/暂停
  - [ ] `DragVerify`：远程校验、失败重置、无障碍提示、移动端交互
  - [ ] `ProForm`：表单联动、异步 options、动态校验、分组、提交态
  - [ ] `SearchBar`：字段配置、默认值回填、重置事件、移动端折叠
  - [ ] `SvgIcon`：本地图标集合、尺寸/颜色继承、加载失败提示
  - [ ] `TextScroll`：横向/纵向、暂停、速度配置、多条数据队列
- [ ] 组件工程规范
  - [ ] 每个组件统一 `index.ts`、`*.types.ts`、文档页、演示页、测试文件结构（结构与文档 16/16 已统一；演示 15/16，组件级测试待补）
  - [ ] 统一组件、事件、插槽和 CSS 变量命名
  - [ ] 组件废弃策略与 breaking change 记录方式

### 工具库

- [ ] `@fireflymit/utils` 能力扩展
  - [ ] 对象深拷贝、空值判断、格式化工具
  - [ ] 日期格式化、相对时间、时间范围计算
  - [ ] 浏览器能力检测、文件下载、Storage 封装
  - [ ] 核心函数的边界输入与异常输入测试（现有 smoke 测试之外）
  - [ ] Tree Shaking、类型导出与子路径导入策略文档
- [ ] `@fireflymit/hooks` 能力扩展
  - [ ] 业务 Hooks：`useRequest`、`usePagination`、`useTable`、`useForm`
  - [ ] 基础 Hooks：`useClipboard`、`useFullscreen`、`useResizeObserver`
  - [ ] Directives 边界行为测试
  - [ ] 明确 Hooks 与 Directives 是否继续由 `@fireflymit/ui` re-export
- [ ] `@fireflymit/uno-preset` 能力扩展
  - [ ] 主题 token、快捷规则、图标规则与使用文档
  - [ ] 与 UI 组件 CSS 变量的映射说明
  - [ ] Vite / Vue 项目接入示例

### 项目基础设施

- [ ] CI / 质量门禁
  - [ ] 覆盖率报告与最小覆盖率阈值
  - [ ] bundle size 检查
- [ ] 发布流程
  - [ ] alpha / beta / latest 发布通道说明
  - [ ] 发布前自动执行 lint、typecheck、test、build、文档构建
  - [ ] peerDependencies 兼容范围文档：Vue、Element Plus、@vueuse/core
- [ ] 开发体验
  - [ ] `pnpm dev:play` / `pnpm dev:docs` 本地调试说明
  - [ ] playground 补齐剩余组件可交互页面（当前 15/16，缺 CardBanner）
  - [ ] CONTRIBUTING.md 贡献指南
- [ ] 仓库治理
  - [ ] 统一包内 README、LICENSE、CHANGELOG、exports、files 字段（当前所有包缺 LICENSE）
  - [ ] Issue 模板、修正 PR 模板文件名、CODEOWNERS
  - [ ] 安全策略（SECURITY.md）与依赖更新策略文档
- [ ] 向 `unplugin-vue-components` 提交 PR，内置 `FireflyMitResolver`

### 测试

- [ ] 单元测试
  - [ ] 组件 props 默认值、事件、插槽渲染测试
  - [ ] utils 核心函数的正常/异常/边界输入测试
- [ ] 交互测试
  - [ ] Playwright 覆盖 ContextMenu、DragVerify、ProForm、SearchBar
  - [ ] 键盘操作、移动端触摸、弹层定位、滚动容器场景
- [ ] 视觉回归
  - [ ] 主题、暗色模式、响应式布局截图基线
- [ ] 兼容性测试
  - [ ] Vue 3、Element Plus、Vite、pnpm 最低支持版本
  - [ ] ESM / CJS / 类型声明 / CSS 产物消费端解析验证

### 版本路线图

- [ ] `0.1.x`：完善已有组件、Resolver、文档与基础测试（大部分已完成，待收尾）
- [ ] `0.2.x`：新增 PageContainer、ImagePreview 等高频业务组件（EmptyState 已完成）
- [ ] `0.3.x`：完善主题系统、暗色模式、UnoCSS preset 与视觉回归
- [ ] `1.0.0`：稳定 API、补齐文档、明确兼容性与迁移策略
