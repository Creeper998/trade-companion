const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const base = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(base, file), 'utf8');
const tick = () => new Promise(r => setImmediate(r));

const SAMPLE_PHRASES = [
  {id: 'p1', title: '报价', category: '报价促单', product: 'HiFi', zh: '这是报价', target: 'Price'},
  {id: 'p2', title: 'History', category: '常见问答', product: '', zh: '历史记录', target: 'Past'},
  {id: 'p3', title: 'HI', category: '开场破冰', product: '', zh: '你好', target: 'Hello 👋\nWelcome'},
  {id: 'p4', title: 'Empty', category: '开场破冰', product: '', zh: '草稿', target: '   '}
];

function createStandaloneEnv(html = '<body><div id="sidebar"></div><div id="main"><footer><div role="textbox" contenteditable="true" data-testid="conversation-compose-box-input"></div><button type="button" data-testid="compose-btn-send">Send</button></footer></div></body>') {
  const dom = new JSDOM(html, {runScripts: 'outside-only', url: 'https://web.whatsapp.com/'});
  const w = dom.window;
  w.eval(read('src/fx-data.js'));
  w.eval(read('src/currency.js'));
  w.eval(read('src/composer-guard.js'));
  w.eval(read('src/p0-ui.js'));
  return {dom, w, doc: w.document};
}

function setEditableText(doc, el, text, caretOffset = text.length) {
  el.textContent = text;
  const sel = doc.getSelection();
  if (sel && el.firstChild) {
    const range = doc.createRange();
    range.setStart(el.firstChild, Math.min(caretOffset, el.firstChild.nodeValue.length));
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
  }
}

test('manifest registers fx-data, currency, composer-guard and p0-ui in order before content.js', () => {
  const manifest = JSON.parse(read('manifest.json'));
  const scripts = manifest.content_scripts[0].js;
  const idxFx = scripts.indexOf('src/fx-data.js');
  const idxCur = scripts.indexOf('src/currency.js');
  const idxGuard = scripts.indexOf('src/composer-guard.js');
  const idxP0 = scripts.indexOf('src/p0-ui.js');
  const idxContent = scripts.indexOf('src/content.js');

  assert.ok(idxFx >= 0, 'src/fx-data.js must be registered');
  assert.ok(idxCur > idxFx, 'src/currency.js must load after src/fx-data.js');
  assert.ok(idxGuard >= 0, 'src/composer-guard.js must be registered');
  assert.ok(idxP0 > idxCur && idxP0 > idxGuard, 'src/p0-ui.js must load after currency.js and composer-guard.js');
  assert.ok(idxContent > idxP0, 'src/content.js must load after src/p0-ui.js');

  const env = createStandaloneEnv();
  try {
    assert.ok(env.w.TradeFxData);
    assert.equal(env.w.TradeCurrency, env.w.TradeCompanionCurrency);
    assert.equal(env.w.TradeCurrency.currencyForCountry('MY'), 'MYR');
  } finally {
    env.dom.window.close();
  }
});

