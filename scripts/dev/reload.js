// Loaded only in the local preview build. No server or extra permissions.
if (typeof document !== 'undefined') {
  const hasDraft = () => {
    const root = document.querySelector('#trade-companion-root')?.shadowRoot;
    return !!(document.querySelector('#main footer [contenteditable="true"]')?.textContent.replace(/[\s\u200b]/g,'') ||
      root?.querySelector('[data-draft-zh]')?.value.trim() ||
      root?.querySelector('form,[data-draft-target]') ||
      document.querySelector('#main [data-icon*="recording"],#main [data-testid*="media-preview"]'));
  };
  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (message.type === 'preview-ready') reply({ready:!hasDraft()});
    if (message.type === 'preview-refresh') {
      reply(true);
      const timer=setInterval(()=>{
        if(!chrome.runtime.id && !hasDraft()) {clearInterval(timer);location.reload();}
      },750);
    }
  });
  const timer=setInterval(()=>{
    if (!chrome.runtime.id) return clearInterval(timer);
    if(!hasDraft()) chrome.runtime.sendMessage({type:'preview-check'}).catch(()=>{});
  },4000);
} else {
  let checking=false;
  chrome.runtime.onMessage.addListener((message,sender,reply)=>{
    if(message.type!=='preview-check'||checking||!sender.tab)return;
    checking=true;
    (async()=>{
      const response=await fetch(chrome.runtime.getURL('preview.txt')+'?t='+Date.now(),{cache:'no-store'});
      const next=await response.text();
      if(!response.ok||next===PREVIEW_BUILD||!/^\w{40}$/.test(next))return;
      const tabs=await chrome.tabs.query({});
      const results=await Promise.all(tabs.map(async ({id})=>{
        const status=await chrome.tabs.sendMessage(id,{type:'preview-ready'}).catch(()=>null);
        return status && {id,ready:status.ready};
      }));
      const active=results.filter(Boolean);
      if(!active.length||active.some(t=>!t.ready))return;
      await Promise.all(active.map(t=>chrome.tabs.sendMessage(t.id,{type:'preview-refresh'})));
      chrome.runtime.reload();
    })().catch(console.error).finally(()=>{checking=false;reply(true);});
    return true;
  });
}
