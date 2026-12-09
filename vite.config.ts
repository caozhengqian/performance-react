import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { visualizer } from 'rollup-plugin-visualizer'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    visualizer({ open: true }),
    VitePWA({
      // 手动在 src/main.tsx 中注册 service worker，避免插件自动注入注册脚本
      injectRegister: false,
      // 本步骤只关注离线缓存 react-dom，暂不生成 web manifest
      manifest: false,
      workbox: {
        // 运行时缓存：将体积最大的 react-dom 独立缓存，命中后直接从缓存读取
        runtimeCaching: [
          {
            urlPattern: /\/js\/react-dom-[^/]+\.js$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'react-dom',
              expiration: {
                maxEntries: 1,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
        ],
      },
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
