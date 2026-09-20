const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{JSDOM}=require('jsdom');
function fixture(){
 const dom=new JSDOM('<div id="main"><p id="outside">外部内容</p><footer><div role="textbox" contenteditable="true"><p>old draft</p></div><button>Send</button></footer></div>',{runScripts:'outside-only'}),w=dom.window,editor=w.document.querySelector('[contenteditable]');let commands=0,inputs=0,sends=0;
 w.document.querySelector('button').addEventListener('click',()=>sends++);
 // Emulate one browser edit command and the input event it already generates.
 // A second input carrying data is observable independently of editor contents.
 w.document.execCommand=(command,_ui,text)=>{assert.equal(command,'insertText');commands++;const selection=w.document.getSelection(),range=selection.getRangeAt(0);assert.ok(editor.contains(range.commonAncestorContainer)||editor===range.commonAncestorContainer);range.deleteContents();range.insertNode(w.document.createTextNode(text));editor.dispatchEvent(new w.InputEvent('input',{bubbles:true,inputType:'insertText',data:text}));return true;};
 editor.addEventListener('input',()=>inputs++);w.eval(fs.readFileSync(path.join(__dirname,'../src/whatsapp.js'),'utf8'));
 return {dom,w,editor,fill:w.TradeAdapters.whatsapp.fillComposer,get counts(){return {commands,inputs,sends};}};
}
test('fill replaces a duplicate draft with exactly one copy and emits one input',async t=>{
 const f=fixture();t.after(()=>f.dom.window.close());f.editor.textContent='What do you need?What do you need?';await f.fill('What do you need?');assert.equal(f.editor.textContent,'What do you need?');assert.deepEqual(f.counts,{commands:1,inputs:1,sends:0});assert.equal(f.w.document.querySelector('#outside').textContent,'外部内容');
});
test('repeated fill is idempotent and a changed preview replaces the previous text',async t=>{
 const f=fixture();t.after(()=>f.dom.window.close());await f.fill('Model S7-1200\nQuantity: 10');await f.fill('Model S7-1200\nQuantity: 10');assert.equal(f.counts.commands,1);await f.fill('Please confirm 20 units.');assert.equal(f.editor.textContent,'Please confirm 20 units.');assert.deepEqual(f.counts,{commands:2,inputs:2,sends:0});
});
test('an editor mismatch stops without retrying or appending another copy',async t=>{
 const f=fixture();t.after(()=>f.dom.window.close());f.editor.addEventListener('input',()=>{f.editor.textContent='editor rejected update';});await assert.rejects(f.fill('Hello'),/已停止追加/);assert.equal(f.counts.commands,1);assert.equal(f.counts.sends,0);
});
