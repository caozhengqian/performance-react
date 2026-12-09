## 打包优化
1. 安装`npm install -D vite-plugin-pwa`
2. 在 `vite.config.ts` 中配置 `VitePWA`，用 service worker 离线缓存打包出的 `react-dom.js`（`CacheFirst` 运行时缓存），并在 `src/main.tsx` 中注册 `/sw.js`