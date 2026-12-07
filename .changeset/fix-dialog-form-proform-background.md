---
"@fireflymit/ui": patch
---

修复 DialogForm / DrawerForm 内 ProForm 灰底覆盖透明底的问题：ProForm 的 scoped 样式与表单容器覆盖规则权重相同且打包后排在后面，改为提高覆盖规则权重。