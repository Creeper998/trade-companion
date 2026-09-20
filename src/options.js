const AI_KEY='trade-companion-ai-config-v1',AI_SESSION_KEY='trade-companion-ai-session-v1';
const $=selector=>document.querySelector(selector),form=$('[data-form]'),policy=globalThis.TradeConnectionPolicy;
let providers={},store={version:2,activeId:'',connections:[]},sessionKeys={},draft={},saved=null,savedKey='',busy=false;
const e=value=>String(value??'').replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
const providerName=id=>providers[id]?.name||id;
const planName=item=>providers[item.provider]?.plans[item.plan]?.name||'自定义';
const getKey=item=>item?(sessionKeys[item.id]||item.apiKey||''):'';
const localDate=value=>value?new Date(value).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):'未验证';
function preset(provider,plan){const item=providers[provider]||providers.custom,planId=plan&&item.plans[plan]?.available!==false?plan:Object.keys(item.plans).find(id=>item.plans[id].available!==false);return {provider,plan:planId,model:item.models[0]||'',baseUrl:item.plans[planId]?.baseUrl||''};}
function migrate(value={}){if(Array.isArray(value.connections))return {version:2,activeId:value.activeId||value.connections[0]?.id||'',connections:value.connections};if(!value.apiKey&&!value.model)return {version:2,activeId:'',connections:[]};const m=String(value.model||'').toLowerCase(),provider=m.includes('minimax')?'minimax':m.includes('glm')?'zhipu':m.includes('deepseek')?'deepseek':'openai',base=preset(provider);return {version:2,activeId:'migrated',connections:[{id:'migrated',...base,model:m==='minimax'?base.model:(value.model||base.model),name:providerName(provider),apiKey:value.apiKey||'',verifiedAt:value.verifiedAt||0,keyLast4:value.apiKey?.slice(-4)||''}]};}
function say(text,type='success'){const node=$('[data-feedback]');node.textContent=text;node.className=`feedback ${type}`;node.hidden=false;}
function clearSay(){$('[data-feedback]').hidden=true;}
function connectionMarkup(item){const active=item.id===store.activeId,hasKey=!!getKey(item);return `<article class="connection ${active?'active':''}"><div class="connection-icon">${e(providerName(item.provider).slice(0,1))}</div><div class="connection-info"><div class="connection-name">${e(item.name||providerName(item.provider))} ${active?'<span class="status">当前使用</span>':''}</div><p>${e(providerName(item.provider))} · ${e(planName(item))} · ${e(item.model)}</p><small>${hasKey?`上次验证 ${e(localDate(item.verifiedAt))} · Key 尾号 ${e(item.keyLast4||getKey(item).slice(-4))}`:'Key 已清除，补填后可用'}</small></div><div class="connection-actions">${!active&&hasKey?`<button type="button" class="secondary" data-use="${e(item.id)}">使用</button>`:''}<button type="button" class="text-button" data-edit="${e(item.id)}">${hasKey?'编辑':'补填 Key'}</button></div></article>`;}
function renderConnections(){
  $('[data-connections]').innerHTML=store.connections.length?store.connections.map(connectionMarkup).join(''):'<div class="empty-connections">还没有 AI 连接。选择你已有 Key 的厂商，验证后即可使用。</div>';
  const active=store.connections.find(item=>item.id===store.activeId),node=$('[data-current]');
  node.textContent=active&&getKey(active)?`正在使用 ${providerName(active.provider)} · ${active.model}`:'连接 AI，分析客户并生成应对建议';
  $('[data-count]').textContent=store.connections.length?`${store.connections.length} 个连接`:'';
}
function renderProviders(){const query=$('[data-provider-search]').value.trim().toLowerCase();$('[data-providers]').innerHTML=Object.entries(providers).filter(([id,item])=>`${id} ${item.name}`.toLowerCase().includes(query)).map(([id,item])=>`<button type="button" class="provider ${draft.provider===id?'selected':''}" data-provider="${id}" aria-pressed="${draft.provider===id}"><span>${e(item.name)}</span>${draft.provider===id?'<span>✓</span>':''}</button>`).join('')||'<p class="muted">没有匹配的厂商，可选择“其他兼容服务”。</p>';}
function renderPlans(){const item=providers[draft.provider];$('[data-plans]').innerHTML=Object.entries(item.plans).map(([id,plan])=>`<button type="button" class="chip ${draft.plan===id?'selected':''}" data-plan="${id}" aria-pressed="${draft.plan===id}" ${plan.available===false?'disabled':''}>${e(plan.name)}</button>`).join('');
  const selected=item.plans[draft.plan];$('[data-plan-note]').textContent=selected?.note||(/coding|token/.test(draft.plan)?'使用这个套餐专属的 Key；套餐是否允许当前用途，以厂商说明和实际验证为准。':'使用厂商 API 控制台的 Key，调用费用由厂商账户承担。');
  $('[data-unavailable]').textContent=Object.values(item.plans).filter(plan=>plan.available===false&&plan.note).map(plan=>plan.note).join(' ');
}
function renderModels(){$('[data-models]').innerHTML=providers[draft.provider].models.map(model=>`<button type="button" class="chip ${form.elements.model.value===model?'selected':''}" data-model="${e(model)}">${e(model)}</button>`).join('');}
function syncRoute(){
  const route={...draft,baseUrl:form.elements.baseUrl.value.trim()},reusable=policy.sameRoute(route,saved)&&!!savedKey;
  $('[data-route]').textContent=route.baseUrl||'请在高级设置中填写 API 地址';
  $('[data-key-note]').textContent=reusable?`Key 尾号 ${saved?.keyLast4||savedKey.slice(-4)} · 留空保留，输入新 Key 即可替换`:'请填入与当前厂商、接入方式对应的 Key。';
  form.elements.apiKey.placeholder=reusable?'已保存 · 留空保留':'粘贴 Key';
  $('[data-submit]').textContent=draft.id?'验证并使用此连接':'验证并启用';
}
function showEditor(id='',provider){
  if(busy)return;saved=store.connections.find(item=>item.id===id)||null;savedKey=getKey(saved);
  draft=saved?{...saved}:{id:'',name:'',...preset(provider||store.connections.find(x=>x.id===store.activeId)?.provider||'minimax')};
  delete draft.apiKey;
  form.reset();form.elements.connectionName.value=draft.name||'';form.elements.model.value=draft.model||'';form.elements.baseUrl.value=draft.baseUrl||'';form.elements.remember.checked=!!saved?.apiKey;
  form.elements.apiKey.type='password';$('[data-eye]').textContent='显示';
  $('[data-editor]').hidden=false;$('[data-editor-title]').textContent=saved?'编辑连接':'添加 AI 连接';$('[data-cancel]').hidden=!store.connections.length;$('[data-delete]').hidden=!saved;
  $('[data-provider-name]').textContent=providerName(draft.provider);$('[data-provider-picker]').open=!saved;$('[data-provider-search]').value='';$('[data-advanced]').open=draft.provider==='custom';
  renderProviders();renderPlans();renderModels();syncRoute();clearSay();
}
function hideEditor(){if(!store.connections.length)return;$('[data-editor]').hidden=true;clearSay();}
function collect(){const baseUrl=policy.validateUrl(form.elements.baseUrl.value.trim()),config={id:draft.id,provider:draft.provider,plan:draft.plan,baseUrl,model:form.elements.model.value.trim(),name:form.elements.connectionName.value.trim()};if(!config.model)throw new Error('请选择模型，或填写控制台的模型 ID。');config.apiKey=policy.resolveKey(config,saved,form.elements.apiKey.value,savedKey);return {...config,remember:form.elements.remember.checked};}
function lock(value){busy=value;document.querySelectorAll('button,input').forEach(node=>{if(value){node.dataset.wasDisabled=String(node.disabled);node.disabled=true;}else{node.disabled=node.dataset.wasDisabled==='true';delete node.dataset.wasDisabled;}});form.setAttribute('aria-busy',String(value));}
async function ensurePermission(baseUrl){const origin=`${new URL(baseUrl).origin}/*`;if(await chrome.permissions.contains({origins:[origin]}))return;if(!await chrome.permissions.request({origins:[origin]}))throw new Error('请允许扩展访问该服务地址，才能验证连接。');}
async function persist(config){
  const id=config.id||crypto.randomUUID(),item={id,name:config.name||`${providerName(config.provider)} · ${planName(config)}`,provider:config.provider,plan:config.plan,model:config.model,baseUrl:config.baseUrl,verifiedAt:Date.now(),keyLast4:config.apiKey.slice(-4)};
  if(config.remember)item.apiKey=config.apiKey;
  const next=structuredClone(store),keys={...sessionKeys},index=next.connections.findIndex(x=>x.id===id);if(index<0)next.connections.push(item);else next.connections[index]=item;next.activeId=id;
  if(config.remember)delete keys[id];else keys[id]=config.apiKey;
  await chrome.storage.session.set({[AI_SESSION_KEY]:{keys}});await chrome.storage.local.set({[AI_KEY]:next});store=next;sessionKeys=keys;return item;
}
async function verify(config){
  if(busy)return;lock(true);const button=$('[data-submit]'),start=performance.now();button.textContent='正在验证…';
  try{await ensurePermission(config.baseUrl);say(`正在验证 ${providerName(config.provider)} · ${config.model}，通常需要几秒…`,'loading');const response=await chrome.runtime.sendMessage({type:'trade-ai-test-config',config});if(!response?.ok)throw new Error(response?.error||'验证未完成，请重试。');const item=await persist(config);lock(false);renderConnections();showEditor(item.id);$('[data-editor]').hidden=true;form.elements.apiKey.value='';savedKey='';say(`已连接 ${providerName(item.provider)} · ${item.model}（${((performance.now()-start)/1000).toFixed(1)} 秒）。返回 WhatsApp，即可分析客户、润色和生成回复。`);}
  catch(error){say(error.message,'error');}finally{if(busy)lock(false);syncRoute();}
}
$('[data-new]').addEventListener('click',()=>showEditor());
$('[data-cancel]').addEventListener('click',hideEditor);
$('[data-provider-search]').addEventListener('input',renderProviders);
$('[data-providers]').addEventListener('click',event=>{const button=event.target.closest('[data-provider]');if(!button||busy)return;const provider=button.dataset.provider;if(provider!==draft.provider){showEditor('',provider);} $ ('[data-provider-picker]').open=false;});
$('[data-plans]').addEventListener('click',event=>{const button=event.target.closest('[data-plan]');if(!button||busy||button.disabled||button.dataset.plan===draft.plan)return;draft.plan=button.dataset.plan;draft.baseUrl=providers[draft.provider].plans[draft.plan].baseUrl;form.elements.baseUrl.value=draft.baseUrl;form.elements.apiKey.value='';renderPlans();syncRoute();clearSay();});
$('[data-models]').addEventListener('click',event=>{const button=event.target.closest('[data-model]');if(!button||busy)return;form.elements.model.value=button.dataset.model;renderModels();clearSay();});
form.elements.model.addEventListener('input',()=>{renderModels();clearSay();});
form.elements.baseUrl.addEventListener('input',()=>{form.elements.apiKey.value='';syncRoute();clearSay();});
$('[data-eye]').addEventListener('click',event=>{const input=form.elements.apiKey,show=input.type==='password';input.type=show?'text':'password';event.currentTarget.textContent=show?'隐藏':'显示';});
form.addEventListener('submit',event=>{event.preventDefault();if(busy)return;try{verify(collect());}catch(error){say(error.message,'error');}});
$('[data-connections]').addEventListener('click',event=>{if(busy)return;const edit=event.target.closest('[data-edit]'),use=event.target.closest('[data-use]');if(edit)showEditor(edit.dataset.edit);if(use){const item=store.connections.find(x=>x.id===use.dataset.use);if(item&&getKey(item))verify({...item,apiKey:getKey(item),remember:!!item.apiKey});}});
$('[data-delete]').addEventListener('click',async()=>{if(busy||!draft.id)return;const id=draft.id;lock(true);try{const next=structuredClone(store),keys={...sessionKeys};next.connections=next.connections.filter(x=>x.id!==id);delete keys[id];if(next.activeId===id)next.activeId=next.connections.find(x=>getKey(x))?.id||next.connections[0]?.id||'';await chrome.storage.session.set({[AI_SESSION_KEY]:{keys}});await chrome.storage.local.set({[AI_KEY]:next});store=next;sessionKeys=keys;lock(false);renderConnections();if(!store.connections.length)showEditor();else hideEditor();savedKey='';form.elements.apiKey.value='';say('连接已删除。');}catch(error){say(error.message,'error');}finally{if(busy)lock(false);}});
async function init(){const response=await chrome.runtime.sendMessage({type:'trade-ai-providers'});if(!response?.ok)throw new Error(response?.error||'扩展已更新，请刷新这个设置页。');providers=response.data;const [local,session]=await Promise.all([chrome.storage.local.get(AI_KEY),chrome.storage.session.get(AI_SESSION_KEY)]);store=migrate(local[AI_KEY]||{});sessionKeys=session[AI_SESSION_KEY]?.keys||{};renderConnections();showEditor(store.activeId);if(store.connections.length)$('[data-editor]').hidden=true;}
init().catch(error=>say(error.message,'error'));
