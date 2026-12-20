const assert = require('node:assert/strict');
const split = require('./split');
assert.deepEqual(split(1000,3),[334,333,333]);
assert.throws(()=>split(20,0));
for(let n=1;n<=100;n++){
  const shares=split(3279,n);
  assert.equal(shares.reduce((a,b)=>a+b),3279);
  assert.ok(Math.max(...shares)-Math.min(...shares)<=1);
}
