const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{JSDOM}=require('jsdom');
const base=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(base,file),'utf8'),tick=()=>new Promise(r=>setImmediate(r));
function providers(){let listener;vm.runInNewContext(read('src/background.js'),{chrome:{runtime:{onMessage:{addListener(fn){listener=fn;}}}}});let result;listener({type:'trade-ai-providers'},{},r=>result=r.data);return JSON.parse(JSON.stringify(result));}
const AI_KEY='trade-companion-ai-config-v1',SESSION='trade-companion-ai-session-v1';
async function optionsFixture(){
  const dom=new JSDOM(read('options.html'),{runScripts:'outside-only',url:'https://fixture.test/options.html'}),w=dom.window;
  const local={[AI_KEY]:{version:2,activeId:'mini',connections:[{id:'mini',name:'日常回复',provider:'minimax',plan:'china',model:'MiniMax-M3',baseUrl:'https://api.minimax.cn/v1',apiKey:'mini-test',keyLast4:'test',verifiedAt:1}]}},session={},requests=[];let responder=async()=>({ok:true,data:{text:'Connected'}});
  w.structuredClone=structuredClone;w.chrome={permissions:{contains:async()=>true},storage:{local:{get:async()=>structuredClone(local),set:async v=>Object.assign(local,structuredClone(v))},session:{get:async()=>structuredClone(session),set:async v=>Object.assign(session,structuredClone(v))}},runtime:{sendMessage:async m=>{if(m.type==='trade-ai-providers')return {ok:true,data:providers()};requests.push(m);return responder(m);}}};
  w.eval(read('src/connection-policy.js'));w.eval(read('src/options.js'));await tick();return {dom,w,local,session,requests,setResponder:fn=>responder=fn,$:s=>w.document.querySelector(s),click:s=>w.document.querySelector(s).click()};
}
test('connection editor isolates provider keys and preserves typed key while choosing a model',async t=>{
  const f=await optionsFixture();t.after(()=>f.dom.window.close());assert.equal(f.$('[data-editor]').hidden,true);f.click('[data-edit="mini"]');f.$('[name=apiKey]').value='replacement';f.click('[data-model="MiniMax-M2.7"]');assert.equal(f.$('[name=apiKey]').value,'replacement');f.click('[data-provider="zhipu"]');assert.equal(f.$('[name=apiKey]').value,'');assert.match(f.$('[data-route]').textContent,/bigmodel/);
  f.$('form').dispatchEvent(new f.w.Event('submit',{cancelable:true}));await tick();assert.equal(f.requests.length,0);assert.match(f.$('[data-feedback]').textContent,/Key/);assert.equal(f.local[AI_KEY].connections[0].apiKey,'mini-test');
});
test('verification locks controls, uses the captured route, and only saves on success',async t=>{
  const f=await optionsFixture();t.after(()=>f.dom.window.close());f.click('[data-new]');f.$('[name=apiKey]').value='new-test-key';let resolve;f.setResponder(()=>new Promise(r=>resolve=r));f.$('form').dispatchEvent(new f.w.Event('submit',{cancelable:true}));await tick();assert.equal(f.$('[data-new]').disabled,true);assert.equal(f.$('[name=model]').disabled,true);assert.equal(f.local[AI_KEY].connections.length,1);
  resolve({ok:true,data:{text:'Connected'}});await tick();await tick();assert.equal(f.local[AI_KEY].connections.length,2);const active=f.local[AI_KEY].connections.find(x=>x.id===f.local[AI_KEY].activeId);assert.equal(active.apiKey,undefined);assert.equal(f.session[SESSION].keys[active.id],'new-test-key');assert.equal(f.$('[data-editor]').hidden,true);assert.match(f.$('[data-feedback]').textContent,/已连接/);assert.equal(f.$('[name=apiKey]').value,'');
});
test('failed connection leaves existing key and active provider intact',async t=>{
  const f=await optionsFixture();t.after(()=>f.dom.window.close());f.click('[data-edit="mini"]');f.$('[name=apiKey]').value='invalid-test';f.setResponder(async()=>({ok:false,error:'HTTP 401：Key 无效'}));f.$('form').dispatchEvent(new f.w.Event('submit',{cancelable:true}));await tick();await tick();assert.equal(f.local[AI_KEY].activeId,'mini');assert.equal(f.local[AI_KEY].connections[0].apiKey,'mini-test');assert.match(f.$('[data-feedback]').textContent,/401/);assert.equal(f.$('[data-submit]').disabled,false);
});
async function assistantFixture(){
  const dom=new JSDOM('<body><header id="anchor"></header></body>',{runScripts:'outside-only',url:'https://web.whatsapp.com'}),w=dom.window;w.structuredClone=structuredClone;
  let fingerprint='chat-one',reply=async m=>({ok:true,data:{text:m.task==='translate'?'Please share the quantity.':'请告诉我采购数量。'}});const requests=[],localCalls=[];let filled='',localReply=async()=> 'Please share the quantity.';
  w.Translator={create:async()=>({translate:async text=>{localCalls.push(text);return localReply(text);}})};w.LanguageDetector={create:async()=>({detect:async text=>[{detectedLanguage:/[\u3400-\u9fff]/.test(text)?'zh':'en',confidence:.99}]})};
  w.chrome={runtime:{sendMessage:async m=>{if(m.type==='trade-ai-config-status')return {ok:true,data:{hasKey:true,providerName:'Test'}};if(m.type==='trade-ai-call'){requests.push(m);return reply(m);}return {ok:false};}},storage:{local:{get:async()=>({}),set:async()=>{}},onChanged:{addListener(){}}}};
  for(const file of ['src/core.js','src/business.js','src/translation.js'])w.eval(read(file));
  w.TradeAdapters={whatsapp:{context:()=>({title:'测试好友',platform:'whatsapp',fingerprint,anchor:w.document.querySelector('#anchor')}),profileNumber:()=>null,rows:()=>[],messages:()=>[{id:'m1',role:'customer',text:'How much?'}],applyTranslations(){},fillComposer:text=>filled=text}};
  w.eval('const BUILD_VERSION="test";const STYLES="";'+read('source/content-body.js'));await tick();
  const root=w.document.querySelector('#trade-companion-root').shadowRoot;w.document.querySelector('[data-trade-companion]').shadowRoot.querySelector('[data-view="assistant"]').click();
  const $=s=>root.querySelector(s),click=async s=>{$(s).click();await tick();},input=text=>{const box=$('[data-draft-zh]');box.value=text;box.dispatchEvent(new w.Event('input',{bubbles:true}));};
  return {dom,w,root,$,click,input,requests,get filled(){return filled;},localCalls,setLocalReply:fn=>localReply=fn,setReply:fn=>reply=fn,switchChat:()=>{fingerprint='chat-two';w.document.body.append(w.document.createElement('p'));}};
}
test('polish previews before adoption, supports undo, and never sends or fills automatically',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.input('老板，你都需要什么货？');await f.click('[data-action="polish"]');assert.equal(f.$('[data-draft-zh]').value,'老板，你都需要什么货？');assert.match(f.$('.polish-preview').textContent,/请告诉我采购数量/);assert.equal(f.filled,'');await f.click('[data-action="polish-apply"]');assert.equal(f.$('[data-draft-zh]').value,'请告诉我采购数量。');await f.click('[data-action="polish-undo"]');assert.equal(f.$('[data-draft-zh]').value,'老板，你都需要什么货？');
});
test('editing while AI works discards stale polish and translation results',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());let resolve;f.setReply(()=>new Promise(r=>resolve=r));f.input('旧草稿');await f.click('[data-action="polish"]');f.input('新草稿');resolve({ok:true,data:{text:'旧草稿的润色'}});await tick();assert.equal(f.$('.polish-preview'),null);assert.equal(f.$('[data-draft-zh]').value,'新草稿');
  f.setLocalReply(()=>new Promise(r=>resolve=r));await f.click('[data-action="translate-draft"]');f.input('更新的草稿');resolve('Old translation');await tick();assert.equal(f.$('.target-preview'),null);assert.equal(f.$('[data-draft-zh]').value,'更新的草稿');
});
test('editing a translated draft immediately replaces stale fill button with translate preview',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.input('请发数量');await f.click('[data-action="translate-draft"]');assert.ok(f.$('[data-action="fill-draft"]'));f.input('请发型号');assert.equal(f.$('[data-action="fill-draft"]'),null);assert.ok(f.$('[data-action="translate-draft"]'));assert.equal(f.$('.target-preview'),null);
});
test('polishing the customer-language preview preserves the Chinese draft',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.input('请发数量');await f.click('[data-action="translate-draft"]');await f.click('[data-polish-source="target"]');f.setReply(async()=>({ok:true,data:{text:'What quantity do you need?'}}));await f.click('[data-action="polish"]');await f.click('[data-action="polish-apply"]');assert.equal(f.$('[data-draft-zh]').value,'请发数量');assert.match(f.$('.target-preview').textContent,/What quantity/);assert.equal(f.filled,'');
});

