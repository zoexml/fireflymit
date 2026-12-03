/**
 * 组件生成器：创建组件骨架、类型、文档、演示与测试，并同步导出。
 *
 * 用法：
 *   pnpm generate:component Button
 *   node scripts/generate-component.mjs Button
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const COMPONENTS_DIR = join(ROOT, 'packages/ui/src/components')
const TESTS_DIR = join(ROOT, 'packages/ui/src/__tests__')
const DOCS_DIR = join(ROOT, 'apps/docs/src/ui')
const DEMOS_DIR = join(ROOT, 'apps/docs/src/demos')
const SIDEBAR_FILE = join(ROOT, 'apps/docs/.vitepress/utils/index.ts')

const name = process.argv[2]

if (!name || !/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  console.error('用法: pnpm generate:component <PascalCaseName>')
  process.exit(1)
}

const kebab = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const camel = name[0].toLowerCase() + name.slice(1)
const componentDir = join(COMPONENTS_DIR, name)

if (existsSync(componentDir)) {
  console.error(`组件已存在: ${componentDir}`)
  process.exit(1)
}

function write(path, content) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}

function fail(message) {
  console.error(message)
  process.exit(1)
}

// 在字符串数组中插入条目，按字母排序，pinned 项保持在前；保留原有的单行/多行格式
function insertIntoArray(source, pattern, entry, pinned = []) {
  const match = source.match(pattern)
  if (!match) fail('未找到目标数组')

  const items = (match[2].match(/'[^']*'/g) ?? []).map(item => item.slice(1, -1))
  if (items.includes(entry)) fail(`数组已包含 ${entry}`)

  const head = items.filter(item => pinned.includes(item))
  const rest = items.filter(item => !pinned.includes(item))
  rest.push(entry)
  rest.sort((a, b) => a.localeCompare(b))

  const all = [...head, ...rest]
  const indent = match[2].match(/\n(\s*)'/)?.[1] ?? '  '
  const body = match[2].includes('\n')
    ? `\n${all.map(item => `${indent}'${item}',`).join('\n')}\n`
    : all.map(item => `'${item}'`).join(', ')

  return source.replace(match[0], `${match[1]}${body}${match[3]}`)
}

// 1. 组件、类型与入口
write(join(componentDir, `${name}.vue`), `<script setup lang="ts">
import { createNamespace } from '~/_utils'
import { ${camel}Props } from './${name}.types'

defineOptions({ name: '${name}' })

const props = defineProps(${camel}Props)

const [className] = createNamespace('${kebab}')
</script>

<template>
  <div :class="className">
    {{ props.text }}
  </div>
</template>
`)

write(join(componentDir, `${name}.types.ts`), `import type { ExtractPropTypes } from 'vue'

export const ${camel}Props = {
  /** 展示文本 */
  text: {
    type: String,
    default: '',
  },
} as const

export type ${name}Props = ExtractPropTypes<typeof ${camel}Props>
`)

write(join(componentDir, 'index.ts'), `import { withInstall } from '~/_utils'
import _${name} from './${name}.vue'

export const ${name} = withInstall(_${name})
export default ${name}

export * from './${name}.types'

// 添加类型, 可以在模板中被解析
declare module 'vue' {
  export interface GlobalComponents {
    ${name}: typeof ${name}
  }
}
`)

// 2. 同步 components/index.ts（按名称排序插入）
const componentsIndex = join(COMPONENTS_DIR, 'index.ts')
const indexSource = readFileSync(componentsIndex, 'utf-8')
const exportPattern = /^(?:export \* from '\.\/\w+'\n)+/m
const exportBlock = indexSource.match(exportPattern)?.[0]
if (!exportBlock) fail('components/index.ts 未找到导出块')

const exportLines = exportBlock.trimEnd().split('\n')
const newLine = `export * from './${name}'`
const at = exportLines.findIndex(line => line.slice('export * from \'./'.length, -1) > name)
exportLines.splice(at === -1 ? exportLines.length : at, 0, newLine)
write(componentsIndex, indexSource.replace(exportBlock, `${exportLines.join('\n')}\n`))

// 3. 同步 names.ts（resolver 使用的组件名清单）
const namesFile = join(COMPONENTS_DIR, 'names.ts')
const namesSource = readFileSync(namesFile, 'utf-8')
write(namesFile, insertIntoArray(namesSource, /(componentNames = \[)([\s\S]*?)(\])/, name))

// 4. 文档页与演示
write(join(DOCS_DIR, `${kebab}.md`), `---
title: ${name}
---

# ${name}

## 基础用法

<Demo name="${kebab}/basic" title="基础示例" />

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| \`text\` | \`string\` | \`''\` | 展示文本 |
`)

write(join(DEMOS_DIR, kebab, 'basic.vue'), `<script setup lang="ts">
import { ${name} } from '@fireflymit/ui'
</script>

<template>
  <${name} text="Hello ${name}" />
</template>
`)

// 5. 文档侧边栏加入组件页（index.md 固定在最前）
const sidebarSource = readFileSync(SIDEBAR_FILE, 'utf-8')
write(
  SIDEBAR_FILE,
  insertIntoArray(
    sidebarSource,
    /(scanStartPath: 'ui'[\s\S]*?manualSortFileNameByPriority: \[)([\s\S]*?)(\])/,
    `${kebab}.md`,
    ['index.md'],
  ),
)

// 6. 最小测试
write(join(TESTS_DIR, `${kebab}.test.ts`), `import { describe, expect, it } from 'vitest'
import { ${name} } from '../components/${name}'
import { ${camel}Props } from '../components/${name}/${name}.types'

describe('${name}', () => {
  it('registers the component name for global installation', () => {
    expect(${name}.name).toBe('${name}')
  })

  it('exposes default props', () => {
    expect(${camel}Props.text.default).toBe('')
  })
})
`)

console.log(`已生成组件 ${name}:`)
console.log(`  packages/ui/src/components/${name}/`)
console.log(`  packages/ui/src/__tests__/${kebab}.test.ts`)
console.log(`  apps/docs/src/ui/${kebab}.md`)
console.log(`  apps/docs/src/demos/${kebab}/basic.vue`)
console.log('已同步 components/index.ts、names.ts 与文档侧边栏。')
