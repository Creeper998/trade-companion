/* Offline suggestions from numbering-plan metadata. Never claims actual location. */
(function(g){
  const cache=new Map();
  function infer(number){
    const key=g.TradeCore.phone(number);if(!key)return null;
    if(cache.has(key))return cache.get(key);
    const parsed=g.libphonenumber?.parsePhoneNumberFromString(key,{extract:false});
    if(!parsed?.isPossible() || !parsed.country)return null;
    const region=g.TradeCountryZones[parsed.country];
    const zones=(region?.zones||[]).filter(g.TradeCore.validZone);
    let country=region?.name||parsed.country;
    try{country=new Intl.DisplayNames(['zh-CN'],{type:'region'}).of(parsed.country);}catch{}
    const result={phone:parsed.number,countryCode:parsed.country,country,zones,timezone:zones.length===1?zones[0]:'',source:'number'};
    if(cache.size>1000)cache.clear();cache.set(key,result);return result;
  }
  g.TradeEnrichment={infer};
})(globalThis);
