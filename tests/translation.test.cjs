const test=require('node:test'),assert=require('node:assert/strict'),T=require('../src/translation');
test('local translation prepares both directions, detects language and caches exact text',async()=>{
 const created=[],translated=[];const client=T.createClient({Translator:{create:async p=>{created.push([p.sourceLanguage,p.targetLanguage]);return {translate:async text=>{translated.push(text);return '你好';}};}},LanguageDetector:{create:async()=>({detect:async()=>[{detectedLanguage:'en',confidence:.99}]})}});
 await client.prepare('auto');assert.deepEqual(created,[['en','zh'],['zh','en']]);assert.equal((await client.translate('Hello','auto','zh')).text,'你好');await client.translate('Hello','en','zh');assert.equal(translated.length,1);assert.equal((await client.translate('您好','zh','zh')).text,'您好');
});
test('unsupported local translation fails explicitly without remote fallback',async()=>{
 const client=T.createClient({});assert.equal(client.supported(),false);await assert.rejects(client.translate('Hi','en','zh'),/不会改用 AI/);
});
test('ambiguous language asks for a manual choice instead of guessing',async()=>{
 const client=T.createClient({LanguageDetector:{create:async()=>({detect:async()=>[{detectedLanguage:'en',confidence:.1}]})}});await assert.rejects(client.detect('ok'),/手动选择/);
});
test('failed language pack downloads may be retried',async()=>{
 let attempts=0;const client=T.createClient({Translator:{create:async()=>{if(++attempts===1)throw Object.assign(new Error('gesture'),{name:'NotAllowedError'});return {translate:async()=> '你好'};}}});await assert.rejects(client.translate('Hello','en','zh'),/准备翻译/);assert.equal((await client.translate('Hello','en','zh')).text,'你好');assert.equal(attempts,2);
});
test('session choices override live global defaults in both directions until reset',async()=>{
 const c=T.createClient({Translator:{create:async()=>({translate:async()=> 'translated'})}});
 const opts={sessionId:'a',globalLanguage:'fr'};
 c.setSessionLanguage('a','es-MX');
 assert.equal((await c.translate('Hola','auto','zh',null,opts)).sourceLanguage,'es');
 assert.equal((await c.translate('你好','zh','customer',null,opts)).targetLanguage,'es');
 assert.equal((await c.translate('Salut','customer','zh',null,{...opts,sessionId:'b'})).sourceLanguage,'fr');
 assert.equal(c.resolveSessionLanguage('b','de'),'de');
 assert.throws(()=>c.setSessionLanguage('a','invalid'),RangeError);
 assert.equal(await c.detectSessionLanguage('a','Hola'),'es');
 c.setSessionLanguage('a','auto');
 assert.equal(c.resolveSessionLanguage('a','fr'),'fr');
 assert.equal(c.resolveSessionLanguage('a'),'auto');
});
test('a manual lock wins even when detection is already in flight',async()=>{
 let finish;
 const pending=new Promise(resolve=>{finish=resolve;});
 const c=T.createClient({LanguageDetector:{create:async()=>({detect:()=>pending})}});
 const result=c.detectSessionLanguage('a','Hello');
 c.setSessionLanguage('a','ja');
 finish([{detectedLanguage:'en',confidence:.99}]);
 assert.equal(await result,'ja');
 assert.equal(await c.detectSessionLanguage('b','Hello'),'en');
 assert.equal(c.resolveSessionLanguage('a'),'ja');
});
