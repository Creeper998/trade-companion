(function(scope){
  'use strict';
  let localClient;

  // Engines use TradeTranslation's (text, source, target) signature.
  async function translateWithFallback(text, {
    primary, fallback, fallbackEnabled=false, source='auto', target='zh', timeoutMs=10000, signal
  }={}){
    if(typeof text!=='string'||!text.trim())throw new TypeError('没有可翻译的文字');
    if(!primary){
      localClient??=scope.TradeTranslation?.createClient();
      primary=localClient?.translate;
    }
    async function run(engine,provider,fallbackReason=null){
      signal?.throwIfAborted();
      let timer;
      try{
        if(!engine)throw new Error("本地翻译未加载");
        const result=await Promise.race([
          engine(text,source,target),
          new Promise((_,reject)=>{
            timer=setTimeout(()=>reject(new DOMException('翻译超时','TimeoutError')),timeoutMs);
          })
        ]);
        const value=typeof result==='string'?{text:result}:result;
        if(typeof value?.text!=='string'||!value.text.trim())throw new Error('翻译结果为空');
        const from=value.sourceLanguage||source, to=value.targetLanguage||target;
        const base=lang=>lang.toLowerCase().split(/[-_]/)[0];
        if(base(from)!==base(to)&&value.text.trim()===text.trim()){
          throw Object.assign(new Error('返回原文'),{name:'UntranslatedError'});
        }
        return {...value,provider,fallbackReason};
      }finally{clearTimeout(timer);}
    }
    try{return await run(primary,'primary');}
    catch(error){
      signal?.throwIfAborted();
      if(fallbackEnabled!==true||typeof fallback!=='function')throw error;
      const reason=error?.name==='TimeoutError'?'timeout':
        error?.name==='UntranslatedError'?'untranslated':
        error?.name==='NotSupportedError'?'unsupported-language':'primary-error';
      return run(fallback,'fallback',reason);
    }
  }

  function createBubbleActionState(original,translation,showOriginal=false){
    return Object.freeze({
      showOriginal,
      text:showOriginal?original:translation,
      copyText:translation,
      toggle:()=>createBubbleActionState(original,translation,!showOriginal)
    });
  }

  function renderBubbleControls(container,state,copy=text=>scope.navigator.clipboard.writeText(text)){
    const doc=container.ownerDocument;
    const content=doc.createElement('span'), button=doc.createElement('button'), toggle=doc.createElement('button');
    button.type=toggle.type='button';
    button.textContent='复制译文';
    button.onclick=async()=>{
      try{await copy(state.copyText);button.textContent='已复制';}
      catch{button.textContent='复制失败，重试';}
    };
    function update(){
      content.textContent=state.text;
      toggle.textContent=state.showOriginal?'查看译文':'查看原文';
    }
    toggle.onclick=()=>{state=state.toggle();update();};
    update();
    container.replaceChildren(content,button,toggle);
  }

  const api={translateWithFallback,createBubbleActionState,renderBubbleControls};
  scope.TradeCompanionDualTranslate=api;
  if(typeof module!=='undefined')module.exports=api;
})(globalThis);
