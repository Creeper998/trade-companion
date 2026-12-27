const test = require('node:test'), assert = require('node:assert/strict');
require('../src/composer-guard.js');
const {needsConfirmation, matchShortcut, insertTab} = globalThis.TradeComposerGuard;
const foreign = {enabled:true, phone:'+44 123456789', language:'en'};
const phrases = [
  {title:'报价', product:'HiFi', target:'Price'},
  {title:'History', target:'Past'},
  {title:'HI', target:'Hello 👋\nWelcome'},
  {title:'Hi', zh:'草稿', target:' '}
];

test('foreign chat requires confirmation only for Han text with guard enabled', () => {
  for (const text of ['OK 价格', '繁體', '𠀀']) assert.equal(needsConfirmation(text, foreign), true);
  for (const text of ['', 'OK 👋，123', null, undefined]) assert.equal(needsConfirmation(text, foreign), false);
  assert.equal(needsConfirmation('你好', {...foreign, enabled:false}), false);
  assert.equal(needsConfirmation('你好', null), false);
  assert.equal(needsConfirmation('你好', {enabled:true, phone:null, language:'zhx'}), true);
});
test('either Chinese phone or conversation language exempts the chat', () => {
  for (const option of [{phone:' +86 13800000000'}, {language:'zh'}, {language:'ZH-Hant'}, {language:'zh_CN'}])
    assert.equal(needsConfirmation('你好', {...foreign, ...option}), false);
});
test('ranks exact title before prefixes and metadata without mutating the library', () => {
  assert.deepEqual(matchShortcut('/hi', 3, Object.freeze(phrases)), {
    start:0, end:3, candidates:[phrases[2], phrases[1], phrases[0]]
  });
  assert.deepEqual(matchShortcut('/', 1, phrases).candidates, phrases.slice(0, 3));
  const untitled = [{target:'Only target'}, {title:'HI', target:'Hi'}];
  assert.deepEqual(matchShortcut('/', 1, untitled).candidates, [untitled[1], untitled[0]]);
  assert.deepEqual(matchShortcut('/only', 5, untitled).candidates, [untitled[0]]);
});
test('Tab replaces only the active token and preserves suffix and UTF-16 caret', () => {
  const before = '👋 /old\n';
  assert.deepEqual(insertTab(before + '/hi!', before.length + 3, phrases),
    {text:before + 'Hello 👋\nWelcome!', caret:before.length + phrases[2].target.length});
  assert.deepEqual(insertTab('/hi', 3, phrases, 1), {text:'Past', caret:4});
  assert.deepEqual(insertTab('/报', 2, phrases), {text:'Price', caret:5});
});
test('does not consume Tab for paths, URLs, invalid offsets or missing candidates', () => {
  for (const text of ['a/hi', 'https://hi', '/hi ', '/none', '//hi'])
    assert.equal(insertTab(text, text.length, phrases), null);
  for (const [text, pos] of [['/hi/there', 3], ['//hi', 1], ['/history', 3], ['/hi\u0301', 3]])
    assert.equal(insertTab(text, pos, phrases), null);
  for (const pos of [-1, 4, 2.5]) assert.equal(matchShortcut('/hi', pos, phrases), null);
  for (const idx of [-1, 1.5, '0', 'constructor', 9]) assert.equal(insertTab('/hi', 3, phrases, idx), null);
  assert.equal(matchShortcut(null, 0, phrases), null);
  assert.equal(matchShortcut('/hi', 3, null), null);
  assert.equal(insertTab('/hi', 3, [{title:'hi', target:123}]), null);
});
