/* Offline suggestions from numbering-plan metadata. Never claims actual location. */
(function(g){
  const cache=new Map();
  const defaultLang=new Map(Object.entries({
    CN:'zh',TW:'zh',GB:'en',US:'en',CA:'en',AU:'en',NZ:'en',SG:'en',KE:'en',
    ES:'es',AR:'es',MX:'es',CL:'es',CO:'es',PE:'es',BR:'pt',PT:'pt',
    AE:'ar',SA:'ar',EG:'ar',MY:'ms',NL:'nl',DE:'de',AT:'de',FR:'fr',
    JP:'ja',KR:'ko',RU:'ru',IT:'it',ID:'id',VN:'vi',TH:'th',TR:'tr',
    PL:'pl',UA:'uk',IN:'hi',BD:'bn',CZ:'cs',RO:'ro',BG:'bg'
  }));
  function inferCustomerLanguage(countryCode){
    return typeof countryCode==='string' ? defaultLang.get(countryCode.trim().toUpperCase())??null : null;
  }
  function infer(number){
    const key=g.TradeCore.phone(number);if(!key)return null;
    if(cache.has(key))return cache.get(key);
    const parsed=g.libphonenumber?.parsePhoneNumberFromString(key,{extract:false});
    if(!parsed?.isPossible() || !parsed.country)return null;
    const region=g.TradeCountryZones[parsed.country];
    const zones=(region?.zones||[]).filter(g.TradeCore.validZone);
    let country=region?.name||parsed.country;
    try{country=new Intl.DisplayNames(['zh-CN'],{type:'region'}).of(parsed.country);}catch{}
    const result={phone:parsed.number,countryCode:parsed.country,defaultLang:inferCustomerLanguage(parsed.country),country,zones,timezone:zones.length===1?zones[0]:'',source:'number'};
    if(cache.size>1000)cache.clear();cache.set(key,result);return result;
  }
  g.TradeEnrichment={infer,inferCustomerLanguage};
})(globalThis);
