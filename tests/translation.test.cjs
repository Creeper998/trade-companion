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
 assert.equal(c.resolveSessionLanguage('b',' de '),'de');
 assert.equal(c.resolveSessionLanguage('b','es_MX'),'es');
 for(const bad of ['   ','invalid','customer','auto-foo',null])assert.equal(c.resolveSessionLanguage('b',bad),'auto');
 for(const badId of ['','  ',null,123])assert.throws(()=>c.setSessionLanguage(badId,'en'),TypeError);
 for(const badLang of ['invalid','zhongwen','zh123','auto-foo',['es'],123])assert.throws(()=>c.setSessionLanguage('a',badLang),RangeError);
 assert.equal(await c.detectSessionLanguage('a','Hola'),'es');
 c.setSessionLanguage('a',' es_MX ');
 assert.equal(c.resolveSessionLanguage('a'),'es');
 c.setSessionLanguage('a',null);
 assert.equal(c.resolveSessionLanguage('a','fr'),'fr');
 c.setSessionLanguage('__proto__','ja');
 assert.equal(c.resolveSessionLanguage('__proto__'),'ja');
 c.setSessionLanguage('__proto__','auto');
 assert.equal(c.resolveSessionLanguage('a'),'auto');
 await assert.rejects(c.translate('你好','zh','customer',null,{sessionId:'a'}),/请选择翻译语言/);
 assert.equal((await c.translate('Hello','en','zh',null,null)).sourceLanguage,'en');
});
test('a manual lock wins even when detection is already in flight',async()=>{
 let finish,fail;
 const pending=new Promise(resolve=>{finish=resolve;});
 const failing=new Promise((_,reject)=>{fail=reject;});
 let calls=0;
 const c=T.createClient({
   LanguageDetector:{create:async()=>({detect:()=>++calls===1?pending:failing})},
   Translator:{create:async()=>({translate:async()=>'translated'})}
 });
 const result=c.detectSessionLanguage('a','Hello');
 c.setSessionLanguage('a','ja');
 finish([{detectedLanguage:'en',confidence:.99}]);
 assert.equal(await result,'ja');
 assert.equal(c.resolveSessionLanguage('a'),'ja');
 const inFlightFail=c.translate('Hello','auto','zh',null,{sessionId:'c'});
 c.setSessionLanguage('c','de');
 fail(Object.assign(new Error('ambiguous'),{code:'LANGUAGE_AMBIGUOUS'}));
 assert.equal((await inFlightFail).sourceLanguage,'de');
});
