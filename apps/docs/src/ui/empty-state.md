---
title: EmptyState 空状态
---

# EmptyState 空状态

基于 Element Plus 的 [ElEmpty](https://element-plus.org/zh-CN/component/empty) 封装：补充预设状态（搜索无结果、加载失败、网络异常、无权限）、尺寸与主副文案结构。

`type="empty"` 且未传 `image`、`icon` 或 `#image` 插槽时，插画和「暂无数据」文案都直接来自 `ElEmpty`，跟随 Element Plus 的 locale。

## 预设状态

`type` 支持 `empty`、`search`、`error`、`network`、`permission` 五种取值。

<Demo name="empty-state/basic" title="五种预设状态" />

## 尺寸

`size` 通过 `--el-empty-image-width`、`--el-empty-padding` 等 Element Plus 变量控制，`default` 与 `ElEmpty` 一致。

<Demo name="empty-state/size" title="small / default / large" />

## 自定义图标、图片与操作区

- `icon`：Iconify 图标名，替代预设图标
- `image`：图片地址，与 `ElEmpty` 的 `image` 一致
- `#image` 插槽：自定义插画，优先级高于 `image` 与 `icon`
- 默认插槽：操作区，渲染在 `ElEmpty` 的 `.el-empty__bottom`

<Demo name="empty-state/custom" title="icon / image / 操作区" />

## Props

| 属性          | 类型                                                          | 默认值      | 说明                               |
| ------------- | ------------------------------------------------------------- | ----------- | ---------------------------------- |
| `type`        | `'empty' \| 'search' \| 'error' \| 'network' \| 'permission'` | `'empty'`   | 预设状态类型，决定默认图标与文案   |
| `title`       | `string`                                                      | `''`        | 主文案，为空时使用预设文案         |
| `description` | `string`                                                      | `''`        | 补充说明，为空时使用预设文案       |
| `icon`        | `string`                                                      | `''`        | Iconify 图标名，传入后替代预设图标 |
| `image`       | `string`                                                      | `''`        | 图片地址，同 `ElEmpty` 的 `image`  |
| `size`        | `'small' \| 'default' \| 'large'`                             | `'default'` | 尺寸                               |

## Slots

| 插槽          | 作用域 | 说明                                       |
| ------------- | ------ | ------------------------------------------ |
| `image`       | —      | 自定义插画区，优先级高于 `image` 与 `icon` |
| `description` | —      | 自定义文案区，替代默认的主副文案结构       |
| `default`     | —      | 操作区，渲染在 `.el-empty__bottom`         |

其余属性、插槽与 CSS 变量透传给 `ElEmpty`。

## 在 ProTable 中使用

`ProTable` 的空态默认使用 `EmptyState`（`size="small"`），也可通过 `empty` 插槽完全自定义。

> 类型定义：`packages/ui/src/components/EmptyState/EmptyState.types.ts`（`emptyStateProps`）