test('FX quick calculator mounts cleanly, reacts to body.dark, converts, swaps, locks/unlocks rates and validates errors', async t => {
  const env = createStandaloneEnv();
  t.after(() => env.dom.window.close());
  const {w, doc} = env;
  const slot = doc.querySelector('#sidebar');
  const engine = w.TradeCurrency.createEngine();
  let inserted = '';

  const fx = w.TradeP0UI.mountFxCalculator(slot, {
    document: doc,
    engine,
    countryCode: 'MY',
    chatKey: 'chat-my',
    onInsertResult: text => { inserted = text; }
  });

  const root = slot.querySelector('[data-p0-fx]');
  assert.ok(root);
  assert.equal(root.dataset.theme, 'light');
  assert.equal(root.querySelector('[data-p0-fx-from]').value, 'USD');
  assert.equal(root.querySelector('[data-p0-fx-to]').value, 'MYR');
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, 'RM445.00 MYR');

  // Dark theme sync via body.dark
  doc.body.classList.add('dark');
  await tick();
  assert.equal(root.dataset.theme, 'dark');
  doc.body.classList.remove('dark');
  await tick();
  assert.equal(root.dataset.theme, 'light');

  // Amount update
  const amountInput = root.querySelector('[data-p0-fx-amount]');
  amountInput.value = '200';
  amountInput.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, 'RM890.00 MYR');

  // Insert callback
  root.querySelector('[data-p0-fx-insert]').click();
  assert.equal(inserted, 'RM890.00 MYR');

  // Bidirectional swap
  root.querySelector('[data-p0-fx-swap]').click();
  assert.equal(root.querySelector('[data-p0-fx-from]').value, 'MYR');
  assert.equal(root.querySelector('[data-p0-fx-to]').value, 'USD');
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, '$44.94 USD');

  // Manual rate lock and unlock
  root.querySelector('[data-p0-fx-lock-toggle]').click();
  const lockInput = root.querySelector('[data-p0-fx-lock-input]');
  lockInput.value = '0.25';
  lockInput.dispatchEvent(new w.Event('input', {bubbles: true}));
  root.querySelector('[data-p0-fx-lock-apply]').click();
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, '$50.00 USD');
  assert.equal(root.querySelector('[data-p0-fx-source]').textContent, '手动锁定');

  // Unlock restores offline fallback
  root.querySelector('[data-p0-fx-lock-toggle]').click();
  root.querySelector('[data-p0-fx-lock-clear]').click();
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, '$44.94 USD');
  assert.equal(root.querySelector('[data-p0-fx-source]').textContent, '离线参考');

  // Invalid negative amount shows error and clears on valid input
  amountInput.value = '-10';
  amountInput.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, '—');
  assert.equal(root.querySelector('[data-p0-fx-error]').hidden, false);

  amountInput.value = '10';
  amountInput.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.equal(root.querySelector('[data-p0-fx-error]').hidden, true);
  assert.equal(root.querySelector('[data-p0-fx-result]').textContent, '$2.25 USD');

  fx.destroy();
  assert.equal(slot.querySelector('[data-p0-fx]'), null);
});

