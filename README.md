## 测试步骤
1. main.tsx放开注释第（2、6、12、14）行，注释对应代码
2. 将network勾选3G、Disable cache
3. performace测试渲染的Layout和Paint
## 结果
1. 不使用Sus和Lazy
   1. Layout 14次
   2. Paint 7次
2. 使用Sus和Lazy
   1. Layout 17次
   2. Paint 9次