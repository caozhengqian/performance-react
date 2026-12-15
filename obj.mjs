const { log } = require("node:console");

function obj(val){
    this.prop = val;
}
const a = new obj(5);
const b = new obj(10);

console.log('a==b的结果'+(a == b)); // Output: false
console.log('v8中a==b的结果'+(%HaveSameMap(a, b))); // Output: false
b .prop2= 20;
console.log('修改后v8中a==b的结果'+(%HaveSameMap(a, b))); // Output: false