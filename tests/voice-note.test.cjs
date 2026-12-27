const test = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const api = require('../src/voice-note.js');
const {isVoiceBubble, extractVoiceAudioRef: ref, transcribeAndTranslateVoice: invoke, renderVoiceTranscriptCard: card} = api;
const element = html => JSDOM.fragment(html).firstElementChild;

test('dual export; DOM inspection works before and after audio loads', () => {
  assert.equal(globalThis.TradeCompanionVoiceNote, api);
  assert.equal(ref(element('<div><span>0:23</span></div>')), null);
  const bubble = element('<div><i data-icon="ptt-play"></i><span>1:02</span></div>');
  assert.ok(isVoiceBubble(bubble));
  assert.deepEqual(ref(bubble), {src:null, duration:62});
  bubble.innerHTML += '<audio><source src="blob:sample"></audio>';
  assert.deepEqual(ref(bubble), {src:'blob:sample', duration:62});
  assert.deepEqual(ref(element('<audio src="blob:a" data-duration="3"></audio>')), {src:'blob:a', duration:3});
});

test('empty audio never calls STT', async () => {
  let calls = 0;
  for (const input of [null, ' ', {src:null}, new Blob([]), Buffer.alloc(0)]) {
    assert.equal((await invoke(input, {stt:()=>calls++})).error, 'empty-audio');
  }
  assert.equal(calls, 0);
});

test('concurrent and completed deduplication; target change reuses STT only', async () => {
  let calls = 0, translations = 0;
  const opts = {
    stt: async () => { calls++; return {text:' hello '}; },
    translate: (text, {language}) => { translations++; return text + language; }
  };
  const request = () => invoke({src:'blob:a'}, opts);
  const results = await Promise.all([request(), request()]);
  assert.deepEqual(results[0], {status:'success', transcript:'hello', translation:'hellozh-CN'});
  assert.deepEqual(results[1], await request());
  assert.equal((await invoke('blob:a', {...opts, targetLang:'fr'})).translation, 'hellofr');
  assert.deepEqual([calls, translations], [1, 2]);
});

test('empty STT and translation failure retry; original survives', async () => {
  let calls = 0, attempts = 0;
  const opts = {
    stt: () => ++calls === 1 ? ' ' : 'hello',
    translate: () => { if (!attempts++) throw Error('private'); return '你好'; }
  };
  assert.equal((await invoke('a', opts)).status, 'error');
  assert.deepEqual(await invoke('a', opts), {status:'partial', transcript:'hello', error:'failed'});
  assert.equal((await invoke('a', opts)).translation, '你好');
  assert.equal(calls, 2);
});

test('timeout aborts each adapter and evicts failed work', async () => {
  let signal;
  const hang = (_, ctx) => { signal = ctx.signal; return new Promise(()=>{}); };
  const opts = {stt:hang, timeoutMs:10};
  assert.equal((await invoke('a', opts)).error, 'timeout');
  assert.ok(signal.aborted);
  const result = await invoke('a', {...opts, stt:()=> 'text', translate:hang});
  assert.equal(result.status, 'partial');
  assert.equal(result.error, 'timeout');
  assert.ok(signal.aborted);
});

test('cards treat adapter data as text and show loading/retry states', () => {
  const payload = '<img src=x onerror=alert(1)>&';
  const view = element(card({status:'success', transcript:payload, translation:payload}));
  assert.equal(view.textContent, '原文：' + payload + '译文：' + payload);
  assert.equal(view.querySelector('img'), null);
  assert.match(card({status:'loading'}), /正在转译/);
  assert.ok(element(card({status:'error'})).querySelector('button[data-action="retry-voice"]'));
});

test('shared adapter does not mix speech and translation cache entries', async () => {
  let count = 0;
  const adapter = () => ++count === 1 ? 'a' : 'translated';
  const result = await invoke('a', {stt:adapter, translate:adapter, targetLang:'auto'});
  assert.equal(result.translation, 'translated');
});
