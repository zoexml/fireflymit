---
title: 部署
---

# 部署

## 文档站（GitHub Pages）

发布流程由 `.github/workflows/deploy.yml` 定义：

- **触发**：推送到 `main` 且改动命中 `apps/docs/**`；也可以手动 `workflow_dispatch`
- **权限**：`contents: read`、`pages: write`、`id-token: write`
- **并发**：并发组 `pages`，同一时间只跑一个部署

工作流步骤：

1. `actions/checkout`（`fetch-depth: 0`）
2. `pnpm/action-setup` + `actions/setup-node`（Node 24，pnpm 缓存）
3. `actions/configure-pages`
4. `pnpm install --frozen-lockfile`
5. `pnpm build:docs`
6. 上传 `apps/docs/.vitepress/dist`
7. `actions/deploy-pages`

站点配置在 `apps/docs/.vitepress/config.ts`：`base: '/fireflymit/'`。仓库为 `zoexml/fireflymit`，对应 GitHub Pages 地址为 `https://zoexml.github.io/fireflymit/`。

本地复现构建：

```bash
pnpm install --frozen-lockfile
pnpm build:docs
pnpm preview:docs
```
