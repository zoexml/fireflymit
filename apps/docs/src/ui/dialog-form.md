---
title: DialogForm 弹窗表单
---

# DialogForm 弹窗表单

在 `ElDialog` 中内置 `ProForm`，统一处理打开 / 提交 / 重置 / 关闭重置，并提供异步提交 loading。默认宽度 748px、水平垂直居中；可通过 `width` 调整宽度，通过 `:align-center="false"` 关闭居中。

## 基础用法

`v-model` 控制显隐，`v-model:form` 绑定表单数据；`submit` 返回 Promise 时按钮自动进入 loading。

<Demo name="dialog-form/basic" title="弹窗内提交表单" description="需要在浏览器中点击按钮打开弹窗。" />

## 底部按钮

默认只有「取消 / 确认」两个按钮，文字和显隐都可以直接用 props 调整：

```vue
<DialogForm
  submit-text="保存"
  :show-reset="true"
  reset-text="重置"
/>
```

需要重置按钮时传 `:show-reset="true"`，文案用 `reset-text`。

需要增加按钮、换图标或完全自定义排版时，用 `footer` 插槽整体替换。插槽提供 `cancel`、`reset`、`submit`、`loading`、`form`：

```vue
<DialogForm v-model="visible" :items="items">
  <template #footer="{ cancel, submit, loading }">
    <ElButton @click="cancel">取消</ElButton>
    <ElButton @click="saveDraft">保存草稿</ElButton>
    <ElButton type="primary" :loading="loading" @click="submit">再次提交</ElButton>
  </template>
</DialogForm>
```

## Props

| 属性             | 类型                                | 默认值    | 说明                                      |
| ---------------- | ----------------------------------- | --------- | ----------------------------------------- |
| `title`          | `string`                            | `''`      | 弹窗标题                                  |
| `alignCenter`    | `boolean`                           | `true`    | 是否水平垂直居中                          |
| `width`          | `string \| number`                  | `'748px'` | 弹窗宽度                                  |
| `maxHeight`      | `string \| number`                  | `'702px'` | 弹窗最大高度，超出后内容区内部滚动        |
| `items`          | `FormItem[]`                        | `[]`      | 表单字段配置，字段结构同 ProForm          |
| `span`           | `number`                            | `12`      | 每列宽度（基于 24 栅格，默认一行两项）    |
| `gutter`         | `number`                            | `24`      | 栅格间距                                  |
| `labelPosition`  | `'left' \| 'right' \| 'top'`        | `'top'`   | 标签位置                                  |
| `labelWidth`     | `string \| number`                  | `'80px'`  | 标签宽度                                  |
| `formAttrs`      | `Record<string, any>`               | `{}`      | 透传给内部 ProForm 的属性                 |
| `submit`         | `(values) => Promise<void> \| void` | —         | 提交处理函数，返回 Promise 时自动 loading |
| `closeOnSuccess` | `boolean`                           | `true`    | 提交成功后是否关闭弹窗                    |
| `destroyOnClose` | `boolean`                           | `false`   | 关闭时是否销毁内容                        |
| `resetOnClosed`  | `boolean`                           | `true`    | 关闭后是否重置表单                        |
| `disabledSubmit` | `boolean`                           | `false`   | 是否禁用提交按钮                          |
| `sanitizeOutput` | `Partial<SanitizeOutputOptions>`    | `{}`      | 提交前的空值清洗规则                      |
| `showFooter`     | `boolean`                           | `true`    | 是否显示底部按钮区                        |
| `showCancel`     | `boolean`                           | `true`    | 是否显示取消按钮                          |
| `showReset`      | `boolean`                           | `false`   | 是否显示重置按钮（默认只有取消 / 确认）   |
| `showSubmit`     | `boolean`                           | `true`    | 是否显示提交按钮                          |
| `cancelText`     | `string`                            | `'取消'`  | 取消按钮文本                              |
| `resetText`      | `string`                            | `'重置'`  | 重置按钮文本                              |
| `submitText`     | `string`                            | `'确认'`  | 提交按钮文本                              |

### v-model

| 模型              | 类型                  | 默认值  | 说明              |
| ----------------- | --------------------- | ------- | ----------------- |
| `v-model`         | `boolean`             | `false` | 弹窗显隐          |
| `v-model:form`    | `Record<string, any>` | `{}`    | 表单数据          |
| `v-model:loading` | `boolean`             | `false` | 提交 loading 状态 |

## Events

| 事件            | 参数                            | 说明                               |
| --------------- | ------------------------------- | ---------------------------------- |
| `submit`        | `(values: Record<string, any>)` | 校验通过并点击提交时触发           |
| `success`       | `(values: Record<string, any>)` | `submit` 返回的 Promise 成功后触发 |
| `validateError` | `(error: unknown)`              | 表单校验抛错时触发                 |
| `cancel`        | —                               | 点击取消按钮时触发                 |
| `reset`         | —                               | 点击重置按钮时触发                 |
| `open`          | —                               | 弹窗打开时触发                     |
| `opened`        | —                               | 打开动画结束时触发                 |
| `close`         | —                               | 弹窗关闭时触发                     |
| `closed`        | —                               | 关闭动画结束时触发                 |

## Slots

| 插槽         | 作用域                                     | 说明                          |
| ------------ | ------------------------------------------ | ----------------------------- |
| `form`       | `{ form, formRef }`                        | 替换默认的 ProForm 区域       |
| `footer`     | `{ cancel, form, loading, reset, submit }` | 替换底部按钮区                |
| `[item.key]` | 同 ProForm                                 | 透传到内部 ProForm 的字段插槽 |

## 实例方法

| 方法          | 说明                   |
| ------------- | ---------------------- |
| `validate()`  | 校验表单，返回是否通过 |
| `reset()`     | 重置表单               |
| `submit()`    | 手动触发提交           |
| `getOutput()` | 获取清洗后的表单数据   |
| `ref`         | 内部 ProForm 实例      |

> 类型定义：`packages/ui/src/components/DialogForm/DialogForm.types.ts`（`dialogFormProps` / `DialogFormEmits`）。
