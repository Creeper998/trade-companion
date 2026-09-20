const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const {spawnSync}=require('node:child_process');

const base=path.resolve(__dirname,'..');
let token=`${Date.now()}-ready`,timer=null,building=false,pending=false;

function build(){
  if(building){pending=true;return;}
  building=true;
  const result=spawnSync(process.execPath,[path.join(__dirname,'build.cjs')],{cwd:base,encoding:'utf8'});
  building=false;
  if(result.status===0){token=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`;console.log(`[贸伴] 已更新 ${new Date().toLocaleTimeString('zh-CN')}`);}
  else console.error('[贸伴] 构建失败\n'+(result.stderr||result.stdout));
  if(pending){pending=false;build();}
}
function changed(filename=''){
  if(filename==='content.js'||filename.endsWith('.swp')||filename.endsWith('~'))return;
  clearTimeout(timer);timer=setTimeout(build,180);
}
function watch(target){
  try{fs.watch(target,{recursive:fs.statSync(target).isDirectory()},(_event,name)=>changed(String(name||'')));}
  catch(error){console.error(`[贸伴] 无法监听 ${target}: ${error.message}`);}
}

watch(path.join(base,'source'));
watch(path.join(base,'src'));
for(const name of ['manifest.json','options.html','popup.html'])watch(path.join(base,name));

http.createServer((request,response)=>{
  if(request.url?.startsWith('/version')){
    response.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
    response.end(JSON.stringify({token}));return;
  }
  response.writeHead(404);response.end();
}).listen(17321,'127.0.0.1',()=>console.log('[贸伴] 热更新已启动：http://127.0.0.1:17321'));

build();
