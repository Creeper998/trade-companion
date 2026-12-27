/* WhatsApp adapter. DOM only; never reads cookies or internal application stores. */
(function (g) {
  'use strict';
  const readName = header => {
    const exact = header.querySelector('[data-testid="conversation-info-header-chat-title"]');
    if (exact?.textContent?.trim()) return exact.textContent.trim();
    const candidates = [...header.querySelectorAll('[data-testid="conversation-info-header-chat-title"], [data-testid="conversation-info-header"] [title], span[title]')];
    const n = candidates.find(el => !el.closest('[data-testid="chat-subtitle"]') && el.getAttribute('title')?.trim() && el.getBoundingClientRect().width > 0);
    return n?.getAttribute('title')?.trim() || header.querySelector('[data-testid="conversation-info-header-chat-title"]')?.textContent?.trim() || '';
  };
  function context() {
    const main = document.querySelector('#main');
    const header = main?.querySelector('header');
    if (!header) return null;
    const title = readName(header);
    if (!title) return null;
    const selected = document.querySelector('#pane-side [aria-selected="true"], #pane-side [aria-current="true"]');
    const raw = selected?.getAttribute('data-id') || selected?.querySelector('[data-id]')?.getAttribute('data-id');
    // Accept explicit conversation IDs only, never a row index or a display name.
    const chatId = raw && /^[\dA-Za-z:._+-]+@(?:c\.us|g\.us|lid)$/.test(raw) ? raw : null;
    const number = g.TradeCore.phone(title);
    return {platform: 'whatsapp', title, mountPoint: header.querySelector('[data-testid="conversation-info-header-chat-title"]')?.parentElement?.parentElement || header, identity: chatId ? 'chat:' + chatId : number ? 'phone:' + number : null,
      fingerprint: chatId || number || title, anchor: header, selected, presence:g.TradeBusiness.presence(header.querySelector('[data-testid="chat-subtitle"]')?.textContent)};
  }
  const messageId = value => {
    let hash=2166136261;
    for(let i=0;i<value.length;i++){hash^=value.charCodeAt(i);hash=Math.imul(hash,16777619);}
    return 'wa-'+(hash>>>0).toString(36);
  };
  function messages(){
    const nodes=[...new Set(document.querySelectorAll('#main [data-testid="selectable-text"], #main [data-testid="msg-text"], #main .copyable-text .selectable-text'))].filter(el=>!el.closest('header,footer,[contenteditable="true"]')&&el.getBoundingClientRect().height>0);
    const groups=new Map(),seenKeys=new Set(),items=[];
    for(const el of nodes){
      const bubble=el.closest('.message-in,.message-out,[data-testid="msg-container"]')||el.closest('[data-id]')||el.parentElement;
      if(!bubble)continue;
      if(!groups.has(bubble))groups.set(bubble,[]);groups.get(bubble).push(el);
    }
    for(const [bubble,elements] of groups){
      // A reply bubble contains the quoted text first and the new reply last.
      // Keep one copy of each candidate and take the final message body.
      const texts=[...new Set(elements.map(el=>el.textContent.trim().slice(0,2000)).filter(Boolean))],text=texts.at(-1);if(!text)continue;
      const idCarrier=bubble.getAttribute?.('data-id')?bubble:bubble.closest?.('[data-id]')||bubble.querySelector?.('[data-id]'),envelope=idCarrier||bubble;
      const dataId=idCarrier?.getAttribute?.('data-id')||'',stamp=envelope.querySelector?.('[data-pre-plain-text]')?.getAttribute('data-pre-plain-text')||'';
      const sentMarker=envelope.querySelector?.('[data-icon="msg-check"],[data-icon="msg-dblcheck"],[data-testid="msg-check"],[data-testid="msg-dblcheck"]');
      const explicitOut=bubble.classList?.contains('message-out')||/^true[_-]/i.test(dataId)||!!sentMarker,explicitIn=bubble.classList?.contains('message-in')||/^false[_-]/i.test(dataId);
      const box=bubble.getBoundingClientRect?.(),mainBox=document.querySelector?.('#main')?.getBoundingClientRect?.(),isRight=box&&mainBox&&(box.left+box.width/2>mainBox.left+mainBox.width/2);
      const role=explicitOut||(!explicitIn&&isRight)?'seller':'customer';
      const stable=dataId||stamp,key=stable?`${role}|${stable}|${text}`:'';
      if(key&&seenKeys.has(key))continue;if(key)seenKeys.add(key);
      items.push({id:messageId(stable?`${role}|${stable}|${text}`:`${role}|${items.length}|${text}`),role,text,element:bubble});
    }
    return items.slice(-60);
  }
  function messageTexts(){return messages().map(m=>m.text);}
  function applyTranslations(items,options={}){
    const byId=new Map(items.map(x=>[x.id,x.zh]));
    for(const m of messages()){
      const zh=byId.get(m.id);if(m.role!=='customer'||!zh||!m.element)continue;
      let line=m.element.querySelector(':scope [data-trade-translation]');
      if(!line){line=document.createElement('div');line.dataset.tradeTranslation='1';line.style.cssText='display:flex;align-items:flex-start;gap:6px;margin:6px 5px 2px;padding-top:6px;border-top:1px dashed color-mix(in srgb,#16a085 40%,transparent);color:#1a8f78;font-size:12px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere';const badge=document.createElement('span');badge.textContent='译';badge.style.cssText='flex:none;margin-top:1px;padding:0 4px;border-radius:3px;background:#16866f;color:#fff;font-size:10px;font-weight:700;line-height:16px';const text=document.createElement('span');text.dataset.tradeTranslationText='1';line.append(badge,text);m.element.append(line);}
      const text=line.querySelector('[data-trade-translation-text]');const dual=g.TradeCompanionDualTranslate;
      if(text&&dual){
        if(text.translation!==zh||text.original!==m.text){
          text.translation=zh;text.original=m.text;
          dual.renderBubbleControls(text,dual.createBubbleActionState(m.text,zh));
        }
      }else if(text&&text.textContent!==zh)text.textContent=zh;
      if(options.onRefine&&!line.querySelector('[data-trade-refine]')){const button=document.createElement('button');button.type='button';button.dataset.tradeRefine='1';button.textContent='AI 精译';button.title='仅精译这条消息，使用当前 AI 连接的额度';button.style.cssText='flex:none;border:0;background:transparent;color:inherit;font:inherit;font-size:10px;padding:1px 3px;cursor:pointer';button.addEventListener('click',async event=>{event.stopPropagation();button.disabled=true;button.textContent='精译中…';try{await options.onRefine(m);}finally{button.disabled=false;button.textContent='AI 精译';}});line.append(button);}
    }
  }
  async function fillComposer(text){
    const el=document.querySelector('#main footer [contenteditable="true"], #main [data-testid="conversation-compose-box-input"], #main footer textarea, #main footer input');
    if(!el)throw new Error('没有找到 WhatsApp 输入框。');
    const value=String(text??'');if(!value.trim())throw new Error('没有可填入的内容。');
    const normalize=value=>String(value).replace(/\r\n/g,'\n').replace(/\u00a0/g,' ').replace(/[\u200b\ufeff]/g,'').replace(/\n+$/,'');
    const read=()=>normalize('value' in el?el.value:(el.innerText??el.textContent));
    // A repeated click is a no-op, including after the user has refocused the editor.
    if(read()===normalize(value))return true;
    el.focus();
    if('value' in el){el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));}
    else{
      // Let the editor finish its focus update before changing its selection.
      await new Promise(resolve=>setTimeout(resolve,30));
      if(!el.isConnected||document.activeElement!==el)throw new Error('输入框已失去焦点，请重新点击填入。');
      // Select only this editor. insertText already emits the native input event;
      // dispatching another insertText event makes controlled editors insert twice.
      const selection=document.getSelection();if(!selection)throw new Error('无法选中输入框，请复制预览后手动粘贴。');
      const range=document.createRange();range.selectNodeContents(el);selection.removeAllRanges();selection.addRange(range);
      // Lexical reads selectionchange asynchronously. Wait for that state before
      // issuing the native edit command, otherwise it may use its previous caret.
      await new Promise(resolve=>setTimeout(resolve,30));
      if(!el.isConnected||document.activeElement!==el)throw new Error('输入框已失去焦点，请重新点击填入。');
      if(!document.execCommand('insertText',false,value))throw new Error('浏览器未完成填入，请复制预览后手动粘贴。');
    }
    await new Promise(resolve=>setTimeout(resolve,40));
    if(!el.isConnected||read()!==normalize(value))throw new Error('填入结果与预览不一致，请检查 WhatsApp 输入框。为避免重复，已停止追加。');
    return true;
  }
  function revealProfile(){document.querySelector('#main [data-testid="conversation-info-header"]')?.click();}
  function rows() { return [...document.querySelectorAll('#pane-side [role="row"], #pane-side [role="listitem"]')]; }
  function profileNumber(title) {
    const drawer = document.querySelector('[data-testid="chat-info-drawer"]');
    const name = drawer?.querySelector('[data-testid~="contact-info-subtitle"]')?.textContent?.trim();
    if (!drawer || name !== title) return null;
    const numbers = [...drawer.querySelectorAll('span')].filter(el => el.children.length === 0).map(el => g.TradeCore.phone(el.textContent)).filter(Boolean);
    return [...new Set(numbers)].length === 1 ? numbers[0] : null;
  }
  g.TradeAdapters = {whatsapp: {platform: 'whatsapp', host: 'web.whatsapp.com', context, rows, profileNumber, revealProfile, messages, messageTexts, applyTranslations, fillComposer},
    planned: ['telegram', 'facebook', 'vk', 'linkedin', 'instagram']};
})(globalThis);
