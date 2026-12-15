## 压力测试
0. 验证
   1. `node demo.js`
   2. 打开页面`http://localhost:23333/`端口和`http://localhost:4000/`端口
   3. `npm run wrk`
1. wrk
   1. sudo apt update
   2. sudo apt install -y wrk
2. PV和UV
   1. PV每打开一次页面就算一次，页面被访问的总次数
   2. UV按“人”去重计数，有多少不同的访客来过
   3. QPS=pv/time(秒)；100万人10小时访问的QPS=100万/10*60*60秒 =27.7
   4. 服务器测试的QPS要大于业务设置的QPS
3. wrk使用
   1. -t 需要模拟的线程数
   2. -c 需要模拟的连接数
   3. --timeout 超时的时间
   4. -d 测试的持续时间
   5. 例子：`wrk -t12 -c400 -d30s http://127.0.0.1:4000/`
   6. package.json增加`"wrk":"wrk -t4 -c10000 -d30s http://127.0.0.1:4000/"`
4. wrk测试结果：
   1. AVG 平均值-每次测试的平均值（QPS：AVG的Req/Sec）
   2. Stdev标准偏差-结果的离散程度，越高说明越不稳定
   3. Max最大值-最大的一次结果
   4. +/-Stdev 正负一个标准差占比-结果的离散程度，越大越不稳定
   5.   Thread Stats   Avg      Stdev     Max   +/- Stdev
          Latency   281.43ms   68.44ms 659.14ms   88.17%
           Req/Sec   2.57k(QPS)     1.69k    6.41k    59.04%
  285923 requests in 30.07s, 38.72MB read
  Socket errors: connect 0, read 622, write 0, timeout 91