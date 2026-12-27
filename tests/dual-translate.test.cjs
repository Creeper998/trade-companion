const test=require('node:test');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const api=require('../src/dual-translate.js');
const {translateWithFallback:translate,createBubbleActionState,renderBubbleControls}=api;

test('local success preserves metadata and never calls backup',async()=>{
  assert.equal(globalThis.TradeCompanionDualTranslate,api);
  const primary=()=>({text:'你好',sourceLanguage:'es'});
  assert.deepEqual(await translate('hola',{primary,fallbackEnabled:true,fallback:assert.fail}),
    {text:'你好',sourceLanguage:'es',provider:'primary',fallbackReason:null});
  assert.equal((await translate('你好',{primary:()=> '你好',source:'zh'})).provider,'primary');
});

const cases=[
  ['es','hola','unsupported-language',()=>{throw new DOMException('es','NotSupportedError');}],
  ['ar','مرحبا','timeout',()=>new Promise(()=>{})],
  ['nl','hallo','untranslated',text=>({text:' '+text})],
  ['es','hola','primary-error',async()=>{throw new Error('offline');}],
  ['ar','مرحبا','primary-error',()=> ' ']
];
for(const [source,input,reason,primary] of cases){
  test(source+' '+reason+' requires explicit opt-in',async()=>{
    let calls=0;
    const opts={primary,source,timeoutMs:10,fallback(...args){
      calls++;
      assert.deepEqual(args,[input,source,'zh']);
      return '你好';
    }};
    await assert.rejects(translate(input,opts));
    await assert.rejects(translate(input,{...opts,fallbackEnabled:'false'}));
    assert.equal(calls,0);
    assert.deepEqual(await translate(input,{...opts,fallbackEnabled:true}),
      {text:'你好',provider:'fallback',fallbackReason:reason});
    assert.equal(calls,1);
  });
}

test('invalid backup does not silently succeed',async()=>{
  const opts={primary:()=>'',fallbackEnabled:true,timeoutMs:10};
  await assert.rejects(translate('hola',{...opts,fallback:x=>x}),/返回原文/);
  await assert.rejects(translate('hola',{...opts,fallback:()=>new Promise(()=>{})}),/超时/);
});

test('bubble toggles safely, always copies translation and supports retry',async()=>{
  const original='<img src=x onerror=alert(1)>',translation='<b>你好</b>';
  const state=createBubbleActionState(original,translation);
  assert.equal(state.toggle().text,original);
  assert.equal(state.text,translation);
  const root=new JSDOM().window.document.body;
  let copied;
  renderBubbleControls(root,state,text=>{
    if(!copied){copied=text;throw new Error('denied');}
    copied=text;
  });
  const [content,copy,toggle]=root.children;
  assert.equal(content.textContent,translation);
  assert.equal(root.querySelector('b'),null);
  toggle.click();
  assert.equal(content.textContent,original);
  assert.equal(root.querySelector('img'),null);
  copy.click();
  assert.match(copy.textContent,/失败/);
  copy.click();
  await Promise.resolve();
  assert.equal(copied,translation);
  assert.equal(copy.textContent,'已复制');
  toggle.click();
  assert.equal(content.textContent,translation);
});

test('browser default uses local translation without explicit engine injection',async()=>{
  const scope={setTimeout,clearTimeout,TradeTranslation:{createClient:()=>({translate:()=> '你好'})}};
  require('node:vm').runInNewContext(require('node:fs').readFileSync(require.resolve('../src/dual-translate.js'),'utf8'),scope);
  const result=await scope.TradeCompanionDualTranslate.translateWithFallback('hola');
  assert.equal(result.text,'你好');
});
