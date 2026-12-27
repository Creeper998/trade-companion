const test=require('node:test');
const assert=require('node:assert/strict');
const {transcribeAndTranslateVoice:voice}=require('../src/voice-note.js');
const {translateWithFallback:translate}=require('../src/dual-translate.js');

test('voice default zh-CN and detected zh do not send unchanged Chinese to backup',async()=>{
  let calls=0;
  const result=await voice('blob:zh',{
    stt:()=> '你好',
    translate:(text,{language,signal})=>translate(text,{
      target:language,signal,primary:()=>({text,sourceLanguage:'zh'}),
      fallbackEnabled:true,fallback:()=>{calls++;return 'unexpected';}
    })
  });
  assert.equal(result.translation,'你好');
  assert.equal(calls,0);
});

test('late primary failure after voice timeout must not start a backup request',async()=>{
  let fail,pending,calls=0;
  const result=await voice('blob:es',{
    timeoutMs:20,stt:()=> 'hola',
    translate:(text,{signal})=>pending=translate(text,{
      signal,primary:()=>new Promise((_,reject)=>{fail=reject;}),
      fallbackEnabled:true,fallback:()=>{calls++;return '你好';}
    })
  });
  assert.equal(result.status,'partial');
  assert.equal(result.transcript,'hola');
  fail(new Error('offline'));
  await assert.rejects(pending,{name:'AbortError'});
  assert.equal(calls,0);
});