test('default translation never calls AI; explicit precision translation does',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.input('请发数量');await f.click('[data-action="translate-draft"]');assert.equal(f.requests.length,0);assert.equal(f.localCalls.length,1);assert.ok(f.$('.target-preview'));
  await f.click('[data-action="ai-translate-draft"]');assert.equal(f.requests.length,1);assert.equal(f.requests[0].task,'translate');assert.equal(f.filled,'');
});
test('local translation failure never spends AI quota automatically',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.setLocalReply(async()=>{throw new Error('Language unavailable');});f.input('请发数量');await f.click('[data-action="translate-draft"]');assert.equal(f.requests.length,0);assert.equal(f.$('.target-preview'),null);assert.match(f.root.textContent,/本地翻译失败/);
});
test('business analysis presents source evidence and Chinese strategies without translation',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());f.setReply(async()=>({ok:true,data:{summary:'客户正在询价',facts:[{field:'关注点',value:'价格',evidence:'How much?',messageId:'m1'}],missing:['需要什么型号？'],risks:[],replies:[{label:'确认型号',zh:'请发型号'},{label:'了解数量',zh:'需要多少？'},{label:'澄清用途',zh:'用于什么设备？'}],grade:{level:'B',nextAction:'先确认型号'}}}));await f.click('[data-action="analyze"]');assert.match(f.$('.business-insights').textContent,/How much/);assert.equal(f.requests[0].task,'analyze');assert.equal(f.localCalls.length,0);assert.match(f.root.textContent,/需要什么型号/);
});

