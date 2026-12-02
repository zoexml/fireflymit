---
'@fireflymit/utils': patch
---

`PasswordStrength` 由 `enum` 改为 `as const` 常量对象 + 同名联合类型，值不变，兼容 `erasableSyntaxOnly`。