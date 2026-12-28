## 测试步骤
1. main.tsx放开注释第（2、6、12、14）行，注释对应代码
2. 将network勾选3G、Disable cache
3. performace测试渲染的Layout和Paint
## 结果(每个项目不一样，需要各测试一次看性能)
1. 不使用Sus和Lazy
   1. Layout 14次  16Layout(preview) 
   2. Paint 7次  5Paint(preview) 
2. 使用Sus和Lazy
   1. Layout 17次 11Layout(preview) 
   2. Paint 9次 3Paint(preview)