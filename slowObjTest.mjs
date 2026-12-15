// 运行方式：node --allow-natives-syntax slowObjTest.js
// --allow-natives-syntax 用于启用 %HasFastProperties，验证对象是快对象还是慢对象。
//
// 背景：V8 中对象属性有两种存储方式——
//   快属性(Fast Properties)：属性存于对象内联槽 / 属性数组中，靠隐藏类(Map)快速定位；
//   慢属性(Slow Properties)：对象转为字典模式(Dictionary)，属性存在哈希表里，查找更慢。
//   删除非末尾属性、属性数量过多等都会触发对象转为字典模式。

'use strict';

const N = 5e6;

// ============ 1. 创建两个复杂对象：一个快对象、一个慢对象 ============

// 快对象：用静态对象字面量正常构造，隐藏类稳定，属性以快属性方式存储。
// 注意：不要用 obj['key'+i] 这样的动态 key 循环追加属性，那会触发 V8 转字典模式。
function createFastObject() {
  return {
    user: { id: 1, name: 'alice', roles: ['admin', 'editor'] },
    config: { theme: 'dark', lang: 'zh-CN', cache: true, retries: 3 },
    list: Array.from({ length: N }, (_, i) => ({ id: i, value: i * 2 })),
    stats: { views: 100, likes: 20 },
    nested: { level1: { level2: { level3: { value: 42 } } } },
  };
}

// 慢对象：内容相同，但通过“删除非末尾属性”迫使 V8 把该对象转为字典模式。
function createSlowObject() {
  const obj = createFastObject();
  delete obj.user; // user 不是最后一个属性 → 触发字典模式(慢属性)
  obj.user = { id: 1, name: 'alice', roles: ['admin', 'editor'] }; // 恢复内容，对象仍停留在字典模式
  return obj;
}

const fastObj = createFastObject();
const slowObj = createSlowObject();

console.log('快对象 %HasFastProperties =', %HasFastProperties(fastObj));
console.log('慢对象 %HasFastProperties =', %HasFastProperties(slowObj));

// ============ 2. 查询方法：查询两个对象并记录时间 ============

function query(obj) {
  let sum = 0;
  const t1 = performance.now();
  for (let i = 0; i < N; i++) {
    sum +=
      obj.user.name.length +
      obj.config.theme.length +
      obj.list[0].value +
      obj.stats.views +
      obj.nested.level1.level2.level3.value;
  }
  return performance.now() - t1;
}

// ============ 3. 修改方法：修改两个对象并记录时间 ============

function modify(obj) {
  const t1 = performance.now();
  for (let i = 0; i < N; i++) {
    obj.user.name = 'alice' + i;
    obj.config.theme = 'light';
    obj.list[0].value = i;
    obj.stats.views = i;
    obj.nested.level1.level2.level3.value = i;
  }
  return performance.now() - t1;
}

// 预热，减少 JIT 编译带来的误差
query(fastObj);
query(slowObj);
modify(fastObj);
modify(slowObj);

// 正式计时
const fastRead = query(fastObj);
const slowRead = query(slowObj);
const fastWrite = modify(fastObj);
const slowWrite = modify(slowObj);

console.log('读取 - 快对象:', fastRead.toFixed(3), 'ms');
console.log('读取 - 慢对象:', slowRead.toFixed(3), 'ms');
console.log('修改 - 快对象:', fastWrite.toFixed(3), 'ms');
console.log('修改 - 慢对象:', slowWrite.toFixed(3), 'ms');
