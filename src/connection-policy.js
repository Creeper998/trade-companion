(function(scope){
  'use strict';
  const normalize=value=>String(value||'').trim().replace(/\/+$/,'');
  function sameRoute(a,b){return !!a&&!!b&&a.provider===b.provider&&a.plan===b.plan&&normalize(a.baseUrl)===normalize(b.baseUrl);}
  function resolveKey(draft,saved,entered,stored){
    if(String(entered||'').trim())return String(entered).trim();
    if(sameRoute(draft,saved)&&stored)return stored;
    throw new Error(saved&&!sameRoute(draft,saved)?'厂商、套餐或地址已变化，请填写对应的 Key。':'请填写这套连接的 Key。');
  }
  function validateUrl(value){
    let url;try{url=new URL(value);}catch{throw new Error('请填写完整的 API 地址。');}
    if(url.username||url.password||url.search||url.hash)throw new Error('API 地址不能包含账号、密码、查询参数或片段。');
    if(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname)))throw new Error('API 地址需使用 HTTPS，本机服务除外。');
    return normalize(value);
  }
  const api={sameRoute,resolveKey,validateUrl};if(typeof module!=='undefined'&&module.exports)module.exports=api;else scope.TradeConnectionPolicy=api;
})(globalThis);
