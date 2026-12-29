## V8调试
0. 执行
   1. 对象在内存中是相等的`node --allow-natives-syntax obj.mjs `
   2. 快慢对象`node --allow-natives-syntax slowObjTest.mjs `
1. 安装 jsvu调试
   1. jsvu
      1. `npm install jsvu -g`
      2. `export PATH="${HOME}/.jsvu/bin:${PATH}"`
      3. `source ~/.bashrc`
      4. 运行命令：jsvu，只选择V8和V8-debug
      5. 存入全局生效`echo 'export PATH="${HOME}/.jsvu/bin:${PATH}"' >> ~/.bashrc`
2. 基本命令
   1. 跟踪代码执行细节`--trace-opt-verbose`
   2. 跟踪GC执行细节`--trace-gc`
   3. 允许使用V8本身的语法`--allow-natives-syntax`
   4. 打印AST树状结构`--print-ast`
   5. 查看作用域`--print-scopes`
   6. 查看解释器生成的字节码`--print-bytecode`
   7. 查看哪些代码被优化过`--trace-opt`
   8. 查看哪些代码被反优化过`--trace-deopt`
3. 命令优先用node，如果不行就v8，再不行就v8-debug 
   1. node能执行`node --allow-natives-syntax demo.js`
   2. node不能执行`node --trace-opt-verbose demo.js`就用`v8 --trace-opt-verbose demo.js`
   3. v8不能执行`node --print-ast demo.js`就用`v8-debug --print-ast demo.js`
4. 运行`node --allow-natives-syntax obj.mjs `
5. 例子“快慢对象”
   1. v8 --allow-natives-syntax slowObjTest.mjs
   2. node --allow-natives-syntax slowObjTest.mjs
   3. 对象避免大量修改，可用map代替
6. 
