// @see: https://vitepress-sidebar.jooy2.com/
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { generateSidebar } from 'vitepress-sidebar'

// 相对 cwd 计算：vitepress 构建可能以仓库根或 apps/docs 为工作目录
const docsSrc = relative(process.cwd(), fileURLToPath(new URL('../../src', import.meta.url)))

// 顶部导航栏
export const nav = [
  {
    text: '物料库',
    items: [
      {
        text: '组件文档',
        link: '/ui/',
      },
      {
        text: '工具',
        items: [
          { text: '安装', link: '/tools/start/installation' },
          { text: 'Hooks', link: '/tools/hooks/hooks' },
          { text: '指令', link: '/tools/hooks/directives' },
          { text: '工具函数', link: '/tools/utils/' },
          { text: '插件', link: '/tools/plugins/' },
        ],
      },
      { text: '开发手册', link: '/standard/guide/name' },
    ],
  },
  { text: '项目管理', link: '/project/' },
  {
    text: '相关链接',
    items: [
      {
        text: 'Vue 3',
        items: [
          { text: 'Vue 3 文档', link: 'https://cn.vuejs.org/' },
          { text: 'Vue Router', link: 'https://router.vuejs.org/zh/' },
          { text: 'VueUse', link: 'https://vueuse.org/' },
        ],
      },
      {
        text: '工具链',
        items: [
          { text: 'Vite', link: 'https://vite.dev/' },
          { text: 'VitePress', link: 'https://vitepress.dev/' },
          { text: 'pnpm', link: 'https://pnpm.io/' },
          { text: 'Turborepo', link: 'https://turbo.build/repo' },
        ],
      },
      {
        text: 'UI & 样式',
        items: [
          { text: 'Element Plus', link: 'https://element-plus.org/zh-CN/' },
          { text: 'UnoCSS', link: 'https://unocss.dev/' },
        ],
      },
    ],
  },
]

// 侧边栏
export const sidebar = generateSidebar([
  {
    documentRootPath: docsSrc,
    scanStartPath: 'tools',
    resolvePath: '/tools/',
    useTitleFromFrontmatter: true,
    includeFolderIndexFile: true,
    manualSortFileNameByPriority: ['start', 'hooks', 'utils', 'plugins'],
    collapsed: false,
  },
  {
    documentRootPath: docsSrc,
    scanStartPath: 'ui',
    resolvePath: '/ui/',
    useTitleFromFrontmatter: true,
    includeRootIndexFile: true,
    collapsed: false,
    manualSortFileNameByPriority: [
      'index.md',
      'avatar.md',
      'badge.md',
      'banner.md',
      'card-banner.md',
      'context-menu.md',
      'count-to.md',
      'dialog-form.md',
      'drag-verify.md',
      'drawer-form.md',
      'empty-state.md',
      'pro-form.md',
      'pro-table.md',
      'search-bar.md',
      'svg-icon.md',
      'text-scroll.md',
      'upload.md',
    ],
  },
  {
    documentRootPath: docsSrc,
    scanStartPath: 'standard',
    resolvePath: '/standard/',
    useTitleFromFrontmatter: true,
    useFolderTitleFromIndexFile: true,
    includeFolderIndexFile: false,
    excludeByGlobPattern: [
      'html.md',
      'js-doc.md',
      'less.md',
      'miniapp.md',
      'git-workflow.md',
      'plan.md',
      'technology.md',
      'vue-doc.md',
      'vue3-pre.md',
    ],
    manualSortFileNameByPriority: ['guide', 'solution'],
    collapsed: false,
  },
  {
    documentRootPath: docsSrc,
    scanStartPath: 'project',
    resolvePath: '/project/',
    useTitleFromFrontmatter: true,
    includeRootIndexFile: true,
    collapsed: false,
    manualSortFileNameByPriority: ['index', 'deployment', 'release'],
  },
])
