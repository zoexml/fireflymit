import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { nav, sidebar } from './utils/index'

const uiSrc = fileURLToPath(new URL('../../../packages/ui/src', import.meta.url))
const hooksSrc = fileURLToPath(new URL('../../../packages/hooks/src', import.meta.url))
const utilsSrc = fileURLToPath(new URL('../../../packages/utils/src', import.meta.url))

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/fireflymit/',
  title: 'fireflymit',
  description: '物料库',
  srcDir: 'src',
  ignoreDeadLinks: true,
  /**
   * Vue 3.5.47 的 compiler-sfc 在解析导入类型时要求显式提供 fs。
   * VitePress 内置的 @vitejs/plugin-vue@5 不会自动注入，这里补上。
   */
  vue: {
    script: {
      fs: {
        fileExists: fs.existsSync,
        readFile: file => fs.readFileSync(file, 'utf-8'),
      },
    },
  },
  /**
   * 组件文档需要比默认 688px 更宽的画布：
   * Element Plus 栅格按视口断点计算，内容列过窄会把 4 列压成 154px。
   * 这里只对 /ui/ 下的页面隐藏右侧 TOC，并在 theme/style.css 中放宽内容列。
   */
  transformPageData(pageData) {
    if (pageData.relativePath.startsWith('ui/')) {
      pageData.frontmatter.aside = false
      pageData.frontmatter.pageClass = [
        pageData.frontmatter.pageClass,
        'ui-doc',
      ].filter(Boolean).join(' ')
    }
  },
  head: [
    [
      'link',
      {
        rel: 'icon',
        href: '/fireflymit/bitbug_favicon.ico',
      },
    ],
  ],
  themeConfig: {
    logo: '/logo.svg',
    // 开启搜索
    search: { provider: 'local' },
    // https://vitepress.dev/reference/default-theme-config
    nav,
    sidebar,
    socialLinks: [
      { icon: 'github', link: 'https://github.com/zoexml/fireflymit' },
    ],
  },
  vite: {
    resolve: {
      // 演示页直接消费 packages/ui 源码，必须保证整个文档站只有一份 Vue 运行时
      dedupe: ['vue', 'element-plus'],
      alias: [
        // ui 包样式入口在 dist 中，源码场景指向 scss 源文件
        { find: /^@fireflymit\/ui\/style\.css$/, replacement: `${uiSrc}/styles/index.scss` },
        // 指向源码而非 dist，文档站无需先构建 ui 包
        { find: /^@fireflymit\/ui$/, replacement: `${uiSrc}/index.ts` },
        { find: /^@fireflymit\/hooks$/, replacement: `${hooksSrc}/index.ts` },
        { find: /^@fireflymit\/utils$/, replacement: `${utilsSrc}/index.ts` },
        // ui 源码内部使用 "~/_utils" 形式引用自身模块
        { find: '~', replacement: uiSrc },
      ],
    },
  },
})
