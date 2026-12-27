const test=require('node:test'),assert=require('node:assert/strict');
globalThis.libphonenumber=require('../vendor/libphonenumber-min.js');
require('../vendor/country-zones.js');require('../src/core.js');require('../src/enrichment.js');
const E=globalThis.TradeEnrichment;
test('Kenyan number supplies country and a single timezone',()=>{const r=E.infer('+254 712 345 678');assert.equal(r.countryCode,'KE');assert.equal(r.timezone,'Africa/Nairobi');});
test('shared +1 prefix is resolved by numbering metadata',()=>{assert.equal(E.infer('+1 213 373 4253').countryCode,'US');assert.equal(E.infer('+1 416 555 0123').countryCode,'CA');});
test('multi-zone countries do not pretend to know customer local time',()=>{const r=E.infer('+1 213 373 4253');assert.equal(r.timezone,'');assert.ok(r.zones.length>1);});
test('incomplete and non-geographic numbers do not invent a country',()=>{for(const n of ['+12','Peggy','+1 555 468 7341','+800 1234 5678'])assert.equal(E.infer(n),null);});
test('offline country suggestions use selectable language codes',()=>{
 const T=require('../src/translation');
 for(const pair of 'CN:zh GB:en US:en ES:es AR:es MX:es BR:pt AE:ar SA:ar MY:ms NL:nl DE:de FR:fr JP:ja KR:ko RU:ru IT:it ID:id VN:vi TH:th TR:tr'.split(' ')){
   const [country,code]=pair.split(':');
   assert.equal(E.inferCustomerLanguage(country),code);
   assert.notEqual(T.label(code),code);
 }
 assert.equal(E.inferCustomerLanguage(' mx '),'es');
 assert.equal(E.infer('+1 213 373 4253').defaultLang,'en');
});
test('unknown and malformed countries have no default',()=>{
 for(const value of ['ZZ','constructor','',null,undefined,123,['CN']])assert.equal(E.inferCustomerLanguage(value),null);
 assert.equal(E.infer('+852 9123 4567').defaultLang,null);
});
