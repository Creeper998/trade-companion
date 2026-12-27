(function(g){
  function presence(raw){
    const text=String(raw||'').trim();
    if(/^(online|在线|線上|在线上)$/i.test(text))return {state:'online',label:'在线',detail:text};
    if(/^(typing|recording|正在输入|正在輸入|正在录音)/i.test(text))return {state:'online',label:'正在输入/录音',detail:text};
    if(/^(last seen|最后上线|最後上線|上次在线)/i.test(text))return {state:'lastseen',label:'最近上线',detail:text};
    if(/^(offline|离线|離線)$/i.test(text))return {state:'offline',label:'离线',detail:text};
    return {state:'unknown',label:'状态未知',detail:'WhatsApp 未提供当前在线状态'};
  }
  function quote(input,old){
    const number=String(input.number||'').trim();if(!number)throw Error('请填写报价单号。');
    const quantity=String(input.quantity||'').trim(),amount=String(input.amount||'').trim();
    if(quantity&&(!/^\d+(\.\d+)?$/.test(quantity)||Number(quantity)<=0))throw Error('数量需为大于零的数字。');
    if(amount&&(!/^\d+(\.\d{1,2})?$/.test(amount)||!Number.isFinite(Number(amount))))throw Error('金额需为非负数字，最多两位小数。');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(input.date||''))throw Error('请填写报价日期。');
    return {...old,id:old?.id||g.TradeCore.uuid(),number,date:input.date,expiresAt:input.expiresAt??old?.expiresAt??"",note:String(input.note||'').trim(),model:String(input.model||'').trim(),quantity,amount,currency:String(input.currency||'USD').trim(),sourceText:String(input.sourceText||old?.sourceText||'').slice(0,6000)};
  }
  function candidates(texts){
    const seen=new Set(),out=[];
    for(const raw of texts){const text=String(raw).trim();if(!text||seen.has(text))continue;seen.add(text);
      const ref=text.match(/\b(?:[A-Z]{1,4}-)?(?:QT|PI|QUOTE|QUOTATION)[-\s]?[A-Z0-9][A-Z0-9-]{2,40}\b/i);
      const money=text.match(/\b(USD|EUR|GBP|CNY|RMB|KES)\s*([\d,]+(?:\.\d{1,2})?)/i)||text.match(/\b([\d,]+(?:\.\d{1,2})?)\s*(USD|EUR|GBP|CNY|RMB|KES)\b/i);
      if(!ref&&!money)continue;
      const model=text.match(/(?:model|型号|型號)\s*[:：]\s*([^\n,;]{1,100})/i)||text.match(/\b([A-Z0-9]{3,}(?:-[A-Z0-9]{2,}){1,4})\b/i);
      const qty=text.match(/(?:qty|quantity|数量)\s*[:：]?\s*(\d+(?:\.\d+)?)/i)||text.match(/\b(\d+)\s*(?:pcs|pieces|units)\b/i);
      const currency=money?(/[A-Z]/i.test(money[1])?money[1]:money[2]).toUpperCase():'USD';
      const amount=money?(/[A-Z]/i.test(money[1])?money[2]:money[1]).replace(/,/g,''):'';
      out.push({number:ref?.[0]||'',model:model&&model[1]!==ref?.[0]?model[1]:'',quantity:qty?.[1]||'',amount,currency,sourceText:text.slice(0,6000)});
      if(out.length===30)break;
    }return out;
  }
  function due(c,today){return !!c.nextAction && !!c.followDate && c.followDate<=today;}
  function customers(rows,{query='',stage='',tag='',onlyDue=false,today}={}){
    const q=query.trim().toLocaleLowerCase();
    return rows.filter(c=>(!onlyDue||due(c,today))&&(!stage||c.stage===stage)&&(!tag||c.tags.includes(tag))&&(!q||[c.name,c.company,c.country,c.phone,...c.tags].join(' ').toLocaleLowerCase().includes(q))).sort((a,b)=>{
      if(onlyDue)return a.followDate.localeCompare(b.followDate)||a.name.localeCompare(b.name);
      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }
  g.TradeBusiness={presence,quote,candidates,due,customers};
})(globalThis);
