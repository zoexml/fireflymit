import type { Plugin, Rollup } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import AutoImport from 'unplugin-auto-import/vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

/**
 * 合并 dist/es 下所有 CSS 文件为 dist/index.css
 * 参照 Element Plus 的做法：全量样式输出到 dist/index.css
 * 消费者使用: import '@fireflymit/ui/style.css'
 */
const concatStylesPlugin = (): Plugin => {
  const distDir = path.resolve(import.meta.dirname, 'dist')

  return {
    name: 'concat-styles',
    generateBundle(options, bundle) {
      if (options.format !== 'es') return

      const priorityFiles = ['index.css', 'variables.css']
      const cssChunks: { name: string, source: string }[] = []

      for (const [fileName, chunk] of Object.entries(bundle) as [string, Rollup.OutputChunk | Rollup.OutputAsset][]) {
        if (fileName.endsWith('.css') && 'source' in chunk) {
          cssChunks.push({ name: fileName, source: chunk.source as string })
        }
      }

      cssChunks.sort((a, b) => {
        // 匹配文件名（支持路径前缀如 styles/index.css）
        const aBase = a.name.split('/').pop()!
        const bBase = b.name.split('/').pop()!
        const aPriority = priorityFiles.indexOf(aBase)
        const bPriority = priorityFiles.indexOf(bBase)
        if (aPriority !== -1 && bPriority !== -1) return aPriority - bPriority
        if (aPriority !== -1) return -1
        if (bPriority !== -1) return 1
        return a.name.localeCompare(b.name)
      })

      const combined = cssChunks.map(c => c.source).join('\n')

      // 写入 dist/index.css
      if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true })
      fs.writeFileSync(path.join(distDir, 'index.css'), combined)
    },
  }
}

/**
 * dist/lib 以 .js 输出 CJS，而包本身声明 "type": "module"，
 * 因此在 CJS 产物目录写入 package.json 将其标记为 CommonJS，
 * 保证 require 与 deep import 仍按 CJS 解析。
 */
const libCjsPackageJsonPlugin = (): Plugin => {
  return {
    name: 'lib-cjs-package-json',
    generateBundle(options) {
      if (options.format !== 'cjs') return
      this.emitFile({ type: 'asset', fileName: 'package.json', source: '{"type":"commonjs"}\n' })
    },
  }
}

export default defineConfig({
  resolve: {
    alias: {
      '~': path.resolve(import.meta.dirname, 'src'),
    },
  },
  plugins: [
    vue(),
    vueJsx(),
    concatStylesPlugin(),
    libCjsPackageJsonPlugin(),
    AutoImport({
      imports: [
        'vue',
        '@vueuse/core',
      ],
      dts: 'src/types/auto-imports.d.ts',
      vueTemplate: true,
    }),
    dts({
      // 入口源码目录
      entryRoot: './src',
      // 同时生成 ES 和 CJS 类型声明
      outDirs: ['dist/es', 'dist/lib'],
      tsconfigPath: './tsconfig.json',
      // 包含的文件类型
      include: ['src/**/*.{vue,ts,tsx}'],
      exclude: ['src/__tests__/*', 'src/**/*.{test,spec,stories,demo}.{vue,ts,tsx}'],
    }),
  ],

  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.resolve(import.meta.dirname, '../../node_modules')],
      },
    },
  },

  build: {
    target: 'esnext', // 目标版本: 编译目标为 ES Modules（支持现代浏览器）
    outDir: 'dist', // 输出目录
    emptyOutDir: true, // 清空输出目录
    minify: process.env.NODE_ENV === 'production' ? 'esbuild' : false, // 生产压缩，开发保留可读性
    // css分离
    cssCodeSplit: true,
    // 库配置
    lib: {
      // 入口文件
      entry: 'src/index.ts',
      name: 'ffm-ui',
      // CSS 输出文件名
      cssFileName: 'style',
    },
    rolldownOptions: {
      checks: {
        pluginTimings: false,
      },
      // 排除依赖的库
      external: [
        'vue',
        'element-plus',
        '@iconify/vue',
        '@vueuse/core',
        '@fireflymit/hooks',
        '@fireflymit/utils',
      ],
      // 入口地址
      input: ['src/index.ts', 'src/resolver.ts', 'src/style.ts'],
      // 输出配置
      output: [
        // {
        //   format: 'iife',
        //   entryFileNames: 'yh.min.js',
        //   dir: 'dist',
        //   name: 'FireflyUI',
        //   globals: {
        //     'vue': 'Vue',
        //     '@vueuse/core': 'VueUse',
        //   },
        //   inlineDynamicImports: false,
        // },
        {
          exports: 'named',
          format: 'es', // 按需加载 vite tree shaking
          entryFileNames: '[name].mjs', // 不用打包成.es.js,这里我们想把它打包成.js // xxx.esm-browser.js
          dir: 'dist/es',
          // 保留原始模块结构，而不是将所有模块合并成一个大文件
          preserveModules: true,
          // 将 src 目录设置为模块的根目录，这样输出的文件就会直接从 src 的子目录开始，去掉 src 这一层。dist/es/components/Badge/Badge.vue  // 不再有 src 前缀
          preserveModulesRoot: 'src',
        },
        {
          exports: 'named',
          format: 'cjs', // ssr lib commonjs
          entryFileNames: '[name].js',
          preserveModules: true,
          preserveModulesRoot: 'src',
          dir: 'dist/lib',
        },
      ],
    },
  },
})
