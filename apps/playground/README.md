# fireflymit playground

`@fireflymit/ui` 组件库的本地开发与调试应用（Vue 3 + TypeScript + Vite），通过自动导入和 `FireflyMitResolver` 直接消费 workspace 内组件源码。

## 启动

在仓库根目录执行：

```bash
pnpm dev:play
```

默认访问 <http://localhost:4444>（端口配置见 `vite.config.ts` 的 `server.port`）。

## 页面

- `/`：业务组件演示（当前 15 个组件，CardBanner 尚未添加）
- `/hooks`：Hooks 演示
- `/directives`：自定义指令演示

## 相关文件

- `vite.config.ts`：端口、workspace 别名、自动导入与 `FireflyMitResolver` 配置
- `src/views/index/components/`：组件演示视图
- `src/router/`：路由配置（由 `vue-router/vite` 自动生成）
