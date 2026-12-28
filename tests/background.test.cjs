const test=require('node:test'),assert=require('node:assert/strict');

function loadBackground(config,fetchImpl){
  let listener;
  global.chrome={storage:{local:{get:async()=>({'trade-companion-ai-config-v1':config})},session:{get:async()=>({})}},runtime:{onMessage:{addListener(fn){listener=fn;}},openOptionsPage:async()=>{},getURL:path=>`chrome-extension://test/${path}`}};
  global.fetch=fetchImpl;
  delete require.cache[require.resolve('../src/background.js')];require('../src/background.js');
  return listener;
}
function call(listener,message){return new Promise(resolve=>{assert.equal(listener(message,{},resolve),true);});}

test('AI analysis uses Responses structured output and parses JSON',async()=>{
  const payload={summary:'询价',facts:[],missing:[],risks:[],replies:[{label:'a',zh:'中',target:'en'},{label:'b',zh:'中',target:'en'},{label:'c',zh:'中',target:'en'}],grade:{level:'B',score:60,reason:'r',status:'s',nextAction:'n',tags:[]}};
  let request;
  const listener=loadBackground({apiKey:'secret',model:'gpt-test'},async(url,options)=>{request={url,options};return {ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(payload)}]}]})};});
  const response=await call(listener,{type:'trade-ai-call',task:'analyze',payload:{messages:[]}});
  assert.equal(response.ok,true);assert.equal(response.data.grade.level,'B');assert.equal(request.url,'https://api.openai.com/v1/responses');
  assert.equal(request.options.headers.Authorization,'Bearer secret');const body=JSON.parse(request.options.body);assert.equal(body.model,'gpt-test');assert.equal(body.text.format.type,'json_schema');assert.equal(body.text.format.strict,true);
});

test('missing API config returns a readable error without fetching',async()=>{
  let fetched=false;const listener=loadBackground({},async()=>{fetched=true;});const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'x'}});
  assert.equal(response.ok,false);assert.match(response.error,/API Key/);assert.equal(fetched,false);
});

test('Zhipu Coding Plan uses its own compatible endpoint and never OpenAI',async()=>{
  const translated={detectedLanguage:'Chinese',targetLanguage:'English',text:'Hello'};let request;
  const config={version:2,activeId:'glm',connections:[{id:'glm',provider:'zhipu',plan:'coding',model:'glm-5.2',baseUrl:'https://open.bigmodel.cn/api/coding/paas/v4',apiKey:'glm-secret'}]};
  const listener=loadBackground(config,async(url,options)=>{request={url,options};return {ok:true,status:200,json:async()=>({choices:[{message:{content:JSON.stringify(translated)}}]})};});
  const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'你好',targetLanguage:'English'}});
  assert.equal(response.ok,true);assert.equal(response.data.text,'Hello');assert.equal(request.url,'https://open.bigmodel.cn/api/coding/paas/v4/chat/completions');assert.equal(request.options.headers.Authorization,'Bearer glm-secret');assert.doesNotMatch(request.url,/openai/);
});

test('legacy MiniMax model text migrates to a valid MiniMax connection',async()=>{
  const listener=loadBackground({apiKey:'mini-secret',model:'miniMax'},async()=>{throw new Error('not expected');});
  const response=await call(listener,{type:'trade-ai-config-status'});
  assert.equal(response.ok,true);assert.equal(response.data.provider,'minimax');assert.equal(response.data.providerName,'MiniMax');assert.equal(response.data.model,'MiniMax-M4');
});

test('MiniMax domestic connection uses MiniMax domain',async()=>{
  let requestUrl='';const config={version:2,activeId:'mini',connections:[{id:'mini',provider:'minimax',plan:'china',model:'MiniMax-M3',baseUrl:'https://api.minimax.cn/v1',apiKey:'mini-secret'}]};
  const listener=loadBackground(config,async url=>{requestUrl=url;return {ok:true,status:200,json:async()=>({choices:[{message:{content:JSON.stringify({detectedLanguage:'Chinese',targetLanguage:'English',text:'Hello'})}}]})};});
  const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'你好',targetLanguage:'English'}});
  assert.equal(response.ok,true);assert.equal(requestUrl,'https://api.minimax.cn/v1/chat/completions');assert.doesNotMatch(requestUrl,/openai/);
});

