const BUILD_VERSION = "0.7.16";
const STYLES = ":host{all:initial;color-scheme:light;font-family:-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"Microsoft YaHei\",sans-serif;font-size:14px;line-height:1.5;--bg:#fff;--surface:#f5f7f6;--line:#dfe5e2;--text:#172420;--muted:#63716c;--green:#087a60;--deep:#0b4f42;--soft:#edf6f2;color:var(--text)}\n*{box-sizing:border-box}button,input,textarea{font:inherit}button{cursor:pointer;border:0;background:none;color:inherit}button:disabled{opacity:.55;cursor:wait}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--green);outline-offset:2px}.spacer{flex:1}.launcher{position:fixed;right:20px;top:76px;background:var(--green);border:1px solid var(--green);padding:8px 14px;border-radius:8px;color:#fff}.panel{position:fixed;right:16px;top:64px;width:380px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 132px);background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 42px #0003;overflow:hidden;display:flex;flex-direction:column}.panel.wide{width:430px}.top{display:flex;align-items:center;gap:10px;padding:11px 14px;border-bottom:1px solid var(--line);background:var(--bg)}.top>strong{font-size:14px;color:var(--deep)}.top nav{display:flex;gap:4px}.top nav button{font-size:12px}.nav-active{font-size:12px;font-weight:700;color:var(--green);padding:5px 7px;border-radius:5px;background:var(--soft)}.scroll{overflow:auto;overscroll-behavior:contain;padding:16px}.context{font-size:13px;color:var(--muted);margin-bottom:12px}.identity{display:flex;align-items:center;gap:10px;margin-bottom:4px}.identity>div{min-width:0;overflow-wrap:anywhere}.name{font-size:17px;font-weight:650}.muted{font-size:13px;color:var(--muted)}.badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 0}.stage{font-weight:600;color:var(--green);font-size:13px;padding:2px 0;margin-right:4px}.badge{font-size:12px;border-radius:4px;background:var(--surface);color:var(--muted);padding:2px 6px}.section{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}.section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px}.label{font-size:13px;font-weight:600}.link{font-size:13px;color:var(--green);padding:4px 0;white-space:nowrap}.link:hover{text-decoration:underline}.follow{font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere}.date{display:block;color:var(--muted);font-size:13px;margin-top:4px}.overdue{color:#c27727}.notes{font-size:13px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.7}.row{display:flex;justify-content:space-between;gap:8px;padding:8px 0;font-size:13px}.row>div:first-child{min-width:0;overflow-wrap:anywhere}.row+.row{border-top:1px solid var(--line)}.quote-actions{display:flex;align-items:center;gap:4px;flex-shrink:0}.quote-date{font-size:12px;color:var(--muted)}.icon{font-size:18px;width:26px;height:28px;border-radius:4px}.icon:hover{background:var(--surface)}.danger{color:var(--muted)}.danger:hover{color:#d76459}.foot{display:flex;gap:8px;padding:9px 16px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}.primary,.secondary{padding:8px 12px;border-radius:6px;font-size:13px}.primary{color:white;background:var(--green)}.primary:hover{background:#066c55}.secondary{border:1px solid var(--line);background:var(--bg)}.secondary:hover{background:var(--surface)}.full{width:100%}.actions{display:flex;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap}.field{display:block;font-size:13px;margin-bottom:12px}.field input,.field textarea,.search{display:block;width:100%;font-size:14px;background:var(--bg);color:var(--text);border:1px solid var(--line);border-radius:6px;padding:8px 10px;margin-top:5px}.field textarea{min-height:76px;resize:vertical}.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.grid .field{min-width:0}.search{margin-bottom:12px}.customer{display:flex;align-items:center;text-align:left;gap:10px;width:100%;padding:12px 0;border-bottom:1px solid var(--line)}.customer:hover{background:var(--surface)}.customer>span:first-child{min-width:0;overflow-wrap:anywhere}.empty{padding:10px 0 16px}.empty h3{font-size:15px;font-weight:600;margin:0 0 8px}.empty p{font-size:13px;color:var(--muted)}.notice{font-size:12px;color:var(--muted);line-height:1.6;margin:14px 0;padding:10px;background:var(--surface);border-radius:6px}.error{color:#ae3b32;background:#fff1ef;padding:10px;font-size:13px;margin-bottom:12px}.tiny{font-size:12px;color:var(--muted)}.title{font-size:15px;font-weight:600;margin-bottom:14px}.pill-inline{font-family:inherit;display:inline-flex;align-items:center;font-size:12px;line-height:20px;white-space:nowrap;background:var(--soft);color:var(--green);border:1px solid transparent;border-radius:5px;padding:3px 8px}.pill-inline:hover{border-color:var(--green)}.assistant-pill{font-weight:650}.hidden{display:none}\n:host([data-theme=\"dark\"]){color-scheme:dark;--bg:#20272b;--surface:#293237;--line:#3a444a;--text:#eef1f3;--muted:#abb5ba;--green:#63cba9;--soft:#253e35}:host([data-theme=\"dark\"]) .primary{color:#142b22}\n@media(max-width:600px){.panel,.panel.wide{right:8px;width:calc(100vw - 16px)}.pill-inline{padding:3px 5px}.top nav{display:none}}\n\n.detected{padding:10px 0;margin-bottom:10px;border-bottom:1px solid var(--line);font-size:13px}\n\n.header-tools{display:inline-flex;align-items:center;gap:6px}.presence{display:inline-block;width:7px;height:7px;border-radius:50%;background:#8a9499;flex-shrink:0}.presence.online{background:#26bc73}.presence.lastseen{background:#d4ad49}.presence.offline{background:#d46e63}.quote-entry{width:100%;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)}.quote-entry>span:first-child{min-width:0;overflow-wrap:anywhere}.quote-entry .muted{display:block;margin-top:3px}.quote-entry:hover{background:var(--surface)}.details{display:grid;grid-template-columns:80px 1fr;gap:10px;font-size:14px}.details dt{color:var(--muted)}.details dd{margin:0;overflow-wrap:anywhere}details{margin-top:15px}summary{cursor:pointer;color:var(--muted)}\n\n.filters{display:flex;gap:6px;margin-bottom:12px}.filter{font-size:13px;padding:7px 10px;border:1px solid var(--line);border-radius:5px}.filter.active{background:var(--soft);color:var(--green);border-color:var(--green)}.follow-preview{display:block;font-size:12px;margin-top:5px;white-space:normal}.customer{align-items:flex-start}.top{gap:10px}.top strong{white-space:nowrap}\n\n.grade{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;font-weight:800;font-size:12px;color:#fff;flex:none}.grade-a{background:#b83b47}.grade-b{background:#9b681d}.grade-c{background:#355c68}.assistant-head{display:flex;align-items:center;gap:10px;padding:1px 0 10px}.assistant-head>div:first-child{min-width:0}.assistant-head .compact{padding:5px 8px}.eyebrow{font-size:11px;color:var(--green);font-weight:700;letter-spacing:.08em;margin-bottom:2px}.score-line{display:flex;align-items:center;gap:8px;padding:9px 10px;background:var(--soft);border-radius:7px}.score-line span{font-size:12px;color:var(--muted)}.grade-set{display:flex;gap:3px}.grade-set button{width:22px;height:22px;border-radius:4px;font-size:11px;font-weight:700}.grade-set button.selected{background:var(--green);color:#fff}.chips{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 9px}.chip{padding:6px 9px;border:1px solid var(--line);border-radius:999px;font-size:12px;background:var(--bg)}.chip:hover,.chip.active{color:var(--green);border-color:var(--green);background:var(--soft)}.quick-phrases{display:flex;gap:7px;overflow:auto;padding-bottom:3px}.quick-phrases button{font-size:12px;white-space:nowrap;background:var(--surface);border-radius:6px;padding:7px 9px}.assistant-section{margin-top:15px}.last-message{border:1px solid var(--line);border-radius:7px;padding:9px 10px;margin-top:7px;font-size:13px}.translation{border-top:1px dashed var(--line);margin-top:7px;padding-top:6px;color:var(--green)}.translation span{display:inline-block;background:var(--green);color:#fff;font-size:10px;padding:1px 4px;border-radius:3px;margin-right:6px}.reply-card{position:relative;display:block;width:100%;text-align:left;border:1px solid var(--line);border-radius:8px;padding:10px 11px;margin-top:8px;background:var(--bg)}.reply-card:hover{border-color:var(--green);background:var(--soft)}.reply-card strong,.reply-card>span{display:block;white-space:normal}.reply-card strong{font-size:13px;margin:4px 0}.reply-card>span:not(.reply-label){font-size:12px;color:var(--muted)}.reply-label{font-size:11px;color:var(--green);font-weight:700}.reply-card em{position:absolute;right:9px;top:8px;font-style:normal;color:var(--green);font-size:11px}.hero{margin-top:14px;padding:11px}.composer{border-top:1px solid var(--line);margin-top:15px;padding-top:13px}.composer textarea{width:100%;min-height:82px;resize:vertical;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--text);padding:10px;line-height:1.6}.toolbar{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-top:8px}.target-preview{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--surface);padding:10px;border-radius:7px;margin-top:9px;font-size:13px}.target-preview .tiny{display:block;margin-bottom:4px}.phrase-group{margin-top:16px}.phrase-group>strong{font-size:12px;color:var(--muted)}.phrase-row{display:flex;align-items:center;border-bottom:1px solid var(--line);gap:7px}.phrase-row>button:first-child{text-align:left;flex:1;padding:10px 0;min-width:0}.phrase-row b,.phrase-row span{display:block}.phrase-row span{font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.danger-link{color:#b84d43;font-size:12px;padding:10px 0;margin-top:14px}\n.auto-toggle{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:999px;padding:4px 8px}.auto-toggle.on{color:var(--green);border-color:var(--green);background:var(--soft)}.language-line{margin-top:7px}\n.translation-control{display:flex;align-items:center;gap:8px;margin-top:14px;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--surface)}.translation-control>div:first-child{min-width:0}.translation-control strong{display:block;font-size:13px}.translation-control .compact{padding:5px 8px;white-space:nowrap}.success-note{margin-top:7px;color:var(--green)}\n.custom-select{position:relative;margin-top:5px}.custom-select>input[type=\"hidden\"]{display:none}.select-trigger{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:38px;padding:8px 10px;text-align:left;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--text)}.select-trigger:hover,.custom-select.open .select-trigger{border-color:var(--green)}.chevron{font-size:16px;color:var(--muted);line-height:1;transition:transform .15s}.custom-select.open .chevron{transform:rotate(180deg)}.select-menu{display:none;position:absolute;z-index:40;left:0;right:0;top:calc(100% + 5px);max-height:220px;overflow:auto;padding:5px;background:var(--bg);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 28px #0003}.custom-select.open .select-menu{display:block}.select-option{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:8px 9px;border-radius:5px;text-align:left;font-size:13px}.select-option:hover,.select-option:focus-visible{background:var(--surface)}.select-option.selected{color:var(--green);font-weight:650;background:var(--soft)}.check{font-weight:800}.grid .select-menu{min-width:170px}.grid>label:last-child .select-menu{left:auto;right:0}\n.credential-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid var(--line);border-radius:8px}.credential-card strong{font-size:13px}.credential-card .tiny{margin-top:3px}\n.panel>.top button{cursor:pointer}.message-pair,.reply-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border:1px solid var(--line);border-radius:8px;overflow:hidden;margin-top:8px;background:var(--bg)}.pair-side{min-width:0;padding:10px 11px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:1.6}.pair-side+.pair-side{border-left:1px solid var(--line)}.pair-side.translated{background:var(--soft);color:var(--text)}.pair-label{display:block;font-size:10px!important;line-height:1.4;color:var(--muted)!important;font-weight:700;letter-spacing:.04em;margin-bottom:5px}.reply-card .reply-pair{margin-top:7px}.reply-card .reply-pair .pair-side{display:block}.reply-card .reply-pair strong{font-size:13px;color:var(--text);margin:0}.reply-card .reply-pair .translated>span:last-child{color:var(--text);font-size:13px}.reply-card em{background:var(--bg);padding-left:5px}@media(max-width:520px){.message-pair,.reply-pair{grid-template-columns:1fr}.pair-side+.pair-side{border-left:0;border-top:1px solid var(--line)}}\n\n.polish-tools{margin-top:10px;padding:10px 0;border-bottom:1px solid var(--line)}.polish-tools .section-head{margin-bottom:7px;font-size:12px}.polish-styles{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.polish-styles .chip{padding:4px 8px}.polish-styles .secondary{margin-left:auto;padding:5px 12px}.polish-source{display:flex;gap:3px;padding:2px;background:var(--surface);border-radius:5px}.polish-source button{font-size:11px;padding:3px 6px;border-radius:4px}.polish-source .active{background:var(--soft);color:var(--green)}.polish-error{margin-top:9px;font-size:12px;color:#c56650}.polish-preview .tiny{margin-top:6px}.polish-preview .pair-side{max-height:210px;overflow:auto}.polish-preview .reply-pair{margin-top:10px}\n\n.translation-language{display:flex;gap:10px;align-items:flex-end;margin-top:10px}.translation-language>.field{flex:1;margin:0}.translation-language>.secondary{margin-bottom:0;white-space:nowrap}.translation-language+[data-translation-status]{margin-top:7px}.business-insights{margin-top:16px;padding:12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:13px}.business-insights p{margin:8px 0}.insight-label{font-size:11px;font-weight:650;color:var(--muted);margin-top:10px}.business-insights ul{margin:4px 0;padding-left:18px}.insight-facts details{margin-top:7px}.insight-facts summary{font-size:12px;color:var(--text)}.insight-facts summary span{color:var(--muted)}.next-step{margin-top:12px;padding-top:9px;border-top:1px solid var(--line)}\n.quote-expiry-badge{display:inline-block;padding:2px 6px;border-radius:6px}.quote-expiry-badge--red{color:#ad2119;background:#ffe6e3}.quote-expiry-badge--amber{color:#834300;background:#fff0cb}.quote-expiry-badge--green{color:#076749;background:#dbf6ea}\n:host([data-theme=\"dark\"]){--deep:#90e4c8}\n.panel>.top{cursor:grab;touch-action:none;user-select:none;padding:14px 16px}\n.panel>.top strong{font-size:17px}\n.dock-tabs{display:flex;gap:4px;flex-wrap:wrap;padding:8px 10px;border-bottom:1px solid var(--line)}\n.dock-tabs button{font-size:12px;padding:5px 7px;border-radius:6px}\n.dock-tabs button:hover,.dock-tabs .nav-active,.assistant-pill[aria-expanded=\"true\"]{background:var(--soft);color:var(--deep);font-weight:650}\n.panel>.scroll{flex:1;min-height:0}\n.translation-control,.translation-language{flex-wrap:wrap}\n.panel.dragging>.top{cursor:grabbing}\n.panel.wide{width:min(530px,calc(100vw - 24px))}\n.panel.wide{width:min(438px,calc(100vw - 24px));border-radius:16px;max-height:calc(100dvh - 84px)}\n.wide .top{padding:12px 18px 6px;border:0}\n.wide .top strong{font-size:16px}\n.wide .dock-tabs{padding:4px 12px 0;gap:0}\n.wide .dock-tabs button{padding:8px 7px;border-radius:0;color:var(--muted);font-size:12px}\n.wide .dock-tabs .nav-active{background:none;color:var(--green);box-shadow:inset 0 -2px var(--green)}\n.wide .scroll{padding:14px 18px}\n.reply-desk .who,.shortcuts,.switches{display:flex;align-items:center;gap:12px}\n.reply-desk .who strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}\n.reply-desk .link{font-size:12px;white-space:nowrap}\n.incoming{padding:0 0 0 12px;border-left:3px solid var(--green)}\n.incoming .last-message{border:0;padding:0;overflow:auto;max-height:64px;margin-top:3px;font-size:14px;color:var(--muted);overflow-wrap:anywhere}\n.write{margin:18px 0 8px}\n.write .who strong{font-size:16px}\n.write textarea{display:block;width:100%;min-height:96px;resize:vertical;padding:12px;margin-top:8px;background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:10px 10px 0 0;line-height:1.6}\n.write textarea::placeholder{color:var(--muted)}\n.shortcuts{background:var(--surface);border:1px solid var(--line);border-top:0;border-radius:0 0 10px 10px;padding:5px 10px;gap:10px;flex-wrap:wrap}\n.shortcuts button{color:var(--muted);padding:2px 0}\n.shortcuts button:hover{color:var(--green)}\n.write .toolbar{margin-top:12px}\n.write .toolbar button{height:39px;border-radius:9px}\n.write .toolbar .primary{flex:1;font-weight:650;font-size:14px}\n.write .toolbar .primary:hover{background:var(--green);filter:brightness(1.06)}\n.reply-desk [hidden]{display:none}\n.suggest{width:100%;padding:7px;color:var(--green);font-weight:600;font-size:13px}\n.suggestions{margin-bottom:10px}\n.reply-desk details{border-top:1px solid var(--line)}\n.reply-desk summary{list-style:none;cursor:pointer;padding:8px 0;font-weight:500;font-size:13px}\n.reply-desk summary::-webkit-details-marker{display:none}\n.reply-desk summary::after{content:'›';float:right;color:var(--muted);font-size:17px;line-height:18px}\n.reply-desk details[open]>summary::after{transform:rotate(90deg)}\n.reply-desk details[open]{padding-bottom:10px}\n.reply-desk details[open] .select-menu{top:auto;bottom:100%;max-height:165px}\n.reply-desk .translation-language{display:flex;flex-wrap:wrap;margin:0 0 12px}\n.reply-desk .translation-language .field{width:100%;flex:1 0 100%}\n.reply-desk [data-translation-status]:not(:empty){margin:5px 0 10px}\n.reply-desk .switches{flex-wrap:wrap}\n.reply-desk [aria-pressed=true]{color:var(--green);background:var(--soft)}\n.wide .foot{padding:5px 16px;font-size:11px}\n.wide .scroll{padding-bottom:6px}\n.wide .reply-desk details:not([open]){margin:0}\n.labels,.mb-strip,.mb-stages{display:flex;align-items:center;gap:5px}\n.labels{flex-wrap:wrap;margin:8px 0}\n.labels button[aria-pressed=true],.mb-strip button[aria-pressed=true]{color:var(--green);background:var(--soft);font-weight:600}\n.mb-strip{background:var(--bg);padding:4px 8px;font-size:12px;color:var(--muted);white-space:nowrap}\n.mb-strip button{padding:5px 7px;border-radius:6px}\n.mb-strip button:hover{background:var(--surface);color:var(--green)}\n.mb-stages{flex:1;min-width:0;overflow:auto}\n.write details[data-tools=templates]{padding:10px;background:var(--surface);border-radius:10px}\n.mb-strip{position:relative;z-index:4}\n.mb-menu{position:absolute;bottom:100%;right:8px;width:min(330px,95%);max-height:min(48vh,360px);overflow:auto;background:var(--bg);color:var(--text);border:1px solid var(--line);padding:12px;border-radius:12px;box-shadow:0 6px 30px #0003}\n.mb-menu>button{display:block;width:100%;text-align:left}\n.mb-menu>button span{display:block;overflow:hidden;text-overflow:ellipsis;color:var(--muted)}\n";
(function () {
  'use strict';
  if (document.getElementById('trade-companion-root')) return;
  const E = globalThis.TradeEnrichment, B=globalThis.TradeBusiness, P0=globalThis.TradeP0UI;
  const dual=globalThis.TradeCompanionDualTranslate,voice=globalThis.TradeCompanionVoiceNote,expiry=globalThis.TradeCompanionQuoteExpiry;

  let quoteId=null,quoteDraft=null,scanResults=[],browsingId=null,phraseEditId=null;
  let filters={query:'',stage:'',tag:'',onlyDue:false};
  const C = globalThis.TradeCore, adapter = globalThis.TradeAdapters.whatsapp;
  const KEY = 'trade-companion-v1', TRANSLATION_KEY='trade-companion-translations-v1';
  let db, ctx = null, epoch = 0, manualId = null, opened = false, view = 'card', editId = null;
  let rowPhones = new WeakMap(), detectionEpoch=null;
  let mountedHeader = null, inlineHost = null, saveError = '', destroyed = false, busy = false, aiConfig={hasKey:false,providerName:'',model:'',mode:'none',verifiedAt:0},autoBusy=false,autoTimer=null;
  let translationStore={autoTranslate:false,chats:{}};
  const T=globalThis.TradeTranslation,translator=T.createClient();
  let translationNotice='',translationBusy=false;
  let assistantState={loading:false,result:null,draftZh:'',draftTarget:'',filled:false,error:'',autoTranslate:false};
  let draftRevision=0,polishState={style:'natural',source:'draft',loading:false,preview:null,undo:null,error:''};
  const host = document.createElement('div'); host.id = 'trade-companion-root';host.dataset.version=BUILD_VERSION;
  host.style.cssText = 'position:relative;z-index:2147483000';
  document.documentElement.appendChild(host);
  const root = host.attachShadow({mode:'open'});
  const sheet = document.createElement('style'); sheet.textContent = STYLES; root.append(sheet);
  const ui = document.createElement('div'); root.append(ui);
  const p0 = P0?.createController({
    getPhrases: () => db?.phrases || [],
    onInsertFx: text => {
      draftChanged();
      assistantState.draftZh = [assistantState.draftZh, text].filter(Boolean).join(' ');
      assistantState.draftTarget = '';
      if (view === 'assistant') {
        const box = root.querySelector('[data-draft-zh]');
        if (box) box.value = assistantState.draftZh;
        updateComposerTools();
      }
    }
  }) || null;
  function syncP0() {
    if (!p0 || !db) return;
    const c = chatCustomer(), inf = E?.infer(c?.phone) || inference();
    const phone = c?.phone || (ctx?.identity?.startsWith('phone:') ? ctx.identity.slice(6) : '') || C.phone(ctx?.title) || '';
    const lang = customerLanguage();
    p0.syncContext({
      chatKey: ctx ? `${db.account}|${ctx.platform}|${ctx.fingerprint}|${epoch}` : '',
      countryCode: inf?.countryCode || '',
      phone,
      language: lang !== 'auto' ? lang : (inf?.defaultLang || '')
    });
  }
  const escape = s => String(s ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const e = escape;
  const chatCustomer=()=>db.customers[manualId || C.bindingFor(db,ctx)]||null;
  const currentId = () => browsingId || manualId || C.bindingFor(db,ctx);
  const current = () => db.customers[currentId()] || null;
  const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const b = (action,text,cls='link') => `<button type="button" class="${cls}" aria-label="${({settings:'设置',close:'关闭助手',edit:'编辑客户'})[action] || text}" data-action="${action}">${text}</button>`;
  const flash = msg => {saveError=msg; const target=root.querySelector('[data-feedback]'); if(target) target.innerHTML=`<div class="error" role="alert">${e(msg)}</div>`;};
  async function persist(next) {
    await chrome.storage.local.set({[KEY]:next}); db=next; saveError='';
  }
  const translationScope=()=>ctx?`${db.account}|${ctx.platform}|${ctx.fingerprint}`:'';
  const cachedTranslations=()=>Object.entries(translationStore.chats[translationScope()]?.items||{}).map(([id,zh])=>({id,zh}));
  function latestMessage(items){
    const last=adapter.messages().findLast(m=>m.role==='customer');
    return items.find(item=>item.id===last?.id)?.zh||last?.text||'暂无客户文字消息，可以直接写回复。';
  }
  function applyCachedTranslations(){
    if(!ctx)return;
    const items=cachedTranslations();
    adapter.applyTranslations(items,{onRefine:refineMessage});
    const preview=root.querySelector('.last-message');
    if(!preview)return;
    const text=latestMessage(items);
    if(preview.textContent!==text)preview.textContent=text;
  }
  async function refineMessage(message){
    if(!message)return;const started=epoch;translationStatus('AI 精译中 · 使用当前 AI 连接…');
    try{const result=await aiCall('translate',{text:message.text,targetLanguage:'zh',context:adapter.messages().slice(-6).map(({role,text})=>({role,text}))});if(started!==epoch)return;await rememberTranslations([{id:message.id,zh:result.text}]);translationStatus('AI 精译已更新到消息气泡，请核对专业术语。');}catch(error){if(started===epoch){translationStatus(error.message);flash(error.message);}}
  }
  async function rememberTranslations(items){
    const scope=translationScope();if(!scope||!items?.length)return;
    const current=translationStore.chats[scope]?.items||{},merged={...current};for(const item of items)if(item?.id&&item?.zh)merged[item.id]=item.zh;
    const recent=Object.fromEntries(Object.entries(merged).slice(-250));translationStore.chats[scope]={...translationStore.chats[scope],updatedAt:Date.now(),items:recent};
    const chats=Object.entries(translationStore.chats).sort((a,b)=>(b[1].updatedAt||0)-(a[1].updatedAt||0)).slice(0,50);
    translationStore.chats=Object.fromEntries(chats);await chrome.storage.local.set({[TRANSLATION_KEY]:translationStore});applyCachedTranslations();
  }
  const customerLanguage=()=>translationStore.chats[translationScope()]?.language||'auto';
  function translationStatus(text){translationNotice=text;const node=root.querySelector('[data-translation-status]');if(node)node.textContent=text;}
  async function saveCustomerLanguage(language){const scope=translationScope();if(!scope)return;translationStore.chats[scope]={...translationStore.chats[scope],language,items:{},updatedAt:Date.now()};await chrome.storage.local.set({[TRANSLATION_KEY]:translationStore});}
  async function replyLanguage(){
    const chosen=customerLanguage();if(chosen!=='auto')return chosen;
    const texts=adapter.messages().filter(m=>m.role==='customer').slice(-8).map(m=>m.text).join('\n');
    return translator.detect(texts,translationStatus);
  }
  async function freeTranslate(text,target){return translator.translate(text,'auto',target,translationStatus);}
  function businessInsights(r){return `<section class="business-insights"><div class="section-head"><strong>客户情况</strong>${assistantState.loading?'<span role="status">正在重新分析…</span>':b('analyze','重新分析')}</div><p>${e(r.summary)}</p>${r.facts?.length?`<div class="insight-facts">${r.facts.map(f=>`<details><summary><span>${e(f.field)}</span> ${e(f.value)}</summary><div class="tiny">原文：${e(f.evidence)}</div></details>`).join('')}</div>`:''}${r.missing?.length?`<div class="insight-label">需要问清</div><ul>${r.missing.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}${r.risks?.length?`<div class="insight-label">沟通注意</div><ul>${r.risks.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:''}<div class="next-step"><span class="tiny">建议下一步</span><div>${e(r.grade?.nextAction||'先澄清客户需求')}</div></div><div class="toolbar">${r.saved?'<span class="tiny">已存入客户备注</span>':chatCustomer()?b('save-insights','核对并存档','secondary'):b('list','关联客户后可保存','secondary')}</div></section>`;}
  async function aiCall(task,payload){
    const response=await chrome.runtime.sendMessage({type:'trade-ai-call',task,payload});
    if(!response?.ok)throw new Error(response?.error||'AI 请求失败。');aiConfig.hasKey=true;return response.data;
  }
  async function refreshAiStatus(){const response=await chrome.runtime.sendMessage({type:'trade-ai-config-status'});if(response?.ok)aiConfig=response.data;return response;}
  function reviewFacts(){
    return `<h3>核对客户资料 · ${e(chatCustomer()?.name)}</h3><p class="tiny">确认后追加到客户备注并更新自动评级，保留手动评级。</p><form data-form="facts" data-epoch="${epoch}" data-id="${e(chatCustomer()?.id)}"><label class="field">提取内容<textarea name="facts" required rows="8">${e(assistantState.pendingNotes)}</textarea></label><div class="actions"><button class="primary" type="submit">确认存档</button>${b('assistant','取消')}</div></form>`;
  }
  function transition(next='card') { view=next; saveError=''; render(); }
  function info() {
    return `<div class="context">当前聊天 · ${e(ctx?.title || '未选择')}</div>`;
  }
  function card() {
    const c=current();
    if(!ctx&&!c) return `<div class="empty"><h3>先打开一个聊天</h3><p>在联系人姓名旁打开客户资料。</p>${b('list','查看已存客户','secondary')}</div>`;
    if(!c) return `${info()}${detectedInfo()}<div class="empty"><h3>还没有关联客户</h3><div class="actions">${b('new','新建客户','primary')}${b('list','选择已有客户','secondary')}</div></div>${identityNotice()}`;
    const inferred=E?.infer(c.phone)||inference(),displayCountry=c.country||inferred?.country||'',displayZone=c.timezone||inferred?.timezone;
    const t=C.timeAt(displayZone);
    return `${browsingId?'<div class="context">查看已存客户资料 · 当前聊天未改变</div>':''}<div class="identity"><div><div class="name">${e(c.name)}</div>${c.company?`<div class="muted">${e(c.company)}</div>`:''}</div><span class="spacer"></span>${b('edit','编辑资料')}</div>
      ${displayCountry||t?`<div class="muted">${e(displayCountry)}${t?` · 当地 ${e(t.text)}`:''}${!c.country&&inferred?' · 按号码推断':''}</div>`:''}
      ${classification(c)}<div class="badges">${gradeBadge(c)}${c.tags.filter(t=>!C.labels(db,'types').includes(t)).map(t=>`<span class="badge">${e(t)}</span>`).join('')}</div>
      <section class="section"><div class="section-head"><span class="label">下次跟进</span>${b('follow',c.nextAction?'编辑':'添加')}</div><div class="follow">${e(c.nextAction || '未安排')}${c.followDate?`<span class="date ${c.followDate<today()?'overdue':''}">${c.followDate<today()?'已逾期 · ':''}${e(c.followDate)}</span>`:''}</div>${c.nextAction?b('done','标记完成'):''}</section>
      <section class="section"><div class="section-head"><span class="label">备注</span>${b('note',c.notes?'编辑':'添加')}</div><div class="notes ${c.notes?'':'muted'}">${e(c.notes || '暂无备注')}</div></section>
      <section class="section"><div class="section-head"><span class="label">报价记录 · ${c.quotes.length}</span>${b('quotes','查看 / 添加')}</div>${quoteRows()}</section>
      <div data-p0-fx-slot></div>
      ${browsingId?`<div class="actions">${b('dashboard','返回客户列表','secondary')}${b('current-chat','当前聊天')}</div>`:`${identityNotice()}<div class="actions">${b('list','更换客户','secondary')}${b('unlink','解除关联')}</div>`}`;
  }
  function identityNotice(){if(browsingId)return ''; if(ctx?.identity&&manualId&&!C.bindingFor(db,ctx))return `<div class="notice">已识别号码。${b('save-binding','保存关联','secondary')}</div>`;return ctx&&!ctx.identity?`<div class="notice">${b('detect','读取联系人号码','secondary')}<div style="margin-top:6px">从联系人信息读取，避免按姓名关联错客户。</div></div>`:'';}
  function inference(){if(browsingId)return E?.infer(current()?.phone);return E?.infer(ctx?.identity?.startsWith('phone:')?ctx.identity.slice(6):'');}
  function detectedInfo(){const i=inference();return i?`<div class="detected"><strong>${e(i.country)}</strong>${i.timezone?` · ${e(C.timeAt(i.timezone)?.text)}`:' · 时区待确认'}<div class="tiny">按号码推断 · 可在资料中修改</div></div>`:'';}
  function followForm(){const c=current();if(!c)return card();return `<div class="title">下次跟进 · ${e(c.name)}</div><form data-form="follow" data-epoch="${epoch}" data-id="${e(c.id)}">${input('nextAction','跟进内容',c.nextAction,'text','required maxlength="500"')}${input('followDate','跟进日期',c.followDate,'date')}<div class="actions"><button class="primary" type="submit">保存跟进</button>${b('back','取消','secondary')}</div></form>`;}
  function noteForm(){const c=current();if(!c)return card();return `<div class="title">备注 · ${e(c.name)}</div><form data-form="note" data-epoch="${epoch}" data-id="${e(c.id)}"><label class="field">客户备注<textarea name="notes" maxlength="5000">${e(c.notes)}</textarea></label><div class="actions"><button class="primary" type="submit">保存备注</button>${b('back','取消','secondary')}</div></form>`;}
  const gradeBadge=c=>c?.grade?`<span class="grade grade-${c.grade.toLowerCase()}" title="${e(c.gradeReason||'客户分级')}">${e(c.grade)}</span>`:'';
  const stages=()=>C.labels(db,'stages');
  let labelKey='stages',labelOld='';
  function taxonomy(){
    const options=C.labels(db,labelKey);
    return `<div class="title">自定义客户分类</div>
      <p class="tiny">本机客户库共用。阶段单选，类型多选。改名同步更新已有客户。</p>
      <div class="toolbar">${['stages','types'].map(k=>`<button data-group="${k}" class="${k===labelKey?'primary':'secondary'}">${k==='stages'?'客户阶段':'客户类型'}</button>`).join('')}</div>
      <div class="chips">${options.map(t=>`<button data-rename="${e(t)}" class="chip ${t===labelOld?'active':''}">${e(t)} · 编辑</button>`).join('')}</div>
      <form data-form="taxonomy" data-epoch="${epoch}">${input('label',labelOld?'改名':'新增名称',labelOld,'text','required maxlength="20"')}
      <div class="toolbar"><button type="submit" class="primary">${labelOld?'保存改名':'添加'}</button>${labelOld?b('remove-label','删除')+b('reset-label','取消') :''}${b('assistant','完成')}</div></form>`;
  }
  function classification(c){
    const button=(label,kind,on)=>`<button type="button" class="chip" data-${kind}="${e(label)}" aria-pressed="${on}">${on?'✓ ':''}${e(label)}</button>`;
    return `<div class="section-head"><strong>客户阶段</strong>${b('taxonomy','自定义')}</div>
      <div class="labels">${stages().map(t=>button(t,'phase',c?.stage===t)).join('')}</div>
      <div class="tiny">客户类型 · 可多选</div><div class="labels">${C.labels(db,'types').map(t=>button(t,'type',!!c?.tags.includes(t))).join('')}</div>`;
  }
  async function classify(phase,type){
    const started=epoch,next=structuredClone(db);
    let c=next.customers[currentId()];
    if(!c){
      if(!ctx?.identity){transition('list');flash('请先关联客户，避免同名会话混淆。');return;}
      c=C.makeCustomer({name:ctx.title,phone:C.phone(ctx.title)||''},null,stages());
      next.customers[c.id]=c;next.bindings[C.bindingKey(db.account,ctx.platform,ctx.identity)]=c.id;
    }
    if(phase&&stages().includes(phase))c.stage=phase;
    if(type&&C.labels(db,'types').includes(type)){
      if(!c.tags.includes(type)&&c.tags.length>=12)throw Error('最多选择 12 个标签');
      c.tags=c.tags.includes(type)?c.tags.filter(t=>t!==type):[...c.tags,type];
    }
    c.updatedAt=new Date().toISOString();await persist(next);
    if(started===epoch){render();updateRows();}
  }
  let shortcuts,filterHost;
  function recentPhrases(){
    return db.phrases.length?[...db.phrases].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).slice(0,6):starters;
  }
  function usePhrase(p){
    if(!p)return;
    if(assistantState.draftZh.trim()&&assistantState.draftZh!==p.zh&&!confirm('替换当前中文草稿？'))return;
    draftChanged();assistantState.draftZh=p.zh;
    assistantState.draftTarget=p.target||'';transition('assistant');
    root.querySelector('[data-draft-zh]')?.focus();
  }
  function hideMenu(){shortcuts?.shadowRoot.querySelector('.mb-menu')?.remove();}
  document.addEventListener('pointerdown',ev=>{if(!ev.composedPath().includes(shortcuts))hideMenu();});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hideMenu();});

  function mountShortcuts(){
    const footer=document.querySelector('#main footer'),side=document.querySelector('#side header,#side [data-testid="chatlist-header"]')||document.querySelector('#side');
    function mount(parent,attr,click){
      const el=document.createElement('div');el.setAttribute(attr,'');
      const sr=el.attachShadow({mode:'open'}),style=document.createElement('style'),wrap=document.createElement('div');
      style.textContent=STYLES;sr.append(style,wrap);wrap.className='mb-strip';wrap.onclick=click;
      parent.append(el);return el;
    }
    if(!ctx||!footer){shortcuts?.remove();shortcuts=null;}
    else{
      if(shortcuts?.parentElement!==footer.parentElement){
        shortcuts?.remove();
        shortcuts=mount(footer.parentElement,'data-mb-strip',async ev=>{
          const el=ev.target.closest('button');if(!ev.isTrusted||!el||busy)return;
          const start=epoch;refreshContext();if(epoch!==start||!el.isConnected)return;
          if(el.dataset.action==='open-templates'){
            if(shortcuts.shadowRoot.querySelector('.mb-menu')){hideMenu();return;}
            const menu=document.createElement('div');menu.className='mb-menu';menu.dataset.epoch=epoch;
            menu.innerHTML=`<div class="section-head"><strong>常用话术</strong>${b('add-template','＋ 新增')}</div>${recentPhrases().map((p,i)=>`<button data-pick="${e(p.id||'starter-'+i)}"><strong>${e(p.title)}</strong><span>${e(p.zh)}</span></button>`).join('')}${b('manage-templates','管理话术库')}`;
            el.parentElement.append(menu);return;
          }
          const menu=el.closest('.mb-menu');hideMenu();
          if(menu&&Number(menu.dataset.epoch)!==epoch)return;
          browsingId=null;
          if(el.dataset.pick){
            opened=true;usePhrase(db.phrases.find(p=>p.id===el.dataset.pick)||starters[Number(el.dataset.pick.split('-')[1])]);return;
          }
          if(el.dataset.phase){
            if(view==='dashboard'||view==='card'||view==='taxonomy')view='assistant';
            busy=true;
            try{await classify(el.dataset.phase);if(!chatCustomer()){opened=true;render();}}
            catch(err){opened=true;render();flash(err.message);}finally{busy=false;}
          }else{
            opened=true;
            if(el.dataset.action==='add-template'){phraseEditId=null;transition('phraseForm');return;}
            if(el.dataset.action==='manage-templates'){transition('phrases');return;}
            if(el.dataset.action==='native-translate'){
              const field=footer.querySelector('[contenteditable="true"],textarea');
              const draft=(field?.value||field?.innerText||'').trim();
              if(draft){
                if(assistantState.draftZh&&assistantState.draftZh!==draft&&!confirm('用 WhatsApp 输入框文字替换助手草稿？'))return;
                draftChanged();assistantState.draftZh=draft;assistantState.draftTarget='';
              }
              transition('assistant');
              if(draft)root.querySelector('[data-action="translate-draft"]')?.click();
              else root.querySelector('[data-draft-zh]')?.focus();
              return;
            }
            transition('assistant');
            if(el.dataset.action==='analysis')root.querySelector('.suggestions')?.scrollIntoView?.({block:'nearest'});
          }
        });
        footer.before(shortcuts);
      }
      shortcuts.dataset.theme=host.dataset.theme;
      const c=chatCustomer(),wrap=shortcuts.shadowRoot.lastChild;
      const html=`<div class="mb-stages">${[...new Set([c?.stage,...stages()])].filter(Boolean).map(t=>`<button data-phase="${e(t)}" aria-pressed="${c?.stage===t}">${e(t)}</button>`).join('')}</div>${b('native-translate','免费翻译')}${b('open-templates','话术 ↑')}${b('analysis','✦ AI 助手')}`;
      if(wrap.markup!==html){wrap.markup=html;wrap.innerHTML=html;}
    }
    if(side&&filterHost?.parentElement!==side){
      filterHost?.remove();filterHost=mount(side,'data-mb-filter',ev=>{
        if(!ev.target.closest('button'))return;
        browsingId=null;opened=true;transition('dashboard');
      });
      if(side.id==='side')side.prepend(filterHost);
      filterHost.shadowRoot.lastChild.innerHTML=b('filter-customers','筛客户');
    }
    if(filterHost)filterHost.dataset.theme=host.dataset.theme;
  }
  function dashboardRows(){const rows=B.customers(Object.values(db.customers),{...filters,today:today()});return rows.length?rows.map(c=>`<button class="customer" data-open-customer="${e(c.id)}">${gradeBadge(c)}<span><strong>${e(c.name)}</strong><span class="muted" style="display:block">${e([c.company,c.country].filter(Boolean).join(' · '))}</span>${c.nextAction?`<span class="follow-preview ${B.due(c,today())?'overdue':''}">${e(c.followDate||'未定日期')} · ${e(c.nextAction)}</span>`:''}</span><span class="spacer"></span><span class="badge">${e(c.stage)}</span></button>`).join(''):'<div class="empty muted">没有符合条件的客户</div>';}
  function dashboard(){const tags=[...new Set(Object.values(db.customers).flatMap(c=>c.tags))].sort();return `<div class="tiny">仅筛选贸伴已存客户，不改变 WhatsApp 会话列表</div><div class="filters"><button class="filter ${!filters.onlyDue?'active':''}" data-due="all">全部客户</button><button class="filter ${filters.onlyDue?'active':''}" data-due="due">今天需跟进 ${Object.values(db.customers).filter(c=>B.due(c,today())).length}</button></div><input class="search" aria-label="搜索已存客户" data-dashboard-search value="${e(filters.query)}" placeholder="姓名、公司、国家、标签"><div class="grid">${dropdown('', '阶段', filters.stage, [['','全部阶段'],...stages().map(v=>[v,v])], {filter:'stage'})}${dropdown('', '标签', filters.tag, [['','全部标签'],...tags.map(v=>[v,v])], {filter:'tag'})}</div><div data-dashboard-results>${dashboardRows()}</div>`;}
  function customerList(query='') {
    const rows=Object.values(db.customers).filter(c=>(c.name+' '+c.company+' '+c.country+' '+c.phone).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
    return rows.length?rows.map(c=>`<button type="button" class="customer" data-customer="${e(c.id)}">${gradeBadge(c)}<span><strong>${e(c.name)}</strong><span class="muted" style="display:block">${e([c.company,c.country].filter(Boolean).join(' · '))}</span></span><span class="spacer"></span><span class="badge">${e(c.stage)}</span></button>`).join(''):'<div class="empty muted">暂无匹配客户</div>';
  }
  function list(){return `${detectedInfo()}<div class="section-head"><div class="title" style="margin:0">关联客户</div>${b('new','新建客户')}</div><input class="search" aria-label="搜索客户" placeholder="搜索姓名、公司、国家或电话…" data-search><div data-results>${customerList()}</div>${identityNotice()}<div class="actions">${b('back','返回','secondary')}</div>`;}
  const input=(name,label,value='',type='text',attrs='')=>`<label class="field">${label}<input name="${name}" type="${type}" value="${e(value)}" ${attrs}></label>`;
  function dropdown(name,label,value,options,meta={}){
    const rows=options.map(option=>Array.isArray(option)?{value:String(option[0]),label:String(option[1])}:{value:String(option),label:String(option)});
    const selected=rows.find(option=>option.value===String(value??''))||rows[0]||{value:'',label:'请选择'};
    return `<label class="field">${e(label)}<div class="custom-select" data-custom-select ${meta.filter?`data-filter-select="${e(meta.filter)}"`:''}><input type="hidden" ${name?`name="${e(name)}"`:''} value="${e(selected.value)}"><button type="button" class="select-trigger" data-select-trigger aria-haspopup="listbox" aria-expanded="false"><span data-select-label>${e(selected.label)}</span><span class="chevron" aria-hidden="true">⌄</span></button><div class="select-menu" role="listbox">${rows.map(option=>`<button type="button" role="option" aria-selected="${option.value===selected.value}" class="select-option ${option.value===selected.value?'selected':''}" data-select-value="${e(option.value)}" data-select-text="${e(option.label)}"><span>${e(option.label)}</span>${option.value===selected.value?'<span class="check">✓</span>':''}</button>`).join('')}</div></div></label>`;
  }
  function editor(){
    const inferred=inference();
    const c=db.customers[editId] || {name:ctx?.title || '',phone:ctx?.identity?.startsWith('phone:')?ctx.identity.slice(6):'',country:inferred?.country||'',timezone:inferred?.timezone||'',tags:[]};
    const zones=[...new Set([c.timezone,...(E?.infer(c.phone)?.zones||[]),'Africa/Nairobi','Africa/Algiers','Europe/Moscow','Europe/Kyiv','Europe/London','Europe/Berlin','Asia/Shanghai','Asia/Dubai','Asia/Manila','Asia/Kolkata','America/New_York','America/Los_Angeles','America/Sao_Paulo','Australia/Sydney'].filter(Boolean))];
    return `<div class="title">${editId?'编辑客户':'新建客户'}</div><form data-form="customer" data-epoch="${epoch}" data-id="${e(editId || '')}">
      ${!editId&&inferred?'<div class="tiny">国家按号码推断，请确认客户实际所在地。</div>':''}${input('name','客户姓名 *',c.name,'text','required maxlength="100"')}${input('company','公司',c.company,'text','maxlength="180"')}
      <div class="grid">${input('country','国家 / 地区',c.country)}${input('phone','电话',c.phone)}</div>
      ${dropdown('timezone','时区（用于当地时间）',c.timezone,[['','未设置'],...zones.map(z=>[z,z])])}
      ${dropdown('stage','客户阶段',c.stage||stages()[0],stages())}
      <div class="grid">${dropdown('grade','客户等级',c.grade||'',[['','未分级'],['A','A · 高意向'],['B','B · 需培育'],['C','C · 待观察']])}${dropdown('gradeMode','分级方式',c.gradeMode||'auto',[['auto','AI 自动'],['manual','手动锁定']])}</div>
      ${input('customerType','客户类型',c.customerType,'text','maxlength="100" placeholder="批发商、终端客户、集成商"')}${input('inquiryStatus','询盘 / 跟进情况',c.inquiryStatus,'text','maxlength="200" placeholder="新询盘、待确认型号、等客户回复"')}
      ${input('tags','标签（用逗号分隔）',(c.tags||[]).join(', '),'text','maxlength="200" placeholder="PLC, OEM, 采购负责人"')}
      <label class="field">客户备注<textarea name="notes" maxlength="5000" placeholder="产品偏好、沟通习惯、重要背景">${e(c.notes)}</textarea></label>
      ${input('nextAction','下一步行动',c.nextAction,'text','maxlength="500" placeholder="询问项目数量和目标交期"')}${input('followDate','跟进日期',c.followDate,'date')}
      <div class="actions"><button class="primary" type="submit">保存${!editId&&ctx?'并关联':''}</button>${b('back','取消','secondary')}</div></form>`;
  }
  function stageForm(){return `<div class="title">客户阶段</div><form data-form="stage" data-epoch="${epoch}" data-id="${e(currentId())}">${dropdown('stage','阶段',current()?.stage||stages()[0],stages())}<div class="actions"><button class="primary" type="submit">保存阶段</button>${b('back','取消','secondary')}</div></form>`;}
  function quoteRows(){const c=current();return c?.quotes.length?expiry.sortQuotesByUrgency(c.quotes.slice().sort((a,b)=>b.date.localeCompare(a.date)),today()).map(q=>`<button class="quote-entry" data-quote-id="${e(q.id)}"><span><strong>${e(q.number)}</strong><span class="muted">${e(q.model||q.note||'查看明细')}</span></span><span class="quote-date">${q.expiresAt||q.validDays?expiry.renderQuoteExpiryBadge(q,today()):''} ${e(q.date)} ›</span></button>`).join(''):'<div class="muted">暂无报价</div>';}
  function quotes(){if(!current())return card();return `<div class="section-head"><strong>报价记录 · ${current().quotes.length}</strong>${b('quote','添加报价')}</div>${!browsingId?b('scan','从当前聊天识别','secondary'):''}${quoteRows()}`;}
  function quoteDetail(){const q=current()?.quotes.find(q=>q.id===quoteId);if(!q)return quotes();return `<div class="section-head"><strong>${e(q.number)}</strong>${b('quote-edit','编辑')}</div><dl class="details"><dt>日期</dt><dd>${e(q.date)}</dd><dt>型号</dt><dd>${e(q.model||'未填写')}</dd><dt>数量</dt><dd>${e(q.quantity||'未填写')}</dd><dt>报价金额</dt><dd>${q.amount?e(q.currency+' '+q.amount):'未填写'}</dd></dl>${q.note?`<div class="notes">${e(q.note)}</div>`:''}${q.sourceText?`<details><summary>识别来源</summary><div class="notes">${e(q.sourceText)}</div></details>`:''}<div class="actions">${b('quotes','返回报价列表','secondary')}<button class="link" data-delete-quote="${e(q.id)}">删除记录</button></div>`;}
  function scan(){return `<div class="title">从当前聊天识别报价</div><p class="muted">仅检查已加载的文字消息。识别结果需确认后保存，附件内容尚不解析。</p>${scanResults.length?scanResults.map((q,i)=>`<div class="section"><div class="notes">${e(q.sourceText)}</div><button class="secondary" data-candidate="${i}">核对并保存</button></div>`).join(''):'<div class="empty">没有找到报价单号或带币种的金额。</div>'}<div class="actions">${b('quotes','返回','secondary')}</div>`;}
  function quoteForm(){const q=quoteDraft||{};return `<div class="title">${quoteId?'编辑报价':'添加报价记录'}</div><form data-form="quote" data-epoch="${epoch}" data-id="${e(currentId())}">${input('number','报价单号 *',q.number,'text','required maxlength="100"')}${input('date','报价日期 *',q.date||today(),'date','required')}${input('expiresAt','有效期至（可选）',q.expiresAt,'date')}${input('model','产品型号',q.model,'text','maxlength="300" placeholder="例如 6ES7 352-1AH02-0AE0"')}<div class="grid">${input('quantity','数量',q.quantity,'number','min="0.001" step="any"')}${input('amount','报价总金额',q.amount,'number','min="0" step="0.01"')}</div>${dropdown('currency','币种',q.currency||'USD',['USD','EUR','GBP','CNY','RMB','KES','RUB','AED'])}${input('note','备注（交期、付款等）',q.note,'text','maxlength="1000"')}${q.sourceText?'<div class="notice">信息来自聊天文字，请核对型号、数量和总金额。</div>':''}<div class="actions"><button class="primary" type="submit">保存记录</button>${b('quotes','取消','secondary')}</div></form>`;}

  const categories=['开场破冰','需求筛选','建立信任','报价促单','跟进催单','常见问答'];
  const starters=[{title:'询问需求',category:'开场破冰',zh:'你好，很高兴认识你。请问你目前在找哪类产品？'},{title:'报价前确认',category:'需求筛选',zh:'为了准确报价，请发我型号、数量和收货国家或邮编。'},{title:'说明报价方式',category:'报价促单',zh:'我可以把产品价、运费和预计交期分别列清楚，方便你比较。'}];
  function draftChanged(){draftRevision++;assistantState.filled=false;polishState.preview=null;polishState.undo=null;polishState.error='';}
  function composerTools(){
    const p=polishState,preview=p.preview;
    return `<div class="polish-tools" ${p.open||preview||p.error||p.undo?'':'hidden'}><div class="section-head"><strong>AI 润色</strong>${assistantState.draftTarget?`<div class="polish-source">${[['draft','我的草稿'],['target','客户语言']].map(([id,label])=>`<button data-polish-source="${id}" aria-pressed="${p.source===id}" class="${p.source===id?'active':''}">${label}</button>`).join('')}</div>`:''}</div><div class="polish-styles">${[['natural','自然一点'],['concise','更简短'],['business','商务礼貌'],['correct','只纠错']].map(([id,label])=>`<button data-polish-style="${id}" class="chip ${p.style===id?'active':''}" aria-pressed="${p.style===id}">${label}</button>`).join('')}<button class="secondary compact" data-action="polish" ${p.loading?'disabled':''}>${p.loading?'润色中…':'润色'}</button></div>
      ${p.error?`<div class="polish-error" role="alert">${e(p.error)} ${b('polish','重试')}</div>`:''}
      ${preview?`<div class="polish-preview"><div class="reply-pair"><div class="pair-side"><span class="pair-label">原稿</span>${e(preview.original)}</div><div class="pair-side translated"><span class="pair-label">润色后 · ${preview.source==='target'?'客户语言':'我的草稿'}</span>${e(preview.text)}</div></div><div class="toolbar">${b('polish-apply','采用这版','primary')}${b('polish-dismiss','保留原稿')}</div><div class="tiny">核对型号、金额与承诺后再采用。</div></div>`:''}
      ${p.undo?`<div class="tiny success-note">已采用润色 ${b('polish-undo','撤销')}</div>`:''}</div>
      <div class="toolbar">${assistantState.draftTarget?b('fill-draft','填入 WhatsApp ↑','primary'):b('translate-draft','预览译文 →','primary')}${b('ai-translate-draft','AI 精译','secondary')}</div>${assistantState.draftTarget?`<div class="target-preview"><span class="tiny">${assistantState.translationEngine==='ai'?'AI 精译预览':'客户语言预览'}</span>${e(assistantState.draftTarget)}${assistantState.filled?'<div class="tiny success-note">已填入 WhatsApp，请检查后手动发送</div>':''}</div>`:''}`;
  }
  function updateComposerTools(){const tools=root.querySelector('[data-composer-tools]');if(tools)tools.innerHTML=composerTools();}
  function assistant(){
    const c=chatCustomer(),r=assistantState.result;
    const phrases=recentPhrases();
    return `<div class="reply-desk">
      <section class="incoming">
        <div class="who"><strong>${e(ctx?.title||'请先打开聊天')}</strong>${c?gradeBadge(c):''}<span class="spacer"></span>${b('translate-visible','免费翻译')}${b('ai-translate-latest','AI 精译此条')}</div>
        <div class="last-message" dir="auto">${e(latestMessage(cachedTranslations()))}</div>
      </section>
      <details data-tools="classify"><summary>${c?e(c.stage):"一键建档"} · 客户分类</summary>${classification(c)}</details>
      <section class="write">
        <div class="who"><strong>写回复</strong><span class="spacer"></span><button class="link" data-action="language" data-target-language>译为 · ${e(T.label(customerLanguage()))} ▾</button></div>
      <details data-tools="templates" hidden><summary>常用话术 · 点击填入</summary>
        <div class="quick-phrases">${phrases.map(p=>`<button data-quick="${p.id?e(p.id):'starter-'+starters.indexOf(p)}">${e(p.title)}</button>`).join('')}</div>
      ${b('phrase-new','＋ 新增话术')} ${b('phrases','管理话术')}</details>
        <textarea data-draft-zh aria-label="中文草稿" placeholder="用中文写回复，预览译文后再填入 WhatsApp…">${e(assistantState.draftZh)}</textarea>
        <div class="shortcuts">${b('voice','语音输入')}${b('templates','常用话术')}${b('polish-open','AI 润色')}<span class="spacer"></span>${b('clear-draft','清空')}</div>
        <div data-composer-tools>${composerTools()}</div>
      </section>
      <div class="suggestions">${r?`${businessInsights(r)}<section class="assistant-section"><div class="section-head"><strong>应对建议 · 3 条</strong></div>${r.replies.map((x,i)=>`<button class="reply-card" data-reply="${i}"><span class="reply-label">${e(x.label)}</span><strong>${e(x.zh)}</strong><em>使用草稿</em></button>`).join('')}</section>`:`<button class="suggest" data-action="analyze" ${assistantState.loading?'disabled aria-busy="true"':''}>${assistantState.loading?'正在分析客户需求…':'✦ AI 分析客户 · 生成回复建议'}</button>`}</div>
      <div class="tiny" data-translation-status role="status">${e(translationNotice)}</div>
      <details data-tools="language"><summary>翻译设置</summary>
        <div class="translation-language">${dropdown('customerLanguage','客户语言',customerLanguage(),T.languages)}${b('prepare-translation','准备翻译','secondary')}</div>
        <div class="switches">${b('auto-translate-toggle','自动翻译 · '+(assistantState.autoTranslate?'开':'关'),'secondary compact')}
        </div><p class="tiny">优先本地免费翻译。仅点击 AI 精译时才使用所选服务。</p>
      </details>
      <details data-tools="fx"><summary>汇率换算与发送保护</summary><div data-p0-fx-slot></div></details>
      ${c?`<details><summary>客户分级</summary><div class="score-line"><strong>${e(c.grade||'未分级')} · ${e(c.inquiryStatus||c.stage)}</strong>${c.gradeScore?`<span>${e(c.gradeScore)}分</span>`:''}<span class="spacer"></span><div class="grade-set">${['A','B','C'].map(v=>`<button class="${c.grade===v?'selected':''}" data-grade="${v}" title="手动锁定为 ${v} 级">${v}</button>`).join('')}</div></div>${c.gradeReason?`<div class="tiny">${e(c.gradeReason)}</div>`:''}</details>`:''}
    </div>`;
  }
  function phrases(){
    const rows=db.phrases;
    const content=rows.length?categories.map(cat=>{
      const group=rows.filter(p=>p.category===cat);
      return group.length?`<section class="phrase-group"><strong>${e(cat)}</strong>${group.map(p=>`<div class="phrase-row"><button data-phrase-use="${e(p.id)}"><b>${e(p.title)}</b><span>${e(p.zh)}</span></button><button class="link" data-phrase-edit="${e(p.id)}">编辑</button></div>`).join('')}</section>`:'';
    }).join(''):'<div class="empty"><h3>还没有自己的话术</h3><p>回复助手里已放了 3 条示例，你可以直接使用，也可以在这里建立产品话术。</p></div>';
    return `<div class="section-head"><div><div class="eyebrow">个人话术库</div><div class="title" style="margin:0">常用回复</div></div>${b('phrase-new','+新增','primary')}</div>${content}<div class="actions">${b('assistant','返回回复助手','secondary')}</div>`;
  }
  function phraseForm(){const p=db.phrases.find(x=>x.id===phraseEditId)||{title:'',category:categories[0],product:'',zh:'',target:'',language:'English'};return `<div class="title">${phraseEditId?'编辑话术':'新增话术'}</div><form data-form="phrase" data-epoch="${epoch}" data-id="${e(phraseEditId||'')}">${input('title','名称 *',p.title,'text','required maxlength="80"')}${dropdown('category','分类',p.category||categories[0],categories)}${input('product','适用产品 / 系列',p.product,'text','maxlength="120" placeholder="例如：PLC S7-1200"')}<label class="field">中文话术 *<textarea name="zh" required maxlength="2000">${e(p.zh)}</textarea></label>${dropdown('language','客户语言',T.normalize(p.language==='English'?'en':p.language),T.languages.filter(([id])=>id!=='auto'))}<label class="field">客户语言版本<textarea name="target" maxlength="2000">${e(p.target)}</textarea></label><div class="actions"><button class="primary" type="submit">保存话术</button>${b('phrase-ai','AI 优化话术','secondary')}${b('phrase-translate','免费翻译','secondary')}${b('phrases','取消')}</div>${phraseEditId?`<button type="button" class="danger-link" data-delete-phrase="${e(phraseEditId)}">删除这条话术</button>`:''}</form>`;}

  function settings(){const status=aiConfig.hasKey?'已连接':'尚未连接',storage=aiConfig.mode==='session'?'关闭浏览器后清除':aiConfig.mode==='local'?'长期保存在本机':'';return `<div class="title">业务 AI 与本地数据</div><div class="notice">翻译使用浏览器本地引擎，免费且无需 Key。主动精译后，对应文字会发送至所选 AI 服务。</div><section class="credential-card"><div><div class="label">当前 AI 连接</div><strong>${e(status)}${aiConfig.providerName?` · ${e(aiConfig.providerName)}`:''}</strong><div class="tiny">${aiConfig.model?`${e(aiConfig.model)}${storage?` · ${e(storage)}`:''}`:'选择厂商并验证 API Key 后即可使用'}</div></div>${b('ai-settings',aiConfig.hasKey?'管理连接':'连接 AI','primary')}</section><div class="notice">可保存多家国内外厂商、API 与 Coding / Token Plan 连接；WhatsApp 页面不会读取或显示 Key。</div><section class="section"><form data-form="account">${input('account','当前工作区名称',db.account,'text','required maxlength="100"')}<div class="actions"><button class="secondary" type="submit">切换工作区</button></div></form></section><section class="section"><div class="label">数据备份</div><div class="actions">${b('export','导出备份','secondary')}${b('import','恢复备份','secondary')}</div><input type="file" data-import accept="application/json,.json" hidden></section><div class="actions">${b('back','返回','secondary')}</div>`;}
  let panelPosition=null;
  window.addEventListener('resize',()=>{
    const panel=ui.querySelector('.panel');
    if(panel&&panelPosition)panel.reposition();
  });
  function setupPanelDrag(){
    const panel=ui.querySelector('.panel'),handle=panel?.querySelector('.top');if(!panel||!handle)return;
    const place=(x,y)=>{const rect=panel.getBoundingClientRect(),left=Math.max(4,Math.min(x,window.innerWidth-rect.width-4)),top=Math.max(4,Math.min(y,window.innerHeight-rect.height-4));panel.style.left=left+'px';panel.style.top=top+'px';panel.style.right='auto';panelPosition={x:left,y:top};};
    panel.reposition=()=>place(panelPosition.x,panelPosition.y);
    if(panelPosition)panel.reposition();
    let drag=null;
    handle.addEventListener('pointerdown',event=>{if(event.button!==0||event.target.closest('button'))return;const rect=panel.getBoundingClientRect();drag={id:event.pointerId,dx:event.clientX-rect.left,dy:event.clientY-rect.top};handle.setPointerCapture(event.pointerId);panel.classList.add('dragging');event.preventDefault();});
    handle.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;place(event.clientX-drag.dx,event.clientY-drag.dy);});
    const stop=event=>{if(!drag||event.pointerId!==drag.id)return;drag=null;panel.classList.remove('dragging');if(handle.hasPointerCapture(event.pointerId))handle.releasePointerCapture(event.pointerId);};
    handle.addEventListener('pointerup',stop);handle.addEventListener('pointercancel',stop);
  }
  function panelNav(){
    const tabs=[['assistant','回复助手'],['card',current()?'客户资料':'关联客户'],['dashboard','客户库'],['phrases','话术库']];
    if(current())tabs.push(['quotes','报价'],['follow','跟进']);
    return tabs.map(([id,label])=>b(id,label,view===id?'nav-active':'link')).join('');
  }
  let renderedView='';
  function render(){
    if(!db) return;
    const openedTools=renderedView===view?Array.from(ui.querySelectorAll('details[data-tools][open]'),el=>el.dataset.tools):[];
    const scrollTop=renderedView===view?(root.querySelector('.scroll')?.scrollTop||0):0;renderedView=view;
    const c=current();
    ui.innerHTML=`${!ctx?`<button class="launcher" data-action="toggle">贸伴</button>`:''}${opened?`<aside class="panel ${view==='assistant'?'wide':''}" aria-label="外贸客户助手"><div class="top"><strong>✦ 贸伴</strong><span class="spacer"></span>${b('settings','设置')}${b('close','关闭')}</div><nav class="dock-tabs" aria-label="贸伴功能">${panelNav()}</nav><div class="scroll"><div data-feedback>${saveError?`<div class="error" role="alert">${e(saveError)}</div>`:''}</div>${({reviewFacts,taxonomy,assistant,phrases,phraseForm,card,list,dashboard,editor,quotes,quoteDetail,scan,stage:stageForm,quote:quoteForm,follow:followForm,note:noteForm,settings}[view] || card)()}</div><div class="foot">本机 · ${BUILD_VERSION}<span class="spacer"></span>${e(db.account)}</div></aside>`:''}`;
    updateInline();
    syncTheme();mountShortcuts();
    p0?.mountFxSlot(root.querySelector('[data-p0-fx-slot]'));
    for(const tool of ui.querySelectorAll('details[data-tools]')){tool.open=openedTools.includes(tool.dataset.tools);if(tool.open)tool.hidden=false;}
    setupPanelDrag();
    const scroll=root.querySelector('.scroll');if(scroll)scroll.scrollTop=scrollTop;
  }
  function updateInline(){
    if(!ctx?.anchor?.isConnected){inlineHost?.remove();inlineHost=null;return;}
    if(mountedHeader!==ctx.anchor || !inlineHost?.isConnected){
      inlineHost?.remove();inlineHost=document.createElement('span');inlineHost.dataset.tradeCompanion='header';
      inlineHost.style.cssText='display:inline-flex;align-items:center;margin:0 8px;flex:0 0 auto;max-width:none';
      const sr=inlineHost.attachShadow({mode:'open'}),st=document.createElement('style');st.textContent=STYLES;sr.append(st);
      const wrap=document.createElement('span');wrap.className='header-tools';sr.append(wrap);
      for(const type of ['pointerdown','mousedown','pointerup','mouseup'])wrap.addEventListener(type,event=>event.stopPropagation());
      wrap.onclick=event=>{event.stopPropagation();const btn=event.target.closest('button');if(!btn)return;refreshContext();browsingId=null;opened=!opened;view=btn.dataset.view||(current()?'card':'list');render();};
      ctx.anchor.append(inlineHost);mountedHeader=ctx.anchor;
    }
    const wrap=inlineHost.shadowRoot.querySelector('.header-tools');
    const html=`<button class="pill-inline assistant-pill" data-view="assistant" aria-expanded="${opened}">✦ 贸伴</button>`;
    if(wrap.innerHTML!==html)wrap.innerHTML=html;
  }
  function updateRows(){
    for(const row of adapter.rows()){
      const name=row.querySelector('span[title]');if(!name)continue;
      const num=C.phone(name.getAttribute('title')) || rowPhones.get(row);
      const id=num?C.bindingFor(db,{platform:'whatsapp',identity:'phone:'+num}):null;
      const c=id&&db.customers[id],inferred=E?.infer(num);
      const active=ctx?.selected?.closest('[role="row"], [role="listitem"]')===row;
      let badge=row.querySelector('[data-trade-row]');
      if(!c&&!inferred&&!active){badge?.remove();continue;}
      if(!badge){badge=document.createElement('span');badge.dataset.tradeRow='1';badge.style.cssText='font-size:12px;color:#739b89;white-space:nowrap;margin-left:7px';name.after(badge);}
      const t=C.timeAt(c?.timezone||inferred?.timezone),country=c?.country||inferred?.country;
      const presence=active?ctx.presence:null;
      const text=[c?.grade,t?.text,country||(active?'国家待识别':''),c?.stage].filter(Boolean).join(' · ')+(presence?' '+({online:'🟢',lastseen:'🟡',offline:'🔴',unknown:'○'}[presence.state]):'');
      badge.title=inferred&&!c?.country?'国家按号码推断；不代表当前实际位置':'客户资料';
      if(presence)badge.title+=' · '+presence.detail;
      if(badge.textContent!==text)badge.textContent=text;
    }
  }
  function refreshContext(force=false){
    if(destroyed||!db)return;
    const next=adapter.context();
    if(next) {
      const row=next.selected?.closest('[role="row"], [role="listitem"]');
      const explicit=adapter.profileNumber(next.title);
      const sameConversation=ctx && next.fingerprint===ctx.fingerprint && (!next.selected || !ctx.selected || next.selected===ctx.selected);
      const number=explicit || (row && rowPhones.get(row)) || (sameConversation && ctx.identity?.startsWith('phone:') ? ctx.identity.slice(6) : null);
      if(number && !next.identity){next.identity='phone:'+number; if(row)rowPhones.set(row,number);}
    }
    const changed=(next?.fingerprint!==ctx?.fingerprint)||(next?.selected && ctx?.selected && next.selected!==ctx.selected);
    const anchorChanged=next?.anchor!==ctx?.anchor;
    const presenceChanged=next?.presence?.detail!==ctx?.presence?.detail;
    const identityChanged=next?.identity!==ctx?.identity;
    if(changed){
      hideMenu();

      document.querySelectorAll('#main [data-trade-voice],#main [data-trade-translation]').forEach(node=>node.remove());
      epoch++;translationNotice='';draftChanged();polishState.loading=false;polishState.source='draft';browsingId=null;detectionEpoch=null;manualId=null;view='assistant';editId=null;saveError='';assistantState={loading:false,result:null,draftZh:'',draftTarget:'',filled:false,error:'',autoTranslate:!!translationStore.autoTranslate};}
    ctx=next;
    if(detectionEpoch===epoch&&ctx?.identity){detectionEpoch=null;opened=true;view=current()?'card':'list';force=true;}
    syncP0();
    if(changed||force||(identityChanged&&!['editor','quote','follow','note','stage'].includes(view)))render();else if(anchorChanged||presenceChanged)updateInline();
    updateRows();mountShortcuts();applyCachedTranslations();if(ctx&&voice)mountVoice();if(assistantState.autoTranslate)scheduleAutoTranslate();
  }
  async function bind(id){
    const started=epoch;
    if(!ctx) {manualId=id;transition();return;}
    if(ctx.identity){const next=structuredClone(db);next.bindings[C.bindingKey(db.account,ctx.platform,ctx.identity)]=id;await persist(next);}
    if(started===epoch)manualId=id;transition();updateRows();
  }
  async function action(a){
    saveError='';const feedback=root.querySelector('[data-feedback]');if(feedback)feedback.innerHTML='';
    if(a==='taxonomy'||a==='reset-label'){if(a==='taxonomy')labelKey='stages';labelOld='';transition('taxonomy');}
    if(a==='remove-label'&&labelOld&&confirm('确定删除此分类？')){
      const next=structuredClone(db);C.editLabel(next,labelKey,labelOld,'');await persist(next);labelOld='';filters.stage=filters.tag='';render();
    }
    if(a==='polish-open'){polishState.open=!polishState.open;updateComposerTools();return;}
    if(a==='language'||a==='templates'){
      const tool=root.querySelector('[data-tools="'+a+'"]');tool.open=!tool.open;tool.hidden=a==='templates'&&!tool.open;
      if(tool.open)tool.scrollIntoView?.({block:'nearest'});return;
    }
    if(a==='toggle'){opened=!opened;render();}
    if(a==='close'){opened=false;render();}
    if(a==='card')browsingId=null;
    if(a==='back'||a==='card')transition('card');
    if(a==='assistant'){browsingId=null;transition('assistant');}
    if(a==='phrases')transition('phrases');
    if(a==='phrase-new'){phraseEditId=null;transition('phraseForm');}
    if(a==='list'){browsingId=null;opened=true;transition('list');}
    if(a==='dashboard'){browsingId=null;opened=true;transition('dashboard');}
    if(a==='current-chat'){browsingId=null;transition();}
    if(a==='new'){editId=null;transition('editor');}
    if(a==='edit'){editId=currentId();transition('editor');}
    if(a==='quote'&&current()){quoteId=null;quoteDraft=null;transition('quote');}
    if(a==='quotes'&&current())transition('quotes');
    if(a==='stage'&&current())transition('stage');
    if(a==='scan'&&current()&&!browsingId){scanResults=B.candidates(adapter.messageTexts());transition('scan');}
    if(a==='quote-edit'){quoteDraft=current()?.quotes.find(q=>q.id===quoteId);transition('quote');}
    if(a==='follow'&&current())transition('follow');
    if(a==='note'&&current())transition('note');
    if(a==='detect'){detectionEpoch=epoch;opened=false;render();adapter.revealProfile();}
    if(a==='save-binding'&&manualId)await bind(manualId);
    if(a==='settings'){transition('settings');refreshAiStatus().catch(()=>{});}
    if(a==='ai-settings'){const response=await chrome.runtime.sendMessage({type:'trade-ai-open-options'});if(!response?.ok)throw new Error(response?.error||'无法打开 AI 设置。');}
    if(a==='analyze'){
      if(!ctx)throw new Error('请先打开一个聊天。');
      const started=epoch,messages=adapter.messages().slice(-30).map(({id,role,text})=>({id,role,text}));
      if(!messages.length)throw new Error('当前页面没有可读取的文字消息。');
      assistantState.loading=true;assistantState.error='';render();
      try{
        const result=await aiCall('analyze',{customer:{name:ctx.title,country:chatCustomer()?.country||'',company:chatCustomer()?.company||'',notes:chatCustomer()?.notes||''},messages});
        if(started!==epoch||adapter.context()?.fingerprint!==ctx?.fingerprint)return;assistantState.result=result;
      }finally{if(started===epoch){assistantState.loading=false;if(opened&&view==='assistant'){render();root.querySelector('.suggestions')?.scrollIntoView?.({block:'nearest'});}updateRows();}}
    }
    if(a==='polish'){
      const source=polishState.source==='target'&&assistantState.draftTarget?'target':'draft',text=source==='target'?assistantState.draftTarget:assistantState.draftZh;
      if(!text.trim())throw new Error('先输入或说出回复，再选择润色。');
      const started=epoch,revision=draftRevision;polishState.loading=true;polishState.error='';polishState.preview=null;updateComposerTools();
      try{const result=await aiCall('polish',{text,style:polishState.style,context:adapter.messages().slice(-6).map(({role,text})=>({role,text}))});
        if(started!==epoch||revision!==draftRevision)return;
        polishState.preview={original:text,text:result.text,source,revision};
      }catch(error){if(started===epoch&&revision===draftRevision)polishState.error=error.message;}
      finally{if(started===epoch){polishState.loading=false;updateComposerTools();}}
    }
    if(a==='polish-apply'){
      const p=polishState.preview;if(!p||p.revision!==draftRevision)return;
      const undo={draftZh:assistantState.draftZh,draftTarget:assistantState.draftTarget};
      draftChanged();if(p.source==='target')assistantState.draftTarget=p.text;else {assistantState.draftZh=p.text;assistantState.draftTarget='';}
      polishState.undo=undo;render();
    }
    if(a==='polish-dismiss'){polishState.preview=null;updateComposerTools();}
    if(a==='polish-undo'&&polishState.undo){const prior=polishState.undo;draftChanged();Object.assign(assistantState,prior);render();}
    if(a==='translate-draft'||a==='ai-translate-draft'){
      if(!assistantState.draftZh.trim())throw new Error('请先输入或说出要回复的内容。');
      const started=epoch,revision=draftRevision;
      const button=root.querySelector(`[data-action="${a}"]`);if(button){button.disabled=true;button.textContent='正在翻译…';}
      try{const text=assistantState.draftZh;const result=a==='ai-translate-draft'?await aiCall('translate',{text,targetLanguage:customerLanguage(),customerContext:adapter.messages().filter(m=>m.role==='customer').slice(-6).map(m=>m.text)}):await freeTranslate(text,await replyLanguage());
        if(started!==epoch||revision!==draftRevision)return;
        draftChanged();assistantState.draftTarget=result.text;assistantState.translationEngine=a==='ai-translate-draft'?'ai':'local';
      }finally{if(started===epoch)updateComposerTools();}
    }
    if(a==='fill-draft'){if(!assistantState.draftTarget)throw new Error('请先生成客户语言预览。');const started=epoch,revision=draftRevision;assistantState.filled=false;await adapter.fillComposer(assistantState.draftTarget);if(started!==epoch||revision!==draftRevision)return;assistantState.filled=true;render();}
    if(a==='clear-draft'){draftChanged();assistantState.draftZh='';assistantState.draftTarget='';assistantState.filled=false;render();}
    if(a==='prepare-translation'){
      const started=epoch,language=customerLanguage();
      translationStatus('正在准备本地翻译，首次下载可能需要一点时间…');const result=await translator.prepare(language,translationStatus);if(started===epoch)translationStatus(`${T.label(result.language)} ⇄ 中文已准备好。其他语言可切换后准备，翻译不使用 AI 额度。`);
    }
    if(a==='ai-translate-latest'){const message=adapter.messages().filter(m=>m.role==='customer').at(-1);if(!message)throw new Error('还没有客户文字消息。');await refineMessage(message);}
    if(a==='translate-visible'){await translateCustomerMessages(30);}
    if(a==='save-insights'){
      const r=assistantState.result,c=chatCustomer();if(!r||!c||r.saved)return;
      const lines=[`[${today()} 对话整理]`,r.summary,...(r.facts||[]).map(f=>`${f.field}：${f.value}（原文：${f.evidence}）`),r.missing?.length?'待确认：'+r.missing.join('；'):'',r.grade?.nextAction?'建议跟进：'+r.grade.nextAction:''].filter(Boolean).join('\n');
      assistantState.pendingNotes=lines;transition('reviewFacts');
    }
    if(a==='auto-translate-toggle'){
      if(!translator.supported())throw new Error('请使用支持本地翻译的桌面 Chrome。无需配置 AI Key。');
      assistantState.autoTranslate=!assistantState.autoTranslate;translationStore.autoTranslate=assistantState.autoTranslate;await chrome.storage.local.set({[TRANSLATION_KEY]:translationStore});render();if(assistantState.autoTranslate)scheduleAutoTranslate();
    }
    if(a==='voice')startVoice();
    if(a==='phrase-ai'){
      const form=root.querySelector('[data-form="phrase"]'),values=Object.fromEntries(new FormData(form));if(!values.zh.trim())throw new Error('先写一句中文话术。');
      const result=await aiCall('phrase',values);form.elements.title.value=result.title;form.elements.zh.value=result.zh;form.elements.target.value='';
    }
    if(a==='phrase-translate'){const form=root.querySelector('[data-form="phrase"]');const result=await freeTranslate(form.elements.zh.value,form.elements.language.value);if(form.isConnected)form.elements.target.value=result.text;}
    if(a==='refresh')refreshContext(true);
    if(a==='unlink'){
      const next=structuredClone(db);if(ctx?.identity)delete next.bindings[C.bindingKey(db.account,ctx.platform,ctx.identity)];
      await persist(next);manualId=null;transition();updateRows();
    }
    if(a==='done'&&current()){
      const next=structuredClone(db),c=next.customers[currentId()];
      c.notes=[c.notes,`[${today()} 已完成] ${c.nextAction}`].filter(Boolean).join('\n');c.nextAction='';c.followDate='';c.updatedAt=new Date().toISOString();await persist(next);transition();
    }
    if(a==='export'){
      const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');
      link.href=url;link.download=`贸伴备份-${today()}.json`;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    }
    if(a==='import')root.querySelector('[data-import]').click();
  }
  function startVoice(){
    const Speech=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;if(!Speech)throw new Error('当前浏览器不支持网页语音输入。');
    const voiceEpoch=epoch,recognition=new Speech();recognition.lang='zh-CN';recognition.interimResults=false;recognition.maxAlternatives=1;
    recognition.onresult=event=>{if(voiceEpoch!==epoch)return;draftChanged();const text=event.results[0][0].transcript;const box=root.querySelector('[data-draft-zh]');assistantState.draftZh=[box?.value||assistantState.draftZh,text].filter(Boolean).join('。');assistantState.draftTarget='';assistantState.filled=false;if(box)box.value=assistantState.draftZh;updateComposerTools();};
    recognition.onerror=event=>flash('语音输入失败：'+(event.error||'未知错误'));recognition.start();
  }
  // Only play a copy of an already loaded local voice note. Never request microphone access.
  async function localSpeech(src,{language,signal}){
    const Speech=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition;
    if(!Speech||!('processLocally' in Speech.prototype)||!src.startsWith('blob:'))throw Error('local speech unavailable');
    const audio=new Audio(src),recognition=new Speech();
    recognition.processLocally=true;
    recognition.lang=language;
    recognition.continuous=true;
    const context=new AudioContext(),output=context.createMediaStreamDestination();
    context.createMediaElementSource(audio).connect(output);
    const track=output.stream.getAudioTracks()[0];
    try{
      await context.resume();
      if(!track||signal.aborted)throw Error('missing track');
      return await new Promise((resolve,reject)=>{
        let text='';
        recognition.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)text+=e.results[i][0].transcript+' ';};
        recognition.onerror=reject;
        recognition.onend=()=>resolve(text);
        audio.onended=()=>recognition.stop();
        signal.addEventListener('abort',()=>recognition.abort(),{once:true});
        recognition.start(track);
        audio.play().catch(reject);
      });
     }finally{
      audio.pause();track?.stop();recognition.abort();await context.close();
    }
  }
  function mountVoice(){
    for(const bubble of document.querySelectorAll('#main .message-in,#main [data-testid="msg-container"]')){
      if(bubble.closest('.message-out')||bubble.parentElement.closest('.message-in,[data-testid="msg-container"]')||bubble.querySelector('[data-trade-voice]')||!voice.isVoiceBubble(bubble))continue;
      const box=document.createElement('div');
      box.dataset.tradeVoice='1';
      box.innerHTML='<button type="button">本地转译语音</button>';
      bubble.append(box);
      box.onclick=async event=>{
        if(!event.target.closest('button')||!event.isTrusted)return;
        event.stopPropagation();
        const started=epoch,ref=voice.extractVoiceAudioRef(bubble),lang=customerLanguage();
        const retry=msg=>{box.innerHTML='<button type="button">重试</button>';box.prepend(msg+' ');};
        if(!ref?.src)return retry('请先加载语音');
        if(lang==='auto')return retry('请先在回复助手选择客户语言');
        box.innerHTML=voice.renderVoiceTranscriptCard({status:'loading'});
        const result=await voice.transcribeAndTranslateVoice(ref,{
          sourceLang:lang,timeoutMs:Math.min(180000,15000+1000*(ref.duration||45)),
          stt:localSpeech,translate:text=>translator.translate(text,lang,'zh')
        });
        if(started!==epoch||!box.isConnected||adapter.context()?.fingerprint!==ctx?.fingerprint)return;
        if(ref.src!==voice.extractVoiceAudioRef(bubble)?.src)return retry('语音已变化');
        if(result.status==='error')return retry('请检查本地语音识别支持和语言包');
        box.innerHTML=voice.renderVoiceTranscriptCard(result);
      };
    }
  }
  function scheduleAutoTranslate(){clearTimeout(autoTimer);autoTimer=setTimeout(autoTranslateNew,500);}
  function needsTranslation(text){const value=String(text||'').replace(/\s/g,''),han=(value.match(/[\u3400-\u9fff]/g)||[]).length;return !!value&&han/Math.max(value.length,1)<.45;}
  async function translateCustomerMessages(limit=6){
    if(!ctx||translationBusy)return 0;
    const known=new Set(cachedTranslations().map(x=>x.id)),fresh=adapter.messages().filter(m=>m.role==='customer'&&!known.has(m.id)&&needsTranslation(m.text)).slice(-limit);
    if(!fresh.length){applyCachedTranslations();translationStatus('当前可见的外语消息已翻译。');return 0;}
    const started=epoch,language=customerLanguage();let count=0,skipped=0;translationBusy=true;
    try{for(const message of fresh){
      if(started!==epoch)break;translationStatus(`本地翻译 ${count+1} / ${fresh.length}…`);
      let result;try{result=await dual.translateWithFallback(message.text,{
        source:language,primary:(text,from,to)=>translator.translate(text,from,to,translationStatus),
      });}catch(error){if(error.code==='LANGUAGE_AMBIGUOUS'){skipped++;continue;}throw error;}if(started!==epoch)break;
      await rememberTranslations([{id:message.id,zh:result.text}]);count++;
    }if(started===epoch)translationStatus(`已翻译 ${count} 条客户消息 · 未使用 AI 额度${skipped?`；${skipped} 条短句语言不明，选择客户语言后可重试。`:''}`);return count;
    }catch(error){if(started===epoch)translationStatus(`已完成 ${count} 条。${error.message}`);throw error;}finally{translationBusy=false;}
  }
  async function autoTranslateNew(){
    if(autoBusy||!assistantState.autoTranslate||!ctx)return;
    autoBusy=true;try{await translateCustomerMessages(6);}catch(err){assistantState.autoTranslate=false;translationStore.autoTranslate=false;await chrome.storage.local.set({[TRANSLATION_KEY]:translationStore});flash('自动翻译已暂停：'+err.message);}finally{autoBusy=false;}
  }
  ui.addEventListener('pointerdown',event=>{if(!event.target.closest('[data-custom-select]'))root.querySelectorAll('[data-custom-select].open').forEach(node=>{node.classList.remove('open');node.querySelector('[data-select-trigger]')?.setAttribute('aria-expanded','false');});});
  // Only serialize mutations. Network requests and language downloads must not lock navigation.
  const backgroundActions=new Set(['analyze','polish','translate-draft','ai-translate-draft',
    'prepare-translation','translate-visible','ai-translate-latest','phrase-ai','phrase-translate']);
  const pendingActions=new Set();
  ui.addEventListener('click',async event=>{
    const el=event.target.closest('button');if(!el||busy||destroyed||el.closest('[data-p0-fx]'))return;
    // Re-read the page before acting, including during fast conversation switches.
    const previousEpoch=epoch;refreshContext();if(epoch!==previousEpoch||!el.isConnected)return;
    const task=el.dataset.action;
    if(backgroundActions.has(task)){
      if(!event.isTrusted&&task==='translate-visible')return;
      const key=epoch+':'+(task==='ai-translate-draft'?'translate-draft':task);
      if(pendingActions.has(key))return;
      pendingActions.add(key);
      const origin=view;
      try{await action(task);}
      catch(err){if(previousEpoch===epoch&&view===origin)flash('未能完成操作：'+err.message);}
      finally{pendingActions.delete(key);}
      return;
    }
    busy=true;
    try{
      if(el.hasAttribute('data-select-trigger')){
        const box=el.closest('[data-custom-select]'),willOpen=!box.classList.contains('open');
        root.querySelectorAll('[data-custom-select].open').forEach(node=>{node.classList.remove('open');node.querySelector('[data-select-trigger]')?.setAttribute('aria-expanded','false');});
        if(willOpen){box.classList.add('open');el.setAttribute('aria-expanded','true');box.querySelector('[data-select-value]')?.focus();}
        return;
      }
      if(el.hasAttribute('data-select-value')){
        const box=el.closest('[data-custom-select]'),hidden=box.querySelector('input[type="hidden"]'),trigger=box.querySelector('[data-select-trigger]');
        hidden.value=el.dataset.selectValue;box.querySelector('[data-select-label]').textContent=el.dataset.selectText;box.classList.remove('open');trigger.setAttribute('aria-expanded','false');
        box.querySelectorAll('[data-select-value]').forEach(option=>{const selected=option===el;option.classList.toggle('selected',selected);option.setAttribute('aria-selected',String(selected));let check=option.querySelector('.check');if(selected&&!check){check=document.createElement('span');check.className='check';check.textContent='✓';option.append(check);}if(!selected)check?.remove();});
        if(hidden.name==='customerLanguage'){await saveCustomerLanguage(hidden.value);syncP0();draftChanged();assistantState.draftTarget='';updateComposerTools();const target=root.querySelector('[data-target-language]');if(target)target.textContent='译为 · '+T.label(hidden.value)+' ▾';translationStatus('客户语言已更新。首次使用可点“准备翻译”。');}
        const filter=box.dataset.filterSelect;if(filter){filters[filter]=hidden.value;root.querySelector('[data-dashboard-results]').innerHTML=dashboardRows();}
        trigger.focus();return;
      }
      if(el.dataset.phase||el.dataset.type){await classify(el.dataset.phase,el.dataset.type);return;}
      if(el.dataset.group||el.dataset.rename){labelKey=el.dataset.group||labelKey;labelOld=el.dataset.rename||'';render();return;}
      if(el.dataset.polishStyle){polishState.style=el.dataset.polishStyle;polishState.preview=null;polishState.error='';updateComposerTools();}
      if(el.dataset.polishSource){polishState.source=el.dataset.polishSource;polishState.preview=null;polishState.error='';updateComposerTools();}

      if(el.dataset.action)await action(el.dataset.action);
      if(el.dataset.customer)await bind(el.dataset.customer);
      if(el.dataset.openCustomer){browsingId=el.dataset.openCustomer;transition();}
      if(el.dataset.due){filters.onlyDue=el.dataset.due==='due';transition('dashboard');}
      if(el.dataset.quoteId){quoteId=el.dataset.quoteId;transition('quoteDetail');}
      if(el.dataset.candidate!==undefined){quoteId=null;quoteDraft=scanResults[Number(el.dataset.candidate)];transition('quote');}
      if(el.dataset.reply!==undefined)usePhrase(assistantState.result?.replies[Number(el.dataset.reply)]);
      if(el.dataset.quick){el.closest('details').open=false;const p=el.dataset.quick.startsWith('starter-')?starters[Number(el.dataset.quick.slice(8))]:db.phrases.find(x=>x.id===el.dataset.quick);usePhrase(p);}
      if(el.dataset.phraseUse){const p=db.phrases.find(x=>x.id===el.dataset.phraseUse);usePhrase(p);}
      if(el.dataset.phraseEdit){phraseEditId=el.dataset.phraseEdit;transition('phraseForm');}
      if(el.dataset.grade&&current()){
        const next=structuredClone(db),c=next.customers[currentId()];c.grade=el.dataset.grade;c.gradeMode='manual';c.updatedAt=new Date().toISOString();await persist(next);render();updateRows();
      }
      if(el.dataset.deleteQuote&&current()&&confirm('删除这条本地报价记录？')){
        const next=structuredClone(db);next.customers[currentId()].quotes=next.customers[currentId()].quotes.filter(q=>q.id!==el.dataset.deleteQuote);await persist(next);transition();
      }
      if(el.dataset.deletePhrase&&confirm('删除这条话术？')){const next=structuredClone(db);next.phrases=next.phrases.filter(p=>p.id!==el.dataset.deletePhrase);await persist(next);transition('phrases');}
    }catch(err){flash('未能完成操作：'+err.message);}finally{busy=false;}
  });
  ui.addEventListener('input',event=>{if(event.target.matches('[data-dashboard-search]')){filters.query=event.target.value;root.querySelector('[data-dashboard-results]').innerHTML=dashboardRows();}if(event.target.matches('[data-search]'))root.querySelector('[data-results]').innerHTML=customerList(event.target.value);if(event.target.matches('[data-draft-zh]')){draftChanged();assistantState.draftZh=event.target.value;assistantState.draftTarget='';assistantState.filled=false;updateComposerTools();}});
  ui.addEventListener('submit',async event=>{
    event.preventDefault();if(busy||destroyed)return;
    const form=event.target,kind=form.dataset.form,values=Object.fromEntries(new FormData(form));
    refreshContext();
    if(!['account','ai'].includes(kind)&&Number(form.dataset.epoch)!==epoch){flash('聊天已切换，请在当前客户下重新操作。');return;}
    const started=epoch;busy=true;const submit=form.querySelector('[type=submit]');submit.disabled=true;
    try{
      const next=structuredClone(db);
      if(kind==='facts'){
        const c=next.customers[form.dataset.id],r=assistantState.result;
        if(!c||c.id!==chatCustomer()?.id||!r||r.saved||!values.facts.trim())throw Error('请检查客户和资料内容');
        if(r.grade&&c.gradeMode!=='manual'&&['A','B','C'].includes(r.grade.level)){c.grade=r.grade.level;c.gradeReason=r.grade.reason||'';c.gradeScore=Number(r.grade.score)||0;}
        c.notes=[c.notes,values.facts.trim()].filter(Boolean).join('\n');
        c.updatedAt=new Date().toISOString();
        await persist(next);r.saved=true;if(started===epoch)transition('card');return;
      }
      if(kind==='taxonomy'){
        C.editLabel(next,labelKey,labelOld,values.label);await persist(next);
        labelOld='';filters.stage=filters.tag='';render();updateRows();return;
      }
      if(kind==='customer'){
        const c=C.makeCustomer(values,next.customers[form.dataset.id],stages());next.customers[c.id]=c;
        if(!form.dataset.id&&ctx?.identity)next.bindings[C.bindingKey(db.account,ctx.platform,ctx.identity)]=c.id;
        await persist(next);if(started===epoch&&!browsingId)manualId=c.id;
      }
      if(kind==='phrase'){
        const old=next.phrases.find(p=>p.id===form.dataset.id),p={id:old?.id||C.uuid(),title:values.title.trim(),category:values.category,product:values.product.trim(),zh:values.zh.trim(),target:values.target.trim(),language:values.language.trim(),updatedAt:new Date().toISOString()};
        if(!p.title||!p.zh)throw new Error('请填写话术名称和中文内容。');if(old)next.phrases=next.phrases.map(x=>x.id===old.id?p:x);else next.phrases.push(p);await persist(next);transition('phrases');return;
      }
      if(kind==='quote'){
        const c=next.customers[form.dataset.id];if(!c)throw new Error('客户不存在。');
        const old=quoteId?c.quotes.find(q=>q.id===quoteId):null;
        const q=B.quote({...values,sourceText:quoteDraft?.sourceText},old);
        if(old)c.quotes=c.quotes.map(v=>v.id===old.id?q:v);else c.quotes.push(q);
        if(!['已成交','暂缓'].includes(c.stage))c.stage='已报价';await persist(next);
      }
      if(kind==='stage'){if(!stages().includes(values.stage))throw Error('无效阶段');next.customers[form.dataset.id].stage=values.stage;next.customers[form.dataset.id].updatedAt=new Date().toISOString();await persist(next);}
      if(kind==='follow'||kind==='note'){
        const c=next.customers[form.dataset.id];if(!c)throw new Error('客户不存在。');
        if(kind==='follow'){c.nextAction=values.nextAction.trim();c.followDate=values.followDate;}else c.notes=values.notes.trim();
        c.updatedAt=new Date().toISOString();await persist(next);
      }
      if(kind==='account'){next.account=values.account.trim();if(!next.account)throw new Error('请填写工作区名称。');await persist(next);manualId=null;epoch++;}
      transition();updateRows();
    }catch(err){flash(err.message);}finally{busy=false;submit.disabled=false;}
  });
  ui.addEventListener('change',async event=>{
    if(!event.target.matches('[data-import]'))return;
    const file=event.target.files[0];if(!file)return;
    try{
      if(file.size>10*1024*1024)throw new Error('备份不能超过 10 MB。');
      const next=C.validateBackup(JSON.parse(await file.text()));
      if(!confirm('恢复备份将替换当前本地资料。请先导出现有备份。继续？'))return;
      await persist(next);manualId=null;epoch++;transition();updateRows();
    }catch(err){flash('恢复失败：'+err.message);}
  });
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){const open=root.querySelector('[data-custom-select].open');if(open){open.classList.remove('open');open.querySelector('[data-select-trigger]')?.setAttribute('aria-expanded','false');return;}if(opened){opened=false;render();}}});
  // Clicking a different list row invalidates a name-only association even for identical names.
  document.addEventListener('click',event=>{
    const row=event.target.closest?.('#pane-side [role="row"], #pane-side [role="listitem"]');
    if(row&&ctx&&row!==ctx.selected?.closest('[role="row"], [role="listitem"]')){
      rowPhones=new WeakMap();
      if(!C.phone(ctx.title)){ctx.identity=null;epoch++;manualId=null;view='card';syncP0();render();}
    }
  },true);
  function syncTheme(){host.dataset.theme=document.body.classList.contains('dark')?'dark':'light';if(inlineHost)inlineHost.dataset.theme=host.dataset.theme;if(shortcuts)shortcuts.dataset.theme=host.dataset.theme;p0?.syncTheme();}
  const themeObserver=new MutationObserver(syncTheme);themeObserver.observe(document.body,{attributes:true,attributeFilter:['class']});syncTheme();
  function startDevHotReload(){
    if(!chrome.runtime.getManifest?.()?.host_permissions?.includes('http://127.0.0.1:17321/*'))return;
    let token='',reloading=false;
    setInterval(async()=>{
      if(reloading)return;
      try{
        const response=await chrome.runtime.sendMessage({type:'trade-dev-check'});
        if(!response?.ok||!response.token)return;
        if(!token){token=response.token;return;}
        if(response.token!==token){
          reloading=true;
          setTimeout(()=>location.reload(),650);
          await chrome.runtime.sendMessage({type:'trade-dev-reload'});
        }
      }catch{}
    },2500);
  }
  startDevHotReload();
  let timer;
  const observer=new MutationObserver(records=>{
    if(records.every(r=>host.contains(r.target)||inlineHost?.contains(r.target)||r.target.nodeType===1&&r.target.hasAttribute('data-trade-row')))return;
    clearTimeout(timer);timer=setTimeout(()=>{refreshContext();scheduleAutoTranslate();},180);
  });
  chrome.storage.local.get([KEY,TRANSLATION_KEY]).then(async stored=>{
    db=stored[KEY] ? C.validateBackup(stored[KEY]) : C.empty();
    const savedTranslations=stored[TRANSLATION_KEY];translationStore=savedTranslations&&typeof savedTranslations==='object'?{autoTranslate:!!savedTranslations.autoTranslate,chats:savedTranslations.chats&&typeof savedTranslations.chats==='object'?savedTranslations.chats:{}}:{autoTranslate:false,chats:{}};assistantState.autoTranslate=translationStore.autoTranslate;
    await refreshAiStatus();
    refreshContext(true);observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-selected','aria-current']});
    setInterval(()=>{refreshContext();if(opened&&view==='card')render();else updateInline();},60000);
    chrome.storage.onChanged.addListener((changes,area)=>{if(area!=='local')return;if(changes[KEY]?.newValue){db=changes[KEY].newValue;manualId=db.customers[manualId]?manualId:null;if(!['editor','quote','follow','note','stage','settings'].includes(view))render();updateRows();}if(changes[TRANSLATION_KEY]?.newValue){translationStore=changes[TRANSLATION_KEY].newValue;assistantState.autoTranslate=!!translationStore.autoTranslate;applyCachedTranslations();}});
  }).catch(err=>{db=C.empty();opened=true;saveError='本地资料加载失败，请不要覆盖原资料。'+err.message;render();destroyed=true;});
})();
