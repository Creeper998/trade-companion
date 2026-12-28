const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
require('../src/core.js');

async function main(){
  const dir=process.env.EXTENSION_DIR||path.resolve(__dirname,'..');
  const browser=await chromium.launchPersistentContext('',{
    channel:'chromium',headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir]
  });
  try{
    const url='https://web.whatsapp.com/';
    await browser.grantPermissions(['clipboard-read','clipboard-write'],{origin:url});
    const page=await browser.newPage(),errors=[];
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>errors.push(e.message));
    const client=await browser.newCDPSession(page);
    let world;
    client.on('Runtime.executionContextCreated',({context})=>{
      if(context.origin.startsWith('chrome-extension://'))world=context.id;
    });
    await client.send('Runtime.enable');
    async function isolated(expression){
      assert.ok(world,'missing extension isolated world');
      const r=await client.send('Runtime.evaluate',{expression,contextId:world,returnByValue:true,awaitPromise:true});
      assert.ok(!r.exceptionDetails,r.exceptionDetails?.exception?.description);
      return r.result.value;
    }
    await page.route('**/*',route=>route.request().url()===url?route.fulfill({
      contentType:'text/html',body:`<!doctype html><style>body{margin:0}</style><div id="app"><div id="side"><header></header></div><main id="main" style="min-height:680px;display:flex;flex-direction:column"><header><div><span data-testid="conversation-info-header-chat-title">+60123456789</span></div></header>
      <div class="message-in" data-id="false_01"><span data-testid="msg-text">Hola mundo</span></div>
      <div class="message-in" data-id="false_02"><audio></audio></div>
      <div style="flex:1"></div><footer><div contenteditable="true" role="textbox" data-testid="conversation-compose-box-input"></div></footer></main></div>`
    }):route.abort());
    const worker=browser.serviceWorkers()[0]||await browser.waitForEvent('serviceworker',{timeout:5000});
    const db=TradeCore.empty(),c=TradeCore.makeCustomer({name:'E2E',timezone:'Asia/Shanghai'});
    c.quotes=[{id:'q',number:'Q-1',date:'2020-01-01',expiresAt:'2020-01-02',note:''}];
    db.customers[c.id]=c;
    db.bindings[TradeCore.bindingKey(db.account,'whatsapp','phone:+60123456789')]=c.id;
    await worker.evaluate(db=>chrome.storage.local.set({'trade-companion-v1':db}),db);
    await page.goto(url);
    const loc=s=>page.locator(s),click=s=>loc(s).click();
    const brand=loc('[data-view="assistant"]');
    assert.equal(await brand.innerText(),'✦ 贸伴');
    const width=await loc('#app').evaluate(el=>el.offsetWidth);
    await brand.click();
    const panel=loc('.panel');
    const appBox=await loc('#app').boundingBox(),dock=await panel.boundingBox();
    assert.equal(appBox.width,width);
    assert.ok(dock.y>0&&dock.height<720);
    const handle=await loc('.panel>.top strong').boundingBox();
    await page.mouse.move(handle.x+10,handle.y+6);
    await page.mouse.down();await page.mouse.move(handle.x-70,handle.y+26,{steps:5});await page.mouse.up();
    assert.ok((await panel.boundingBox()).x<dock.x-60);
    await brand.click();
    assert.equal(await loc('#app').evaluate(el=>el.offsetWidth),width);
    await brand.click();
    await page.setViewportSize({width:800,height:760});
    await page.waitForFunction(()=>document.querySelector('#trade-companion-root').shadowRoot.querySelector('.panel').getBoundingClientRect().right<=800);
    const narrow=await loc('#app').boundingBox(),sheet=await panel.boundingBox();
    assert.ok(narrow.width===800&&sheet.x+sheet.width<=800);
    await page.setViewportSize({width:1280,height:720});
    await page.evaluate(()=>document.body.classList.add('dark'));
    assert.equal(await loc('[data-trade-voice] button').evaluate(el=>getComputedStyle(el).color),'rgb(154, 239, 210)');
    console.log('PASS narrow layout + dark voice control');
    console.log('PASS single brand + floating drag + unchanged chat width');
    await loc('[data-draft-zh]').waitFor();
    assert.equal(await loc('.reply-desk .primary:visible').count(),1);
    assert.equal(await loc('[data-p0-fx-amount]').isVisible(),false);
    assert.match(await loc('.last-message').innerText(),/Hola mundo/);
    if(process.env.SHOT)await panel.screenshot({path:process.env.SHOT});
    assert.equal(await loc('[data-action="voice"]').count(),1);
    await click('[data-action="templates"]');
    await loc('[data-quick]').first().click();
    assert.ok(await loc('[data-draft-zh]').inputValue());
    await click('[data-action="clear-draft"]');
    await click('[data-tools="fx"] summary');
    await loc('[data-p0-fx-amount]').waitFor();
    await click('[data-tools="fx"] summary');
    await click('[data-action="language"]');
    console.log('PASS MV3 extension + P0 FX');
    await isolated(`globalThis.calls=[];globalThis.Translator={create:async()=>({translate:async text=>text==='Hola mundo'?'你好世界':text==='mensaje'?'语音消息':text})};
      const send=chrome.runtime.sendMessage.bind(chrome.runtime);
      chrome.runtime.sendMessage=m=>{if(m.type!=='trade-ai-call')return send(m);calls.push(m.payload.text);return Promise.resolve({ok:true,data:{text:'备用译文'}})};
      globalThis.SpeechRecognition=class {
        set processLocally(v){this.local=v}
        start(track){if(!this.local||track.kind!=='audio')throw Error('track required');this.track=track}
        stop(){if(this.track.readyState!=='live')throw Error('track closed');this.onresult({resultIndex:0,results:[{isFinal:true,0:{transcript:'mensaje'}}]});this.onend()} abort(){}
      };void 0`);
    await click('.translation-language [data-select-trigger]');
    await click('.translation-language [data-select-value="es"]');
    await click('[data-action="translate-visible"]');
    const line=loc('[data-trade-translation]').first();
    await line.getByText('查看原文').click();
    assert.match(await line.innerText(),/Hola mundo/);
    await line.getByText('复制译文').click();
    await line.getByText('已复制').waitFor();
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'你好世界');
    await line.getByText('查看译文').click();
    console.log('PASS bubble toggle + real clipboard');
    await click('[data-trade-voice] button');
    assert.match(await loc('[data-trade-voice]').innerText(),/加载语音/);
    await page.evaluate(()=>{
      const wav=new ArrayBuffer(16044),v=new DataView(wav);
      for(const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let j=0;j<s.length;j++)v.setUint8(i+j,s.charCodeAt(j));
      for(const [i,n] of [[4,16036],[16,16],[24,8000],[28,16000],[40,16000]])v.setUint32(i,n,true);
      for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(i,n,true);
      document.querySelector('audio').src=URL.createObjectURL(new Blob([wav],{type:'audio/wav'}));
    });
    await click('[data-trade-voice] button');
    await loc('.voice-transcript').getByText('译文：语音消息').waitFor();
    console.log('PASS voice retry + blob audio track + simulated STT');
    await page.evaluate(()=>document.querySelector('#main').insertAdjacentHTML('beforeend','<div class="message-in" data-id="false_03"><span data-testid="msg-text">sin traducir</span></div>'));
    await click('[data-action="translate-visible"]');
    await loc('[data-translation-status]').filter({hasText:'返回原文'}).waitFor();
    assert.deepEqual(await isolated('calls'),[]);
    await click('[data-action="ai-translate-latest"]');
    await loc('#main').getByText('备用译文',{exact:true}).waitFor();
    assert.equal(await loc('.last-message').innerText(),'备用译文');
    assert.deepEqual(await isolated('calls'),['sin traducir']);
    console.log('PASS free translation failure only calls AI on explicit click');
    await click('.dock-tabs [data-action="quotes"]');
    await loc('.quote-expiry-badge--red').waitFor();
    await click('[data-action="quote"]');
    await loc('input[name="number"]').fill('Q-2');
    await loc('input[name="expiresAt"]').fill('2099-01-01');
    await click('[data-form="quote"] [type="submit"]');
    await click('.dock-tabs [data-action="quotes"]');
    await loc('.quote-expiry-badge--green').waitFor();
    const saved=await worker.evaluate(async()=> (await chrome.storage.local.get('trade-companion-v1'))['trade-companion-v1']);
    assert.equal(saved.customers[c.id].quotes.find(q=>q.number==='Q-2').expiresAt,'2099-01-01');
    console.log('PASS quote expiry + save');
    await click('.dock-tabs [data-action="card"]');
    await click('[data-action="taxonomy"]');
    await loc('input[name="label"]').fill('等定金');
    await click('[data-form="taxonomy"] button[type="submit"]');
    await loc('[data-rename="等定金"]').waitFor();
    await click('[data-action="close"]');
    await click('[data-mb-strip] [data-phase="等定金"]');
    await loc('[data-mb-strip] [data-phase="等定金"][aria-pressed="true"]').waitFor();
    await click('[data-mb-filter] button');
    await click('[data-filter-select="stage"] [data-select-trigger]');
    await click('[data-filter-select="stage"] [data-select-value="等定金"]');
    assert.equal(await loc('[data-open-customer]').count(),1);
    await click('[data-action="close"]');
    await click('[data-action="open-templates"]');
    const menu=await loc('.mb-menu').boundingBox();
    assert.ok(menu.y+menu.height<=(await loc('[data-action="open-templates"]').boundingBox()).y);
    await click('[data-action="add-template"]');
    await loc('[name="title"]').fill('定金');
    await loc('[name="zh"]').fill('请确认定金');
    await click('[data-form="phrase"] [type="submit"]');
    await click('[data-phrase-use]');
    assert.equal(await loc('[data-draft-zh]').inputValue(),'请确认定金');
    console.log('PASS custom stage → sidebar filter → create and use phrase');
    await isolated(`chrome.runtime.sendMessage=async m=>m.task==='analyze'?{ok:true,data:{summary:'采购需求',facts:[{field:'产品',value:'灯具',evidence:'Hola mundo'}],grade:{nextAction:'确认规格'},replies:[{label:'确认',zh:'请确认规格'}]}}:{ok:false};void 0`);
    await click('[data-action="analyze"]');
    page.once('dialog',d=>d.accept());
    await click('[data-reply="0"]');
    assert.equal(await loc('[data-draft-zh]').inputValue(),'请确认规格');
    await click('[data-action="save-insights"]');
    await loc('[name="facts"]').fill('核实过的资料');
    await click('[data-form="facts"] [type="submit"]');
    await loc('.notes').filter({hasText:'核实过的资料'}).waitFor();
    console.log('PASS AI suggestions → draft → review → saved notes');
    await page.evaluate(()=>document.querySelector('#main header span').textContent='+442012345678');
    await page.waitForFunction(()=>!document.querySelector('[data-trade-translation]'));
    assert.equal(await loc('[data-action="fallback"]').count(),0);
    await click('[data-action="close"]');
    await click('[data-mb-strip] [data-phase="询价中"]');
    await loc('[data-mb-strip] [data-phase="询价中"][aria-pressed="true"]').waitFor();
    await click('[data-action="analysis"]');
    assert.equal(await loc('[data-draft-zh]').inputValue(),'');
    console.log('PASS one-click new profile and independent draft');
    await isolated("chrome.runtime.sendMessage=()=>new Promise(()=>{});void 0");
    await click('[data-action="analyze"]');
    await loc('[data-action="analyze"][disabled]').waitFor();
    await click('.dock-tabs [data-action="phrases"]');
    await click('[data-action="settings"]');
    await loc('[data-form="account"]').waitFor();
    await click('[data-action="close"]');
    assert.equal(await panel.count(),0);
    await brand.click();
    await loc('[data-action="analyze"][disabled]').waitFor();
    console.log('PASS pending AI does not block navigation, settings or close');
    await page.reload();
    await loc('[data-mb-strip] [data-phase="等定金"][aria-pressed="true"]').waitFor();
    await click('[data-action="open-templates"]');
    await click('[data-pick]');
    assert.equal(await loc('[data-draft-zh]').inputValue(),'请确认定金');
    await click('.dock-tabs [data-action="card"]');
    await loc('.notes').filter({hasText:'核实过的资料'}).waitFor();
    await click('[data-type="重点客户"]');
    await loc('[data-type="重点客户"][aria-pressed="true"]').waitFor();
    await click('[data-type="经销商"]');
    await loc('[data-type="经销商"][aria-pressed="true"]').waitFor();
    assert.equal(await loc('[data-type][aria-pressed="true"]').count(),2);
    console.log('PASS reload retains classification, phrases and notes; multi-tag');
    assert.deepEqual(errors,[]);
    console.log('PASS chat isolation');
  }finally{await browser.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
