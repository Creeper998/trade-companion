const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const base=path.resolve(__dirname,'..'),outputs=path.dirname(base),manifest=JSON.parse(fs.readFileSync(path.join(base,'manifest.json'),'utf8'));
const title=`贸伴-同事安装版-${manifest.version}`,destination=path.join(outputs,title),extension=path.join(destination,'trade-companion');
fs.mkdirSync(extension,{recursive:true});
// Copy only shipped runtime assets. Never copy browser storage, work files or test fixtures.
const runtime=['options.html','popup.html','THIRD_PARTY.md'];
for(const dir of ['src','vendor','icons'])for(const entry of fs.readdirSync(path.join(base,dir),{withFileTypes:true}))if(entry.isFile())runtime.push(`${dir}/${entry.name}`);
for(const file of runtime){fs.mkdirSync(path.dirname(path.join(extension,file)),{recursive:true});fs.copyFileSync(path.join(base,file),path.join(extension,file));}
manifest.host_permissions=manifest.host_permissions.filter(origin=>origin!=='http://127.0.0.1:17321/*');
fs.writeFileSync(path.join(extension,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
fs.copyFileSync(path.join(base,'同事安装说明.html'),path.join(destination,'先看这里-安装说明.html'));
for(const file of manifest.content_scripts.flatMap(entry=>entry.js))if(!fs.existsSync(path.join(extension,file)))throw new Error(`Missing runtime file: ${file}`);
const zip=path.join(outputs,`${title}.zip`);if(fs.existsSync(zip))fs.unlinkSync(zip);
execFileSync('zip',['-qr',zip,title],{cwd:outputs});
console.log(`同事安装包：${zip}`);
