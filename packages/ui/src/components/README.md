# Components

业务组件统一出口在 [`index.ts`](./index.ts)，安装器在 [`installer.ts`](./installer.ts)，
`unplugin-vue-components` 解析器依赖的组件名清单见 [`names.ts`](./names.ts)。

## 新增组件

新增业务组件时：

1. 在 [`names.ts`](./names.ts) 追加对应组件名；
2. 在 [`index.ts`](./index.ts) 中显式 `export * from './<ComponentName>'`；
3. 在 `apps/docs/src/ui/` 补充对应文档页，并添加最小测试用例。
