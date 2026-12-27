/* Browser-local translation. No AI credentials and no remote translation fallback. */
(function(scope){
  'use strict';
  const languages=[['auto','自动识别'],['en','英语'],['zh','中文'],['ru','俄语'],['uk','乌克兰语'],['pl','波兰语'],['de','德语'],['fr','法语'],['es','西班牙语'],['pt','葡萄牙语'],['ar','阿拉伯语'],['tr','土耳其语'],['it','意大利语'],['nl','荷兰语'],['vi','越南语'],['th','泰语'],['id','印尼语'],['ms','马来语'],['ja','日语'],['ko','韩语'],['hi','印地语'],['bn','孟加拉语'],['cs','捷克语'],['ro','罗马尼亚语'],['bg','保加利亚语']];
  const knownLanguages=new Set(languages.map(([id])=>id));
  const normalize=code=>{const s=String(code||'').trim().toLowerCase();return /^zh(?:[-_]|$)/.test(s)?'zh':s.split(/[-_]/)[0];};
  const label=code=>languages.find(([id])=>id===normalize(code))?.[1]||code;
  function createClient(env=scope){
    let detectorPromise=null;const translators=new Map(),cache=new Map();
    // Only explicit choices are stored. Detection never writes to manual settings.
    const manual=new Map();
    function setSessionLanguage(id,language){
      if(typeof id!=='string'||!id.trim())throw new TypeError('缺少会话标识');
      if(language===null){manual.delete(id);return;}
      if(typeof language!=='string')throw new RangeError('未知客户语言');
      const raw=language.trim().toLowerCase();
      if(raw==='auto'){manual.delete(id);return;}
      const code=normalize(raw);
      if(code!=='auto'&&knownLanguages.has(code))manual.set(id,code);
      else throw new RangeError('未知客户语言');
    }
    function resolveSessionLanguage(id,globalLanguage='auto'){
      if(manual.has(id))return manual.get(id);
      if(typeof globalLanguage!=='string')return 'auto';
      const raw=globalLanguage.trim().toLowerCase();
      if(!raw||raw==='auto')return 'auto';
      const code=normalize(raw);
      return code!=='auto'&&knownLanguages.has(code)?code:'auto';
    }
    async function detectSessionLanguage(id,text,notify){
      if(manual.has(id))return manual.get(id);
      try{
        const detected=await detect(text,notify);
        return manual.get(id)??detected;
      }catch(error){
        if(manual.has(id))return manual.get(id);
        throw error;
      }
    }
    const supported=()=>typeof env.Translator?.create==='function';
    function failure(error){
      if(error?.name==='NotAllowedError')return new Error('首次使用需要点击“准备翻译”下载语言包，然后重试。');
      if(error?.name==='NotSupportedError')return new Error('浏览器暂不支持这组语言，请更改客户语言。');
      return error instanceof Error?error:new Error('本地翻译失败，请重试。');
    }
    const monitor=(notify,title)=>m=>m.addEventListener('downloadprogress',event=>notify?.(`${title} ${Math.round(event.loaded*100)}%`));
    function detector(notify){
      if(!env.LanguageDetector?.create)throw new Error('浏览器不支持自动识别语言，请手动选择客户语言。');
      if(!detectorPromise)detectorPromise=env.LanguageDetector.create({monitor:monitor(notify,'准备语言识别')}).catch(error=>{detectorPromise=null;throw failure(error);});
      return detectorPromise;
    }
    function translator(source,target,notify){
      if(!supported())throw new Error('此浏览器未开放本地翻译，请更新桌面 Chrome 后重试。翻译不会改用 AI。');
      const key=`${source}|${target}`;
      if(!translators.has(key))translators.set(key,env.Translator.create({sourceLanguage:source,targetLanguage:target,monitor:monitor(notify,`下载${label(source)} / ${label(target)}语言包`)}).catch(error=>{translators.delete(key);throw failure(error);}));
      return translators.get(key);
    }
    async function prepare(language='en',notify){
      const code=normalize(language)==='auto'?'en':normalize(language);if(!code)throw new Error('先选择要准备的客户语言。');
      // Start both directions before awaiting: first downloads need the same user gesture.
      const pending=[];if(code!=='zh')pending.push(translator(code,'zh',notify),translator('zh',code,notify));
      if(env.LanguageDetector?.create)pending.push(detector(notify));
      const results=await Promise.allSettled(pending),failed=results.find(r=>r.status==='rejected');
      if(failed)throw failed.reason;return {language:code};
    }
    async function detect(text,notify){
      const input=String(text||'').trim();if(!input)throw new Error('还没有客户文字消息，请手动选择客户语言。');
      const results=await (await detector(notify)).detect(input.slice(-4000));const best=results?.[0];
      if(!best||best.confidence<.5||!best.detectedLanguage||best.detectedLanguage==='und')throw Object.assign(new Error('这段内容太短或语言不明确，请手动选择客户语言。'),{code:'LANGUAGE_AMBIGUOUS'});
      return normalize(best.detectedLanguage);
    }
    async function translate(text,source,target,notify,options){
      const {sessionId,globalLanguage}=options||{};
      const original=String(text||'');if(!original.trim())throw new Error('没有可翻译的文字。');
      // 'customer' selects the session language in either direction.
      const resolve=code=>code==='customer'?resolveSessionLanguage(sessionId,globalLanguage):normalize(code);
      const requested=normalize(source)==='auto'?resolveSessionLanguage(sessionId,globalLanguage):resolve(source);
      const from=requested==='auto'?await detectSessionLanguage(sessionId,original,notify):requested,to=resolve(target);
      if(!from||!to||to==='auto')throw new Error('请选择翻译语言。');
      if(from===to)return {text:original,sourceLanguage:from,targetLanguage:to};
      const key=JSON.stringify([from,to,original]);if(cache.has(key))return cache.get(key);
      try{const result=await (await translator(from,to,notify)).translate(original);if(typeof result!=='string'||!result.trim())throw new Error('本地翻译没有返回结果，请重试。');const value={text:result,sourceLanguage:from,targetLanguage:to};cache.set(key,value);if(cache.size>250)cache.delete(cache.keys().next().value);return value;}catch(error){throw failure(error);}
    }
    return {supported,prepare,detect,translate,setSessionLanguage,resolveSessionLanguage,detectSessionLanguage};
  }
  const api={languages,normalize,label,createClient};if(typeof module!=='undefined'&&module.exports)module.exports=api;else scope.TradeTranslation=api;
})(globalThis);
