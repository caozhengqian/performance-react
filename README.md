## css的下载，会白屏
0. 演示
   1. 注释`APP.tsx`中的`bootstrap.css`
   2. (必要步骤)执行`npm run build`,`npm run preview`
   3. 浏览器`Network`调成`3G`
   4. 打开页面`http://localhost:4173/`
   5. 查看`Performance`的`LCP`
   6. 放开bootstrap.css，打包出1M的css，再查看结果