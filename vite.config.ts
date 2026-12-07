import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { visualizer } from 'rollup-plugin-visualizer'
import { compression } from 'vite-plugin-compression2'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    visualizer({ open: true }),
    // 构建产物自动预压缩（保留原文件，同时生成 .gz / .br 副本）
    compression({
      algorithms: ['gzip', 'brotliCompress'],
      threshold: 1024,
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // JS 文件统一输出到 js 目录
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/[name]-[hash].js',
        // 静态资源按类型分目录输出
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? ''
          if (/\.css$/i.test(name)) {
            return 'css/[name]-[hash][extname]'
          }
          if (/\.(png|jpe?g|gif|svg|webp|ico|bmp|tiff|avif)$/i.test(name)) {
            return 'img/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
        // 将 node_modules 依赖与业务代码分离，并把体积最大的 react-dom 单独拆出来
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom')) {
              return 'react-dom'
            }
            return 'react'
          }
        },
      },
    },
  },
})
