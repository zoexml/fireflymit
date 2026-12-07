---
"@fireflymit/ui": minor
---

DialogForm / DrawerForm 默认布局与底部操作统一：DialogForm 默认 748px 宽、702px 最大高度、顶部标签与双列 24px 间距；两者默认只保留「取消 / 确认」，并支持 `footer` 插槽自定义按钮。同时修复 `vite-plugin-dts` 的 `outDirs` 配置，确保 ES/CJS 类型声明正常输出。