test('Claude API uses Messages protocol and Anthropic headers',async()=>{
  let request;const config={version:2,activeId:'claude',connections:[{id:'claude',provider:'anthropic',plan:'standard',model:'claude-sonnet-5',baseUrl:'https://api.anthropic.com/v1',apiKey:'claude-secret'}]};
  const listener=loadBackground(config,async(url,options)=>{request={url,options};return {ok:true,status:200,json:async()=>({content:[{type:'text',text:JSON.stringify({detectedLanguage:'Chinese',targetLanguage:'English',text:'Hello'})}]})};});
  const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'你好',targetLanguage:'English'}});
  assert.equal(response.ok,true);assert.equal(request.url,'https://api.anthropic.com/v1/messages');assert.equal(request.options.headers['anthropic-version'],'2023-06-01');assert.equal(request.options.headers['x-api-key'],'claude-secret');assert.equal(request.options.headers.Authorization,undefined);
});

test('polish preserves facts and sends a style-specific task to the selected provider',async()=>{
  let request;const config={version:2,activeId:'mini',connections:[{id:'mini',provider:'minimax',plan:'china',model:'MiniMax-M3',baseUrl:'https://api.minimax.cn/v1',apiKey:'test-key'}]};
  const listener=loadBackground(config,async(url,options)=>{request={url,options};return {ok:true,json:async()=>({choices:[{message:{content:JSON.stringify({text:'S7-1200 单价 USD 25，MOQ 10。'})}}]})};});
  const response=await call(listener,{type:'trade-ai-call',task:'polish',payload:{text:'你好老板，S7-1200 单价 USD 25，MOQ 10。',style:'concise'}});
  assert.equal(response.ok,true);assert.match(response.data.text,/S7-1200/);const body=JSON.parse(request.options.body);assert.match(body.messages[0].content,/不得新增或删除事实/);assert.equal(JSON.parse(body.messages[1].content).style,'concise');assert.equal(request.options.redirect,'error');
});
test('polish rejects an invented price and model instead of overwriting the draft',async()=>{
  const listener=loadBackground({apiKey:'test-key',model:'gpt-test'},async()=>({ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify({text:'S7-1500 USD 50'})}]}]})}));
  const response=await call(listener,{type:'trade-ai-call',task:'polish',payload:{text:'S7-1200 USD 25',style:'business'}});assert.equal(response.ok,false);assert.match(response.error,/改变了数字或型号/);
});
test('authentication failures are actionable and never echo vendor credentials',async()=>{
  const listener=loadBackground({apiKey:'private-test-key',model:'gpt-test'},async()=>({ok:false,status:401,json:async()=>({error:{message:'Invalid key private-test-key'}})}));
  const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'hello'}});assert.match(response.error,/401/);assert.doesNotMatch(response.error,/private-test-key/);
});
test('unknown tasks and malformed polish responses fail safely',async()=>{
  let count=0;const listener=loadBackground({apiKey:'test-key',model:'gpt-test'},async()=>{count++;return {ok:true,json:async()=>({output:[{content:[{type:'output_text',text:'{"other":"no text"}'}]}]})};});
  assert.equal((await call(listener,{type:'trade-ai-call',task:'not-real',payload:{}})).ok,false);assert.equal(count,0);
  assert.equal((await call(listener,{type:'trade-ai-call',task:'polish',payload:{text:'你好',style:'natural'}})).ok,false);
});

test('business facts must quote a real customer message, never seller suggestions',async()=>{
 const data={summary:'询价',facts:[{field:'数量',value:'10',evidence:'need 10',messageId:'c1'},{field:'价格',value:'50',evidence:'USD 50',messageId:'s1'},{field:'型号',value:'X2',evidence:'invented',messageId:'c1'}],missing:[],risks:[],replies:[{label:'a',zh:'一'},{label:'b',zh:'二'},{label:'c',zh:'三'}],grade:{level:'B'}};
 const listener=loadBackground({apiKey:'test',model:'gpt-test'},async()=>({ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(data)}]}]})}));const response=await call(listener,{type:'trade-ai-call',task:'analyze',payload:{messages:[{id:'c1',role:'customer',text:'I need 10'},{id:'s1',role:'seller',text:'USD 50'}]}});assert.equal(response.ok,true);assert.equal(response.data.facts.length,1);assert.equal(response.data.facts[0].field,'数量');
});


test('MiniMax sends the selected ID, including custom models, and ignores prefixed thinking',async()=>{
  for(const model of ['MiniMax-M4','MiniMax-M4-Highspeed','MiniMax-M3','custom-future-id']){
    const config={version:2,activeId:'m',connections:[{id:'m',provider:'minimax',plan:'global',model,baseUrl:'https://api.minimax.io/v1',apiKey:'test'}]};
    const listener=loadBackground(config,async(url,options)=>{
      assert.equal(JSON.parse(options.body).model,model);
      return {ok:true,json:async()=>({choices:[{message:{content:'<think>{unused}</think>{"text":"Hello"}'}}]})};
    });
    const response=await call(listener,{type:'trade-ai-call',task:'translate',payload:{text:'你好',targetLanguage:'English'}});
    assert.equal(response.data.text,'Hello');
  }
});