test('Chinese send guard intercepts foreign chat Enter/Click, allows one-shot confirm, and exempts +86/zh chats', async t => {
  const env = createStandaloneEnv();
  t.after(() => env.dom.window.close());
  const {w, doc} = env;
  const composer = doc.querySelector('[contenteditable="true"]');
  const sendBtn = doc.querySelector('[data-testid="compose-btn-send"]');

  let enterSends = 0;
  let clickSends = 0;
  composer.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.defaultPrevented) enterSends++; });
  sendBtn.addEventListener('click', e => { if (!e.defaultPrevented) clickSends++; });

  const guard = w.TradeP0UI.mountComposerGuard({
    document: doc,
    chatKey: 'uk-1',
    phone: '+44 7700 900123',
    language: 'en',
    enabled: true
  });
  t.after(() => guard.destroy());

  // 1) Foreign chat + Chinese text via Enter -> intercepted
  doc.body.classList.add('dark');
  await tick();
  setEditableText(doc, composer, '你好，这是最新报价');
  const enterEv1 = new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true});
  composer.dispatchEvent(enterEv1);
  assert.equal(enterEv1.defaultPrevented, true);
  assert.equal(enterSends, 0);
  const modal1 = doc.querySelector('[data-p0-guard-modal]');
  assert.ok(modal1);
  assert.equal(modal1.dataset.theme, 'dark');
  assert.match(modal1.querySelector('[data-p0-guard-preview]').textContent, /最新报价/);

  // Cancel closes without sending
  modal1.querySelector('[data-p0-guard-cancel]').click();
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);
  assert.equal(enterSends, 0);

  // Intercept again -> Confirm performs one-shot send
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 0);
  doc.querySelector('[data-p0-guard-confirm]').click();
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);
  assert.equal(enterSends, 1);

  // Subsequent Chinese Enter is intercepted again (bypass was strictly one-shot)
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 1);
  assert.ok(doc.querySelector('[data-p0-guard-modal]'));
  // Escape closes modal cleanly
  doc.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Escape', bubbles: true, cancelable: true}));
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // 2) Foreign chat + Chinese text via Send button click -> intercepted, confirm clicks once
  sendBtn.click();
  assert.equal(clickSends, 0);
  assert.ok(doc.querySelector('[data-p0-guard-modal]'));
  doc.querySelector('[data-p0-guard-confirm]').click();
  assert.equal(clickSends, 1);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // A confirmation belongs to exactly one preview, not a replacement draft or modal.
  sendBtn.click();
  const stale = doc.querySelector('[data-p0-guard-confirm]');
  setEditableText(doc, composer, 'Different price');
  stale.click();
  assert.equal(clickSends, 1);
  setEditableText(doc, composer, '新的报价');
  sendBtn.click();
  stale.click();
  assert.equal(clickSends, 1);
  assert.ok(doc.querySelector('[data-p0-guard-modal]'));
  doc.querySelector('[data-p0-guard-cancel]').click();

  // 3) English-only text passes immediately without modal
  setEditableText(doc, composer, 'Price is $100 FOB.');
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 2);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // 4) +86 phone exempts Chinese text
  guard.setContext({chatKey: 'cn-phone', phone: '+86 13800138000', language: 'en'});
  setEditableText(doc, composer, '你好，国内客户');
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 3);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // 5) zh / zh-CN language exempts Chinese text even with foreign phone
  guard.setContext({chatKey: 'zh-lang', phone: '+44 7700 900123', language: 'zh-CN'});
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 4);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // 6) Guard disabled lets Chinese text pass
  guard.setContext({chatKey: 'uk-2', phone: '+44 7700 900123', language: 'en', enabled: false});
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true}));
  assert.equal(enterSends, 5);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);
});

test('/shortcut popup ranks candidates, supports Arrow+Tab, Enter without triggering guard, click insert, and ignores URLs', t => {
  const env = createStandaloneEnv();
  t.after(() => env.dom.window.close());
  const {w, doc} = env;
  const composer = doc.querySelector('[contenteditable="true"]');

  let sendCount = 0;
  composer.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.defaultPrevented) sendCount++; });

  // Mount slash BEFORE guard (same order as createController)
  const slash = w.TradeP0UI.mountSlashComplete({
    document: doc,
    chatKey: 'c1',
    getPhrases: () => SAMPLE_PHRASES
  });
  const guard = w.TradeP0UI.mountComposerGuard({
    document: doc,
    chatKey: 'c1',
    phone: '+44 7700 900123',
    language: 'en',
    enabled: true
  });
  t.after(() => { slash.destroy(); guard.destroy(); });

  // Typing /hi opens ranked candidates: HI -> History -> 报价 (product HiFi)
  setEditableText(doc, composer, 'Hey /hi', 7);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  const popup = doc.querySelector('[data-p0-slash-popup]');
  assert.ok(popup);
  const items = [...popup.querySelectorAll('[data-p0-slash-item]')];
  assert.equal(items.length, 3);
  assert.match(items[0].textContent, /HI/);
  assert.match(items[1].textContent, /History/);
  assert.match(items[2].textContent, /报价/);

  // ArrowDown selects History, Tab replaces only /hi
  composer.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'ArrowDown', bubbles: true, cancelable: true}));
  assert.equal(slash.getActiveIndex(), 1);
  const tabEv = new w.KeyboardEvent('keydown', {key: 'Tab', bubbles: true, cancelable: true});
  composer.dispatchEvent(tabEv);
  assert.equal(tabEv.defaultPrevented, true);
  assert.equal(composer.textContent, 'Hey Past');
  assert.equal(doc.querySelector('[data-p0-slash-popup]'), null);

  // /报 + Enter completes into English target and does NOT trigger Chinese guard or send
  setEditableText(doc, composer, 'Note: /报!', 8);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.ok(doc.querySelector('[data-p0-slash-popup]'));
  const enterEv = new w.KeyboardEvent('keydown', {key: 'Enter', bubbles: true, cancelable: true});
  composer.dispatchEvent(enterEv);
  assert.equal(enterEv.defaultPrevented, true);
  assert.equal(composer.textContent, 'Note: Price!');
  assert.equal(sendCount, 0);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // Clicking candidate inserts it
  setEditableText(doc, composer, '/hi', 3);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  doc.querySelector('[data-p0-slash-item="0"]').click();
  assert.equal(composer.textContent, 'Hello 👋\nWelcome');
  assert.equal(doc.querySelector('[data-p0-slash-popup]'), null);

  // URL does not open popup and does not consume Tab
  setEditableText(doc, composer, 'https://hi', 10);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.equal(doc.querySelector('[data-p0-slash-popup]'), null);
  const urlTab = new w.KeyboardEvent('keydown', {key: 'Tab', bubbles: true, cancelable: true});
  composer.dispatchEvent(urlTab);
  assert.equal(urlTab.defaultPrevented, false);
});