test('pending analysis does not block drafts, settings, closing or editing another form',async t=>{
  const f=await assistantFixture();t.after(()=>f.dom.window.close());
  let finish;
  f.setReply(()=>new Promise(resolve=>{finish=resolve;}));
  await f.click('[data-action="analyze"]');
  await f.click('[data-action="analyze"]');
  assert.equal(f.requests.length,1);
  f.input('保留草稿');
  await f.click('[data-action="settings"]');
  assert.ok(f.$('[data-form="account"]'));
  await f.click('[data-action="close"]');
  assert.equal(f.$('.panel'),null);
  f.w.document.querySelector('[data-trade-companion]').shadowRoot.querySelector('button').click();
  assert.equal(f.$('[data-draft-zh]').value,'保留草稿');
  await f.click('[data-action="settings"]');
  const field=f.$('[name="account"]');field.value='未保存的工作区';
  finish({ok:false,error:'连接超时'});await tick();
  assert.equal(f.$('[name="account"]').value,'未保存的工作区');
});

test('MiniMax editor retains M3 until an explicit selection and leaves key untouched',async t=>{
  const f=await optionsFixture();t.after(()=>f.dom.window.close());
  f.click('[data-edit="mini"]');
  assert.equal(f.$('[name=model]').value,'MiniMax-M3');
  f.click('[data-model="MiniMax-M4-Highspeed"]');
  assert.equal(f.$('[name=model]').value,'MiniMax-M4-Highspeed');
  assert.equal(f.local[AI_KEY].connections[0].model,'MiniMax-M3');
  assert.equal(f.$('[name=apiKey]').value,'');
  assert.equal(f.requests.length,0);
});
