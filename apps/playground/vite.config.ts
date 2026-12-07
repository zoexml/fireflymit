import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Unocss from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import MetaLayouts from 'vite-plugin-vue-meta-layouts'
import { VueRouterAutoImports } from 'vue-router/unplugin'
import VueRouter from 'vue-router/vite'
import { FireflyMitResolver } from '../../packages/ui/src/resolver.ts'

const root = import.meta.dirname
const resolveRoot = (path: string) => resolve(root, path)

const workspacePackages = ['hooks', 'utils', 'ui'] as const
const workspaceAliases = workspacePackages.map(packageName => ({
  find: new RegExp(`^@fireflymit/${packageName}$`),
  replacement: resolveRoot(`../../packages/${packageName}/src/index.ts`),
}))

const fireflyMitResolver = FireflyMitResolver({ prefix: 'F', importStyle: false })

export default defineConfig({
  plugins: [
    Unocss(),
    vue(),
    vueJsx(),
    VueRouter({
      routesFolder: 'src/views',
      dts: './src/types/typed-router.d.ts',
      exclude: ['**/components/**/*.vue'],
      extensions: ['.vue'],
      // 显式声明，避免 vue-router 下一主版本默认值变更触发告警
      caseSensitive: false,
    }),
    MetaLayouts(),
    AutoImport({
      imports: ['vue', VueRouterAutoImports],
      resolvers: [
        ElementPlusResolver(),
        fireflyMitResolver,
      ],
      dts: './src/types/auto-import.d.ts',
      dirs: ['./src/composables/**'],
    }),
    Components({
      resolvers: [
        ElementPlusResolver(),
        fireflyMitResolver,
      ],
      dts: './src/types/components.d.ts',
      dirs: ['./src/components/**'],
      include: [/\.vue$/, /\.vue\?vue/, /\.tsx$/],
    }),
  ],
  resolve: {
    alias: [
      { find: '@', replacement: resolveRoot('./src') },
      { find: '~', replacement: resolveRoot('../../packages/ui/src') },
      { find: /^@fireflymit\/ui\/resolver$/, replacement: resolveRoot('../../packages/ui/src/resolver.ts') },
      // resolver 生成的是发布版子路径，playground 将其指向源码，避免加载旧构建声明
      {
        find: /^@fireflymit\/ui\/es\/components\/(.+)$/,
        replacement: `${resolveRoot('../../packages/ui/src/components')}/$1`,
      },
      ...workspaceAliases,
    ],
  },
  server: {
    port: 4444,
  },
  optimizeDeps: {
    include: ['vue', 'element-plus'],
  },
})