test('content-body integration mounts P0 UI in sidebar & composer and isolates/cleans up state on chat switch', async t => {
  const dom = new JSDOM(
    '<body><div id="main"><header id="anchor"></header><footer><div role="textbox" contenteditable="true" data-testid="conversation-compose-box-input"></div><button type="button" data-testid="compose-btn-send">Send</button></footer></div></body>',
    {runScripts: 'outside-only', url: 'https://web.whatsapp.com/'}
  );
  t.after(() => dom.window.close());
  const w = dom.window;
  const doc = w.document;
  w.structuredClone = structuredClone;

  let currentChat = {
    title: '+60 12 345 6789',
    fingerprint: 'chat-my',
    identity: 'phone:+60123456789'
  };
  let clickSends = 0;
  const composer = doc.querySelector('[contenteditable="true"]');
  const sendBtn = doc.querySelector('[data-testid="compose-btn-send"]');
  sendBtn.addEventListener('click', e => { if (!e.defaultPrevented) clickSends++; });

  const storedDb = {
    version: 1,
    account: '默认工作区',
    customers: {},
    bindings: {},
    phrases: SAMPLE_PHRASES.slice(0, 3).map(p => ({...p, language: 'en', updatedAt: '2026-12-27T00:00:00.000Z'}))
  };

  w.chrome = {
    runtime: {
      sendMessage: async m => (m.type === 'trade-ai-config-status' ? {ok: true, data: {hasKey: false}} : {ok: false}),
      getManifest: () => ({host_permissions: []})
    },
    storage: {
      local: {
        get: async () => ({'trade-companion-v1': structuredClone(storedDb)}),
        set: async () => {}
      },
      onChanged: {addListener() {}}
    }
  };

  for (const file of [
    'vendor/libphonenumber-min.js',
    'vendor/country-zones.js',
    'src/core.js',
    'src/enrichment.js',
    'src/business.js',
    'src/translation.js',
    'src/fx-data.js',
    'src/currency.js',
    'src/composer-guard.js',
    'src/p0-ui.js'
  ]) {
    w.eval(read(file));
  }

  w.TradeAdapters = {
    whatsapp: {
      platform: 'whatsapp',
      context: () => ({
        platform: 'whatsapp',
        title: currentChat.title,
        fingerprint: currentChat.fingerprint,
        identity: currentChat.identity,
        anchor: doc.querySelector('#anchor')
      }),
      profileNumber: () => null,
      rows: () => [],
      messages: () => [],
      applyTranslations() {},
      fillComposer: async () => true
    }
  };

  w.eval('const BUILD_VERSION="test";const STYLES="";' + read('source/content-body.js'));
  await tick();
  await tick();

  // Open assistant panel from header pill
  const shadow = doc.querySelector('#trade-companion-root').shadowRoot;
  doc.querySelector('[data-trade-companion]').shadowRoot.querySelector('[data-view="assistant"]').click();
  await tick();

  // Chat A (Malaysia +60): FX calculator mounted in sidebar with USD -> MYR
  const fxA = shadow.querySelector('[data-p0-fx]');
  assert.ok(fxA, 'FX calculator must mount in sidebar slot');
  assert.equal(fxA.querySelector('[data-p0-fx-from]').value, 'USD');
  assert.equal(fxA.querySelector('[data-p0-fx-to]').value, 'MYR');
  assert.equal(fxA.querySelector('[data-p0-fx-result]').textContent, 'RM445.00 MYR');

  // Insert FX result into assistant draft
  fxA.querySelector('[data-p0-fx-amount]').value = '50';
  fxA.querySelector('[data-p0-fx-amount]').dispatchEvent(new w.Event('input', {bubbles: true}));
  fxA.querySelector('[data-p0-fx-insert]').click();
  assert.equal(shadow.querySelector('[data-draft-zh]').value, 'RM222.50 MYR');

  // Open BOTH slash popup and Chinese send guard modal in Chat A
  setEditableText(doc, composer, '/hi', 3);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.ok(doc.querySelector('[data-p0-slash-popup]'));

  setEditableText(doc, composer, '价格是 50 美元');
  sendBtn.click();
  assert.equal(clickSends, 0);
  assert.ok(doc.querySelector('[data-p0-guard-modal]'));

  // Re-open slash popup alongside guard modal (testing cleanup of both on switch)
  setEditableText(doc, composer, '/hi', 3);
  composer.dispatchEvent(new w.Event('input', {bubbles: true}));
  assert.ok(doc.querySelector('[data-p0-slash-popup]'));

  // Switch to Chat B (+86 China): must clean up modal & popup, reset FX to CNY, and exempt Chinese send!
  currentChat = {
    title: '+86 138 0013 8000',
    fingerprint: 'chat-cn',
    identity: 'phone:+8613800138000'
  };
  // Trigger MutationObserver + wait past 180ms debounce
  doc.body.appendChild(doc.createElement('div'));
  await new Promise(r => setTimeout(r, 240));

  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null, 'chat switch must close open guard modal');
  assert.equal(doc.querySelector('[data-p0-slash-popup]'), null, 'chat switch must close open slash popup');

  const fxB = shadow.querySelector('[data-p0-fx]');
  assert.ok(fxB);
  assert.equal(fxB.querySelector('[data-p0-fx-amount]').value, '100', 'chat switch must reset FX draft amount');
  assert.equal(fxB.querySelector('[data-p0-fx-to]').value, 'CNY');
  assert.equal(fxB.querySelector('[data-p0-fx-result]').textContent, '¥725.00 CNY');
  assert.match(fxB.querySelector('[data-p0-guard-toggle]').textContent, /豁免/);

  // Sending Chinese in +86 chat passes through immediately without confirmation modal
  setEditableText(doc, composer, '你好，国内报价');
  sendBtn.click();
  assert.equal(clickSends, 1);
  assert.equal(doc.querySelector('[data-p0-guard-modal]'), null);

  // Switch to Chat C (+49 Germany): FX switches to EUR and guard intercepts Chinese again
  currentChat = {
    title: '+49 151 23456789',
    fingerprint: 'chat-de',
    identity: 'phone:+4915123456789'
  };
  doc.body.appendChild(doc.createElement('div'));
  await new Promise(r => setTimeout(r, 240));

  const fxC = shadow.querySelector('[data-p0-fx]');
  assert.equal(fxC.querySelector('[data-p0-fx-to]').value, 'EUR');
  assert.equal(fxC.querySelector('[data-p0-fx-result]').textContent, '€92.00 EUR');
  setEditableText(doc, composer, '你好德国客户');
  sendBtn.click();
  assert.equal(clickSends, 1);
  assert.ok(doc.querySelector('[data-p0-guard-modal]'));
});
