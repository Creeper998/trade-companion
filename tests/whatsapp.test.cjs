const test=require('node:test'),assert=require('node:assert/strict');

test('同一消息气泡中的嵌套文本节点只读取一次',()=>{
  const bubble={classList:{contains:()=>false},getAttribute:name=>name==='data-id'?'msg-1':'',querySelector:()=>null};
  const node={textContent:'同一条客户消息',parentElement:bubble,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:bubble};
  global.document={querySelectorAll:()=>[node,node]};
  global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');
  const rows=global.TradeAdapters.whatsapp.messages();
  assert.equal(rows.length,1);assert.equal(rows[0].text,'同一条客户消息');assert.match(rows[0].id,/^wa-/);
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});

test('优先使用消息方向容器，不把自己发出的消息当成客户消息',()=>{
  const outgoing={classList:{contains:name=>name==='message-out'},getAttribute:()=>'',querySelector:()=>null};
  const inner={classList:{contains:()=>false},getAttribute:name=>name==='data-id'?'nested-id':'',querySelector:()=>null};
  const node={textContent:'seller text',parentElement:inner,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:selector.startsWith('.message-in,.message-out')?outgoing:inner};
  global.document={querySelectorAll:()=>[node]};global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');
  assert.equal(global.TradeAdapters.whatsapp.messages()[0].role,'seller');
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});

test('回复中的引用文本不会盖过客户真正回复',()=>{
  const bubble={classList:{contains:()=>false},getAttribute:name=>name==='data-id'?'false_1':'',querySelector:()=>null};
  const make=text=>({textContent:text,parentElement:bubble,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:bubble});
  global.document={querySelectorAll:()=>[make('被引用的上一条消息'),make('客户真正的回复')]};global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');
  const rows=global.TradeAdapters.whatsapp.messages();assert.equal(rows.length,1);assert.equal(rows[0].text,'客户真正的回复');assert.equal(rows[0].role,'customer');
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});

test('从消息容器的外层 data-id 识别自己发出的消息',()=>{
  const carrier={getAttribute:()=> 'true_123@c.us_MSG',querySelector:()=>null};
  const bubble={classList:{contains:()=>false},getAttribute:()=>'',closest:selector=>selector==='[data-id]'?carrier:null,querySelector:()=>null};
  const node={textContent:'my message',parentElement:bubble,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:bubble};
  global.document={querySelectorAll:()=>[node]};global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');
  assert.equal(global.TradeAdapters.whatsapp.messages()[0].role,'seller');
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});

test('缺少方向属性时按消息在聊天区的左右位置判断收发',()=>{
  const bubble={classList:{contains:()=>false},getAttribute:()=>'',closest:()=>null,querySelector:()=>null,getBoundingClientRect:()=>({left:700,width:200})};
  const node={textContent:'right side',parentElement:bubble,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:bubble};
  global.document={querySelectorAll:()=>[node],querySelector:()=>({getBoundingClientRect:()=>({left:0,width:1000})})};global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');
  assert.equal(global.TradeAdapters.whatsapp.messages()[0].role,'seller');
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});

test('客户译文以内嵌气泡形式写入且不使用等待占位',()=>{
  let line=null;
  const element=()=>({dataset:{},style:{},children:[],append(...children){this.children.push(...children);},querySelector(selector){return selector==='[data-trade-translation-text]'?this.children.find(child=>child.dataset?.tradeTranslationText):null;}});
  const bubble={classList:{contains:name=>name==='message-in'},getAttribute:name=>name==='data-id'?'false_1':'',closest:()=>null,querySelector(selector){if(selector===':scope [data-trade-translation]')return line;return null;},append(child){line=child;}};
  const node={textContent:'Hello',parentElement:bubble,getBoundingClientRect:()=>({height:20}),closest:selector=>selector==='header,footer,[contenteditable="true"]'?null:bubble};
  global.document={querySelectorAll:()=>[node],querySelector:()=>null,createElement:()=>element()};global.TradeCore={phone:()=>null};global.TradeBusiness={presence:()=>({})};
  delete global.TradeAdapters;delete require.cache[require.resolve('../src/whatsapp.js')];require('../src/whatsapp.js');const adapter=global.TradeAdapters.whatsapp,id=adapter.messages()[0].id;
  adapter.applyTranslations([{id,zh:'你好'}]);assert.ok(line);assert.equal(line.children[0].textContent,'译');assert.equal(line.children[1].textContent,'你好');assert.doesNotMatch(line.children.map(x=>x.textContent).join(''),/等待翻译/);
  delete global.document;delete global.TradeCore;delete global.TradeBusiness;delete global.TradeAdapters;
});
