const test=require('node:test'),assert=require('node:assert/strict'),P=require('../src/connection-policy.js');
const saved={provider:'minimax',plan:'china',baseUrl:'https://api.minimax.cn/v1'};
test('saved key only stays with its provider, plan and endpoint',()=>{
  assert.equal(P.resolveKey({...saved,model:'another-model'},saved,'','old-key'),'old-key');
  for(const change of [{provider:'openai'},{plan:'coding'},{baseUrl:'https://other.test/v1'},{baseUrl:'https://api.minimax.cn/other'}])assert.throws(()=>P.resolveKey({...saved,...change},saved,'','old-key'),/已变化/);
  assert.equal(P.resolveKey({...saved,plan:'coding'},saved,'new-key','old-key'),'new-key');
});
test('API URLs reject embedded credentials, query strings, and insecure remote hosts',()=>{
  for(const url of ['https://user:pass@test.com','https://test.com?key=secret','http://test.com','https://test.com/#secret'])assert.throws(()=>P.validateUrl(url));
  assert.equal(P.validateUrl('https://test.com/v1/'),'https://test.com/v1');assert.equal(P.validateUrl('http://localhost:1234/v1'),'http://localhost:1234/v1');
});
