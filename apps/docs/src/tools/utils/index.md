---
title: 工具函数
---

# 工具函数

`@fireflymit/utils` 是轻量工具函数库，支持 Tree Shaking。已通过 `@fireflymit/ui` 再导出，安装 UI 包即可直接使用。

```bash
pnpm add @fireflymit/utils
```

```ts
// 或从 UI 包导入
import { unique, validateEmail } from '@fireflymit/ui'
import { unique, validateEmail } from '@fireflymit/utils'
```

## 数组

| 函数     | 签名                                   | 说明            |
| -------- | -------------------------------------- | --------------- |
| `unique` | `<T>(arr: T[]) => T[]`                 | 基于 `Set` 去重 |
| `chunk`  | `<T>(arr: T[], size: number) => T[][]` | 按 `size` 分块  |

```ts
unique([1, 1, 2]) // [1, 2]
chunk([1, 2, 3], 2) // [[1, 2], [3]]
```

## 字符串

| 函数           | 签名                           | 说明                                         |
| -------------- | ------------------------------ | -------------------------------------------- |
| `capitalize`   | `(str: string) => string`      | 首字母大写                                   |
| `camelToKebab` | `(str: string) => string`      | 驼峰命名转短横线命名                         |
| `trimSpaces`   | `(value: string) => string`    | 去除首尾空格                                 |
| `randomString` | `(length: number) => string`   | 生成指定长度的随机字符串                     |
| `randomColor`  | `() => string`                 | 生成 `#` 开头的六位十六进制颜色值            |
| `hideMobile`   | `(mobile: string) => string`   | 手机号脱敏，如 `123****8901`                 |
| `removeTag`    | `(fragment: string) => string` | 用 `DOMParser` 去除 HTML 标签（需 DOM 环境） |

```ts
capitalize('vue') // 'Vue'
camelToKebab('userName') // 'user-name'
hideMobile('13812345678') // '138****5678'
removeTag('<p>hello</p>') // 'hello'
```

## 日期

| 函数              | 签名                                                   | 说明                                           |
| ----------------- | ------------------------------------------------------ | ---------------------------------------------- |
| `getMonthAndWeek` | `(dateStr: string) => { month: number; week: number }` | 返回月份（1–12）与当月第几周（周一为一周起点） |

```ts
getMonthAndWeek('2026-12-02') // { month: 12, week: 1 }
```

## DOM

| 函数              | 签名                                                     | 说明                                                                                 |
| ----------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `copyToClipboard` | `(text: string) => Promise<void>`                        | 写入剪贴板（`navigator.clipboard.writeText`）                                        |
| `hideElement`     | `(element: HTMLElement, removeFromFlow = false) => void` | 隐藏元素；`removeFromFlow` 为 `true` 时设 `display: none`，否则 `visibility: hidden` |
| `textIsOverflow`  | `(dom: HTMLElement) => boolean`                          | 判断元素文本是否溢出容器                                                             |

## URL 与查询参数

| 函数         | 签名                                      | 说明                                                             |
| ------------ | ----------------------------------------- | ---------------------------------------------------------------- |
| `parseQuery` | `(url: string) => Record<string, string>` | 解析查询参数，支持完整 URL 或纯查询串，值会 `decodeURIComponent` |

```ts
parseQuery('https://example.com/?a=1&b=2') // { a: '1', b: '2' }
parseQuery('a=1&b=2') // { a: '1', b: '2' }
```

## 类型判断

| 函数       | 签名                                  | 说明     |
| ---------- | ------------------------------------- | -------- |
| `isString` | `(value: unknown) => value is string` | 类型守卫 |

## 校验

| 函数                     | 签名                                  | 规则                                                |
| ------------------------ | ------------------------------------- | --------------------------------------------------- |
| `validatePhone`          | `(value: string) => boolean`          | 中国大陆手机号                                      |
| `validateTelPhone`       | `(value: string) => boolean`          | 固定电话（区号-号码）                               |
| `validateAccount`        | `(value: string) => boolean`          | 字母开头，5–20 位，允许字母、数字、下划线           |
| `validatePassword`       | `(value: string) => boolean`          | 6–20 位，必须包含字母和数字                         |
| `validateStrongPassword` | `(value: string) => boolean`          | 8–20 位，必须包含大小写字母、数字和特殊字符         |
| `getPasswordStrength`    | `(value: string) => PasswordStrength` | 少于 6 位或仅一种字符为弱；两种为中；三种及以上为强 |
| `validateEmail`          | `(value: string) => boolean`          | RFC 5322 简化版，最长 254 字符                      |
| `validateURL`            | `(value: string) => boolean`          | `URL.canParse` 可解析即合法                         |
| `validateIPv4Address`    | `(value: string) => boolean`          | IPv4 点分十进制                                     |
| `validateChineseIDCard`  | `(value: string) => boolean`          | 18 位身份证号（含校验位）                           |
| `validateBankCard`       | `(value: string) => boolean`          | 13–19 位数字并通过 Luhn 校验                        |

`PasswordStrength` 为常量对象：

```ts
PasswordStrength.WEAK // '弱'
PasswordStrength.MEDIUM // '中'
PasswordStrength.STRONG // '强'
```

```ts
validateEmail('a@b.com') // true
validatePassword('abc123') // true
getPasswordStrength('Abc123!') // PasswordStrength.STRONG
```

## 开发调试

| 函数      | 签名                           | 说明                                             |
| --------- | ------------------------------ | ------------------------------------------------ |
| `devWarn` | `(...args: unknown[]) => void` | 仅在 `import.meta.env.DEV` 下输出 `console.warn` |

## 版本

| 导出      | 说明               |
| --------- | ------------------ |
| `version` | 当前包版本号字符串 |
