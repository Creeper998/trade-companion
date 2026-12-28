/* Shared business logic. No page or network access. */
(function (g) {
  'use strict';
  const stages = ['待开发', '已联系', '有需求', '询价中', '寄样', '已报价', '已成交', '暂缓'];
  const empty = () => ({version: 1, customers: {}, bindings: {}, phrases: [], account: '默认工作区'});
  const uuid = () => g.crypto.randomUUID();
  function phone(value) {
    const s = String(value || '').trim();
    if (!/^\+[\d\s().-]{6,24}$/.test(s)) return null;
    const digits = s.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15 ? '+' + digits : null;
  }
  function bindingKey(account, platform, identity) {
    return JSON.stringify([account, platform, identity]);
  }
  function timeAt(zone, now = new Date()) {
    if (!zone) return null;
    try {
      const p = new Intl.DateTimeFormat('en-GB', {timeZone: zone, hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23'}).formatToParts(now);
      const get = x => p.find(v => v.type === x)?.value;
      const h = Number(get('hour'));
      return {text: `${get('hour')}:${get('minute')}`, working: !['Sat', 'Sun'].includes(get('weekday')) && h >= 9 && h < 18};
    } catch { return null; }
  }
  function validZone(zone) { return !zone || !!timeAt(zone); }
  function makeCustomer(input, old, allowed=stages) {
    const name = String(input.name || '').trim();
    if (!name) throw new Error('请填写客户姓名。');
    if (!validZone(input.timezone)) throw new Error('时区无效，请从列表选择，例如 Africa/Nairobi。');
    const c = {...(old || {}), id: old?.id || uuid(), name,
      company: String(input.company || '').trim(), country: String(input.country || '').trim(),
      timezone: String(input.timezone || '').trim(), phone: String(input.phone || '').trim(),
      stage: allowed.includes(input.stage) ? input.stage : allowed[0],
      tags: String(input.tags || '').split(/[,，]/).map(x => x.trim()).filter(Boolean).slice(0, 12),
      notes: String(input.notes || '').trim(), nextAction: String(input.nextAction || '').trim(),
      followDate: String(input.followDate || ''), quotes: old?.quotes || [],
      grade: input.grade === '' ? '' : (['A','B','C'].includes(input.grade) ? input.grade : (old?.grade || '')),
      gradeMode: input.gradeMode === 'manual' ? 'manual' : (old?.gradeMode || 'auto'),
      gradeScore: Number.isFinite(Number(input.gradeScore)) ? Number(input.gradeScore) : (old?.gradeScore || 0),
      gradeReason: String(input.gradeReason ?? old?.gradeReason ?? '').trim(),
      customerType: String(input.customerType ?? old?.customerType ?? '').trim(),
      inquiryStatus: String(input.inquiryStatus ?? old?.inquiryStatus ?? '').trim(),
      aiSummary: String(input.aiSummary ?? old?.aiSummary ?? '').trim(),
      updatedAt: new Date().toISOString()};
    return c;
  }
  function bindingFor(db, context) {
    if (!context?.identity) return null;
    const id = db.bindings[bindingKey(db.account, context.platform, context.identity)];
    return id && db.customers[id] ? id : null;
  }
  function labels(db,key){
    return db[key]??(key==='stages'?stages:['经销商','终端客户','重点客户','老客户']);
  }
  function editLabel(db,key,old,name){
    if(!['stages','types'].includes(key))throw Error('无效分类');
    const list=[...labels(db,key)],index=list.indexOf(old);
    if(old&&index<0)throw Error('分类已变化，请重新打开');
    name=name.trim();
    if(!name&&index<0||name.length>20||/[,，]/.test(name))throw Error('请填写 1–20 个字，不含逗号');
    if(name===old)return;
    const customers=Object.values(db.customers);
    if(name&&(list.includes(name)||key==='types'&&customers.some(c=>c.tags.includes(name))))throw Error('名称已存在');
    const used=customers.filter(c=>key==='stages'?c.stage===old:c.tags.includes(old));
    if(!name&&(used.length||list.length===1))throw Error('请先调整使用此分类的客户，并至少保留一项');
    if(index<0)list.push(name);else if(name)list[index]=name;else list.splice(index,1);
    for(const c of used){
      if(key==='stages')c.stage=name;else c.tags=c.tags.map(t=>t===old?name:t);
    }
    db[key]=list;
  }
  function validateBackup(db) {
    if (!db || db.version !== 1 || !db.customers || typeof db.customers !== 'object' || Array.isArray(db.customers) || !db.bindings || typeof db.bindings !== 'object' || Array.isArray(db.bindings) || typeof db.account !== 'string') throw new Error('不是有效的贸伴备份。');
    for(const key of ['stages','types']){
      const values=labels(db,key);
      if(!Array.isArray(values)||!values.length||new Set(values).size!==values.length||values.some(x=>typeof x!=='string'||!x.trim()||x.length>20||/[,，]/.test(x)))throw Error('客户分类无效');
    }
    if(db.phrases === undefined) db.phrases=[];
    if(!Array.isArray(db.phrases)) throw new Error('话术库格式不正确。');
    for (const [id,c] of Object.entries(db.customers)) {
      c.grade ||= ''; c.gradeMode ||= 'auto'; c.gradeScore ||= 0; c.gradeReason ||= ''; c.customerType ||= ''; c.inquiryStatus ||= ''; c.aiSummary ||= '';
      if (!c || c.id !== id || typeof c.name !== 'string' || !Array.isArray(c.quotes) || !Array.isArray(c.tags)) throw new Error('客户资料格式不正确。');
      for (const key of ['company','country','timezone','phone','stage','notes','nextAction','followDate','updatedAt','grade','gradeMode','gradeReason','customerType','inquiryStatus','aiSummary']) if (typeof c[key] !== 'string') throw new Error('客户字段格式不正确。');
      if(typeof c.gradeScore !== 'number' || (c.grade&&!['A','B','C'].includes(c.grade)) || !['auto','manual'].includes(c.gradeMode)) throw new Error('客户分级格式不正确。');
      if (!validZone(c.timezone) || !labels(db,'stages').includes(c.stage) || c.tags.some(t=>typeof t!=='string')) throw new Error('客户时区或标签无效。');
      for(const q of c.quotes){if(!q || ['id','number','date','note'].some(k=>typeof q[k]!=='string')) throw new Error('报价记录格式不正确。');for(const k of ['model','quantity','amount','currency','sourceText'])if(q[k]!==undefined&&typeof q[k]!=='string')throw new Error('报价明细格式不正确。');}
    }
    for(const p of db.phrases){if(p&&p.product===undefined)p.product='';if(!p || ['id','title','category','product','zh','target','language','updatedAt'].some(k=>typeof p[k]!=='string'))throw new Error('话术库记录格式不正确。');}
    for(const id of Object.values(db.bindings)) if(typeof id!=='string' || !db.customers[id]) throw new Error('备份存在失效关联。');
    return db;
  }
  g.TradeCore = {stages, labels, editLabel, empty, uuid, phone, bindingKey, timeAt, validZone, makeCustomer, bindingFor, validateBackup};
})(globalThis);
