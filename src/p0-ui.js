/* Modular P0 UI widgets: sidebar FX quick calculator, Chinese send guard modal, and /shortcut Tab popup. */
(function (g) {
  'use strict';

  const LAYER_ID = 'trade-companion-p0-layer';
  const FX_STYLE_ATTR = 'data-tc-p0-fx-style';
  const OVERLAY_STYLE_ATTR = 'data-tc-p0-overlay-style';
  const GUARD_PREF_KEY = 'trade_companion_cn_guard_enabled_v1';
  const COMMON_CURRENCIES = [
    'USD', 'CNY', 'EUR', 'GBP', 'MYR', 'AED', 'SAR', 'BRL', 'JPY', 'MXN',
    'ARS', 'IDR', 'SGD', 'HKD', 'AUD', 'CAD', 'RUB', 'INR', 'KRW', 'THB', 'VND'
  ];

  const FX_CSS = [
    '[data-p0-fx]{--p0-bg:#fff;--p0-surface:#f5f7f6;--p0-line:#dfe5e2;--p0-text:#172420;--p0-muted:#63716c;--p0-accent:#087a60;--p0-accent-soft:#edf6f2;--p0-warn:#ae3b32;--p0-warn-bg:#fff1ef;margin-top:12px;padding:10px;border:1px solid var(--p0-line);border-radius:8px;background:var(--p0-surface);color:var(--p0-text);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;font-size:12px;line-height:1.4;box-sizing:border-box}',
    '[data-p0-fx] *{box-sizing:border-box;font-family:inherit}',
    '[data-p0-fx][data-theme="dark"],body.dark [data-p0-fx]{--p0-bg:#20272b;--p0-surface:#293237;--p0-line:#3a444a;--p0-text:#eef1f3;--p0-muted:#abb5ba;--p0-accent:#63cba9;--p0-accent-soft:#253e35;--p0-warn:#f28b82;--p0-warn-bg:#3c2324}',
    '.tc-p0-fx-head{display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap}',
    '.tc-p0-fx-head strong{font-size:12px;font-weight:700}',
    '.tc-p0-fx-rate{font-size:11px;color:var(--p0-muted)}',
    '.tc-p0-fx-tag{font-size:10px;padding:1px 5px;border-radius:4px;background:var(--p0-accent-soft);color:var(--p0-accent);font-weight:600}',
    '.tc-p0-fx-spacer{flex:1}',
    '.tc-p0-fx-pill{font-size:10px;padding:2px 6px;border-radius:999px;border:1px solid var(--p0-line);background:var(--p0-bg);color:var(--p0-muted);cursor:pointer}',
    '.tc-p0-fx-pill.on{color:var(--p0-accent);border-color:var(--p0-accent);background:var(--p0-accent-soft)}',
    '.tc-p0-fx-row{display:grid;grid-template-columns:minmax(72px,1.2fr) minmax(66px,.85fr) 26px minmax(66px,.85fr);gap:5px;align-items:center}',
    '.tc-p0-fx-input,.tc-p0-fx-select{width:100%;min-width:0;height:30px;padding:4px 7px;border:1px solid var(--p0-line);border-radius:6px;background:var(--p0-bg);color:var(--p0-text);font-size:12px}',
    '.tc-p0-fx-swap{width:26px;height:30px;border:1px solid var(--p0-line);border-radius:6px;background:var(--p0-bg);color:var(--p0-accent);font-size:13px;font-weight:700;cursor:pointer;padding:0;display:inline-flex;align-items:center;justify-content:center}',
    '.tc-p0-fx-swap:hover{border-color:var(--p0-accent);background:var(--p0-accent-soft)}',
    '.tc-p0-fx-foot{display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap}',
    '.tc-p0-fx-result{font-size:14px;font-weight:700;color:var(--p0-accent);overflow-wrap:anywhere}',
    '.tc-p0-fx-btn{font-size:11px;padding:3px 7px;border:1px solid var(--p0-line);border-radius:5px;background:var(--p0-bg);color:var(--p0-text);cursor:pointer}',
    '.tc-p0-fx-btn:hover{border-color:var(--p0-accent);color:var(--p0-accent)}',
    '.tc-p0-fx-btn.primary{background:var(--p0-accent);border-color:var(--p0-accent);color:#fff}',
    '[data-p0-fx][data-theme="dark"] .tc-p0-fx-btn.primary,body.dark [data-p0-fx] .tc-p0-fx-btn.primary{color:#142b22}',
    '.tc-p0-fx-lock{display:flex;align-items:center;gap:5px;margin-top:7px;padding-top:7px;border-top:1px dashed var(--p0-line)}',
    '.tc-p0-fx-lock[hidden]{display:none}',
    '.tc-p0-fx-lock .tc-p0-fx-input{flex:1;height:26px}',
    '.tc-p0-fx-error{margin-top:6px;padding:5px 7px;border-radius:5px;background:var(--p0-warn-bg);color:var(--p0-warn);font-size:11px}',
    '.tc-p0-fx-error[hidden]{display:none}'
  ].join('');

  const OVERLAY_CSS = [
    '.tc-p0-layer{--p0-bg:#fff;--p0-surface:#f5f7f6;--p0-line:#dfe5e2;--p0-text:#172420;--p0-muted:#63716c;--p0-accent:#087a60;--p0-accent-soft:#edf6f2;--p0-warn:#c53929;--p0-warn-bg:#fff1ef;position:fixed;inset:0;pointer-events:none;z-index:2147483002;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;font-size:13px;line-height:1.45;color:var(--p0-text)}',
    '.tc-p0-layer[data-theme="dark"],body.dark .tc-p0-layer{--p0-bg:#20272b;--p0-surface:#293237;--p0-line:#3a444a;--p0-text:#eef1f3;--p0-muted:#abb5ba;--p0-accent:#63cba9;--p0-accent-soft:#253e35;--p0-warn:#f28b82;--p0-warn-bg:#3c2324}',
    '.tc-p0-layer *{box-sizing:border-box;font-family:inherit}',
    '.tc-p0-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;pointer-events:auto}',
    '.tc-p0-dialog{width:360px;max-width:calc(100vw - 24px);background:var(--p0-bg);color:var(--p0-text);border:1px solid var(--p0-line);border-radius:10px;box-shadow:0 16px 40px rgba(0,0,0,.35);padding:14px 16px}',
    '.tc-p0-dialog-title{font-size:14px;font-weight:700;color:var(--p0-warn);margin:0 0 6px}',
    '.tc-p0-dialog-desc{font-size:12px;color:var(--p0-muted);margin:0 0 10px}',
    '.tc-p0-dialog-preview{font-size:12px;padding:8px 10px;border-radius:6px;background:var(--p0-surface);border:1px solid var(--p0-line);max-height:110px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;margin-bottom:12px}',
    '.tc-p0-dialog-actions{display:flex;justify-content:flex-end;gap:8px}',
    '.tc-p0-btn{padding:6px 12px;border-radius:6px;border:1px solid var(--p0-line);background:var(--p0-bg);color:var(--p0-text);font-size:12px;cursor:pointer}',
    '.tc-p0-btn:hover{background:var(--p0-surface)}',
    '.tc-p0-btn.danger{background:var(--p0-warn);border-color:var(--p0-warn);color:#fff;font-weight:600}',
    '.tc-p0-layer[data-theme="dark"] .tc-p0-btn.danger,body.dark .tc-p0-layer .tc-p0-btn.danger{color:#1b1212}',
    '.tc-p0-slash{position:fixed;min-width:260px;max-width:min(420px,calc(100vw - 24px));background:var(--p0-bg);color:var(--p0-text);border:1px solid var(--p0-line);border-radius:8px;box-shadow:0 12px 30px rgba(0,0,0,.28);overflow:hidden;pointer-events:auto}',
    '.tc-p0-slash-list{max-height:220px;overflow:auto;padding:4px}',
    '.tc-p0-slash-item{width:100%;display:block;text-align:left;border:0;background:transparent;color:var(--p0-text);padding:6px 8px;border-radius:6px;cursor:pointer}',
    '.tc-p0-slash-item:hover,.tc-p0-slash-item.active{background:var(--p0-accent-soft)}',
    '.tc-p0-slash-item-top{display:flex;align-items:center;gap:6px}',
    '.tc-p0-slash-title{font-size:12px;font-weight:700;color:var(--p0-accent)}',
    '.tc-p0-slash-cat{font-size:10px;color:var(--p0-muted);background:var(--p0-surface);padding:1px 5px;border-radius:4px}',
    '.tc-p0-slash-target{font-size:12px;color:var(--p0-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}',
    '.tc-p0-slash-hint{padding:5px 9px;border-top:1px solid var(--p0-line);background:var(--p0-surface);font-size:10px;color:var(--p0-muted)}'
  ].join('');

  function isDarkTheme(doc) {
    const d = doc || g.document;
    return Boolean(d?.body?.classList?.contains('dark'));
  }

  function observeTheme(doc, onThemeChange) {
    const d = doc || g.document;
    const sync = () => onThemeChange(isDarkTheme(d) ? 'dark' : 'light');
    sync();
    const MO = d?.defaultView?.MutationObserver || g.MutationObserver;
    if (!d?.body || typeof MO !== 'function') return {sync, disconnect() {}};
    const observer = new MO(sync);
    observer.observe(d.body, {attributes: true, attributeFilter: ['class']});
    return {sync, disconnect() { observer.disconnect(); }};
  }

  function ensureStyle(rootNode, doc, attr, cssText) {
    if (!rootNode || !doc) return;
    const container = rootNode === doc ? (doc.head || doc.documentElement) : rootNode;
    if (!container || container.querySelector?.(`style[${attr}]`)) return;
    const style = doc.createElement('style');
    style.setAttribute(attr, '1');
    style.textContent = cssText;
    container.appendChild(style);
  }

  function ensureLayer(doc, portalRoot) {
    if (portalRoot) {
      ensureStyle(portalRoot.getRootNode?.() || doc, doc, OVERLAY_STYLE_ATTR, OVERLAY_CSS);
      return {layer: portalRoot, owned: false};
    }
    ensureStyle(doc, doc, OVERLAY_STYLE_ATTR, OVERLAY_CSS);
    let layer = doc.getElementById(LAYER_ID);
    if (!layer) {
      layer = doc.createElement('div');
      layer.id = LAYER_ID;
      layer.className = 'tc-p0-layer';
      layer.setAttribute('data-tc-p0-ui', '1');
      layer.dataset.theme = isDarkTheme(doc) ? 'dark' : 'light';
      (doc.documentElement || doc.body).appendChild(layer);
      return {layer, owned: true};
    }
    layer.dataset.theme = isDarkTheme(doc) ? 'dark' : 'light';
    return {layer, owned: false};
  }

  function findComposer(doc) {
    const d = doc || g.document;
    if (!d) return null;
    return d.querySelector(
      '#main footer [contenteditable="true"], #main [data-testid="conversation-compose-box-input"], #main footer textarea, #main footer input'
    );
  }

  function findSendButton(doc) {
    const d = doc || g.document;
    if (!d) return null;
    const direct = d.querySelector(
      '#main footer button[data-testid="compose-btn-send"], #main footer [data-testid="send"], #main footer button[aria-label="Send"], #main footer button[aria-label="发送"], #main footer [data-p0-send-btn]'
    );
    if (direct) return direct;
    const icon = d.querySelector('#main footer span[data-icon="send"], #main footer [data-icon="wds-ic-send-filled"]');
    return icon ? (icon.closest('button, [role="button"]') || icon) : null;
  }

  function isTextInput(el) {
    return Boolean(el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT'));
  }

  function normalizeText(value) {
    return String(value ?? '')
      .replace(/\r\n/g, '\n')
      .replace(/\u00a0/g, ' ')
      .replace(/[\u200b\ufeff]/g, '');
  }

  function readComposerText(el) {
    if (!el) return '';
    if (isTextInput(el)) return normalizeText(el.value);
    return normalizeText(el.innerText ?? el.textContent ?? '');
  }

  function readComposerCaret(el) {
    if (!el) return null;
    if (isTextInput(el)) {
      const text = String(el.value ?? '');
      const start = typeof el.selectionStart === 'number' ? el.selectionStart : text.length;
      const end = typeof el.selectionEnd === 'number' ? el.selectionEnd : start;
      if (start !== end) return null;
      return {text, caret: start};
    }
    const text = String(el.textContent ?? '');
    const doc = el.ownerDocument || g.document;
    const sel = doc?.getSelection?.();
    if (sel && sel.rangeCount > 0 && sel.anchorNode && el.contains(sel.anchorNode)) {
      if (!sel.isCollapsed) return null;
      try {
        const range = doc.createRange();
        range.selectNodeContents(el);
        range.setEnd(sel.anchorNode, sel.anchorOffset);
        return {text, caret: range.toString().length};
      } catch {
        return {text, caret: text.length};
      }
    }
    return {text, caret: text.length};
  }

  function locateTextOffset(root, targetOffset) {
    const doc = root.ownerDocument || g.document;
    const walker = doc.createTreeWalker(root, 4 /* NodeFilter.SHOW_TEXT */);
    let offset = 0;
    let node = walker.nextNode();
    let lastNode = null;
    while (node) {
      const len = node.nodeValue.length;
      if (offset + len >= targetOffset) {
        return {node, offset: Math.max(0, targetOffset - offset)};
      }
      offset += len;
      lastNode = node;
      node = walker.nextNode();
    }
    if (lastNode) return {node: lastNode, offset: lastNode.nodeValue.length};
    return {node: root, offset: root.childNodes.length};
  }

  function applyComposerReplacement(el, start, end, replacement, nextText, nextCaret) {
    const doc = el.ownerDocument || g.document;
    const win = doc?.defaultView || g;
    const EventCtor = win.Event || Event;
    if (isTextInput(el)) {
      el.value = nextText;
      if (typeof el.setSelectionRange === 'function') {
        try { el.setSelectionRange(nextCaret, nextCaret); } catch {}
      }
      el.dispatchEvent(new EventCtor('input', {bubbles: true}));
      return;
    }
    let appliedViaCommand = false;
    try {
      const sel = doc?.getSelection?.();
      if (sel && typeof doc.execCommand === 'function') {
        const sPos = locateTextOffset(el, start);
        const ePos = locateTextOffset(el, end);
        const range = doc.createRange();
        range.setStart(sPos.node, sPos.offset);
        range.setEnd(ePos.node, ePos.offset);
        sel.removeAllRanges();
        sel.addRange(range);
        if (doc.execCommand('insertText', false, replacement) && String(el.textContent ?? '') === nextText) {
          appliedViaCommand = true;
        }
      }
    } catch {}
    if (!appliedViaCommand) {
      el.textContent = nextText;
      try {
        const sel = doc?.getSelection?.();
        if (sel) {
          const pos = locateTextOffset(el, nextCaret);
          const range = doc.createRange();
          range.setStart(pos.node, pos.offset);
          range.collapse(true);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      } catch {}
      el.dispatchEvent(new EventCtor('input', {bubbles: true}));
    }
  }

  function orderedCurrencies(currencyApi) {
    const all = currencyApi.listSupportedCurrencies();
    const common = COMMON_CURRENCIES.filter(c => all.includes(c));
    const rest = all.filter(c => !common.includes(c));
    return [...common, ...rest];
  }

  function defaultPairForCountry(currencyApi, countryCode) {
    const local = currencyApi.currencyForCountry(countryCode);
    if (local && local !== 'USD') return {from: 'USD', to: local};
    return {from: 'USD', to: 'CNY'};
  }

  function rateSourceLabel(source, stale) {
    if (source === 'manual') return '手动锁定';
    if (source === 'cache') return stale ? '缓存(待更新)' : '本地缓存';
    if (source === 'identity') return '同币种';
    return '离线参考';
  }

  function mountFxCalculator(container, options = {}) {
    if (!container) throw new Error('mountFxCalculator requires a container element.');
    const doc = options.document || container.ownerDocument || g.document;
    const currencyApi = options.currency || g.TradeCurrency || g.TradeCompanionCurrency;
    if (!currencyApi) throw new Error('TradeCurrency 未加载。');
    const engine = options.engine || currencyApi;
    const defaultAmount = options.amount !== undefined ? String(options.amount) : '100';
    const initialPair = defaultPairForCountry(currencyApi, options.countryCode || '');
    const state = options.sharedState || {
      chatKey: options.chatKey || '',
      countryCode: options.countryCode || '',
      amount: defaultAmount,
      from: options.from || initialPair.from,
      to: options.to || initialPair.to,
      customPair: Boolean(options.from || options.to),
      lockOpen: false,
      lockDraft: '',
      error: '',
      guardEnabled: options.guardEnabled !== undefined ? Boolean(options.guardEnabled) : true,
      guardExempted: Boolean(options.guardExempted)
    };

    ensureStyle(container.getRootNode?.() || doc, doc, FX_STYLE_ATTR, FX_CSS);

    const root = doc.createElement('section');
    root.className = 'tc-p0-fx';
    root.setAttribute('data-p0-fx', '1');
    root.dataset.theme = isDarkTheme(doc) ? 'dark' : 'light';

    const head = doc.createElement('div');
    head.className = 'tc-p0-fx-head';
    const titleEl = doc.createElement('strong');
    titleEl.textContent = '汇率速算';
    const rateEl = doc.createElement('span');
    rateEl.className = 'tc-p0-fx-rate';
    rateEl.setAttribute('data-p0-fx-rate', '1');
    const sourceEl = doc.createElement('span');
    sourceEl.className = 'tc-p0-fx-tag';
    sourceEl.setAttribute('data-p0-fx-source', '1');
    const spacer = doc.createElement('span');
    spacer.className = 'tc-p0-fx-spacer';
    head.append(titleEl, rateEl, sourceEl, spacer);

    let guardBtn = null;
    if (typeof options.onToggleGuard === 'function') {
      guardBtn = doc.createElement('button');
      guardBtn.type = 'button';
      guardBtn.className = 'tc-p0-fx-pill';
      guardBtn.setAttribute('data-p0-guard-toggle', '1');
      guardBtn.addEventListener('click', () => {
        state.guardEnabled = !state.guardEnabled;
        options.onToggleGuard(state.guardEnabled);
        render();
      });
      head.append(guardBtn);
    }

    const row = doc.createElement('div');
    row.className = 'tc-p0-fx-row';
    const amountInput = doc.createElement('input');
    amountInput.type = 'text';
    amountInput.inputMode = 'decimal';
    amountInput.className = 'tc-p0-fx-input';
    amountInput.setAttribute('data-p0-fx-amount', '1');
    amountInput.setAttribute('aria-label', '金额');
    amountInput.placeholder = '金额';

    const currencies = orderedCurrencies(currencyApi);
    const makeSelect = (attr, label) => {
      const sel = doc.createElement('select');
      sel.className = 'tc-p0-fx-select';
      sel.setAttribute(attr, '1');
      sel.setAttribute('aria-label', label);
      for (const code of currencies) {
        const opt = doc.createElement('option');
        opt.value = code;
        const info = currencyApi.getCurrencyInfo(code);
        opt.textContent = info ? `${code} ${info.symbol}` : code;
        sel.appendChild(opt);
      }
      return sel;
    };
    const fromSelect = makeSelect('data-p0-fx-from', '源币种');
    const swapBtn = doc.createElement('button');
    swapBtn.type = 'button';
    swapBtn.className = 'tc-p0-fx-swap';
    swapBtn.setAttribute('data-p0-fx-swap', '1');
    swapBtn.setAttribute('aria-label', '双向互换');
    swapBtn.title = '双向互换';
    swapBtn.textContent = '⇄';
    const toSelect = makeSelect('data-p0-fx-to', '目标币种');
    row.append(amountInput, fromSelect, swapBtn, toSelect);

    const foot = doc.createElement('div');
    foot.className = 'tc-p0-fx-foot';
    const resultEl = doc.createElement('span');
    resultEl.className = 'tc-p0-fx-result';
    resultEl.setAttribute('data-p0-fx-result', '1');
    const footSpacer = doc.createElement('span');
    footSpacer.className = 'tc-p0-fx-spacer';
    foot.append(resultEl, footSpacer);

    let insertBtn = null;
    if (typeof options.onInsertResult === 'function') {
      insertBtn = doc.createElement('button');
      insertBtn.type = 'button';
      insertBtn.className = 'tc-p0-fx-btn';
      insertBtn.setAttribute('data-p0-fx-insert', '1');
      insertBtn.textContent = '填入草稿';
      foot.append(insertBtn);
    }

    const lockToggleBtn = doc.createElement('button');
    lockToggleBtn.type = 'button';
    lockToggleBtn.className = 'tc-p0-fx-btn';
    lockToggleBtn.setAttribute('data-p0-fx-lock-toggle', '1');
    foot.append(lockToggleBtn);

    const lockBar = doc.createElement('div');
    lockBar.className = 'tc-p0-fx-lock';
    lockBar.setAttribute('data-p0-fx-lock-bar', '1');
    lockBar.hidden = true;
    const lockInput = doc.createElement('input');
    lockInput.type = 'text';
    lockInput.inputMode = 'decimal';
    lockInput.className = 'tc-p0-fx-input';
    lockInput.setAttribute('data-p0-fx-lock-input', '1');
    lockInput.setAttribute('aria-label', '手动锁定汇率');
    lockInput.placeholder = '输入自定义汇率';
    const lockApplyBtn = doc.createElement('button');
    lockApplyBtn.type = 'button';
    lockApplyBtn.className = 'tc-p0-fx-btn primary';
    lockApplyBtn.setAttribute('data-p0-fx-lock-apply', '1');
    lockApplyBtn.textContent = '锁定';
    const lockClearBtn = doc.createElement('button');
    lockClearBtn.type = 'button';
    lockClearBtn.className = 'tc-p0-fx-btn';
    lockClearBtn.setAttribute('data-p0-fx-lock-clear', '1');
    lockClearBtn.textContent = '解锁';
    lockBar.append(lockInput, lockApplyBtn, lockClearBtn);

    const errorEl = doc.createElement('div');
    errorEl.className = 'tc-p0-fx-error';
    errorEl.setAttribute('data-p0-fx-error', '1');
    errorEl.setAttribute('role', 'alert');
    errorEl.hidden = true;

    root.append(head, row, foot, lockBar, errorEl);
    container.replaceChildren(root);

    let lastResult = null;

    function render() {
      if (amountInput.value !== state.amount) amountInput.value = state.amount;
      fromSelect.value = state.from;
      toSelect.value = state.to;
      if (guardBtn) {
        guardBtn.className = `tc-p0-fx-pill${state.guardEnabled && !state.guardExempted ? ' on' : ''}`;
        guardBtn.textContent = state.guardExempted
          ? '中文会话豁免'
          : (state.guardEnabled ? '禁发中文 开' : '禁发中文 关');
        guardBtn.setAttribute('aria-pressed', String(state.guardEnabled));
      }

      let rateInfo = null;
      try {
        rateInfo = engine.getRate(state.from, state.to);
      } catch {
        rateInfo = null;
      }

      if (rateInfo) {
        rateEl.textContent = `1 ${rateInfo.from} = ${rateInfo.rate} ${rateInfo.to}`;
        sourceEl.textContent = rateSourceLabel(rateInfo.source, rateInfo.stale);
        sourceEl.hidden = false;
      } else {
        rateEl.textContent = '';
        sourceEl.hidden = true;
      }

      const locked = Boolean(rateInfo?.locked);
      lockToggleBtn.textContent = locked ? '已锁汇率' : '锁汇率';
      lockBar.hidden = !state.lockOpen;
      lockClearBtn.hidden = !locked;
      if (lockInput.value !== state.lockDraft) lockInput.value = state.lockDraft;

      const trimmed = state.amount.trim();
      if (!trimmed) {
        lastResult = null;
        resultEl.textContent = '—';
      } else {
        const conv = engine.safeConvert(trimmed, state.from, state.to, {grouping: true, withSymbol: true});
        if (conv.ok) {
          lastResult = conv;
          resultEl.textContent = `${conv.formatted} ${conv.to}`;
        } else {
          lastResult = null;
          resultEl.textContent = '—';
          if (!state.error) state.error = conv.error;
        }
      }

      if (insertBtn) insertBtn.disabled = !lastResult;
      if (state.error) {
        errorEl.textContent = state.error;
        errorEl.hidden = false;
      } else {
        errorEl.textContent = '';
        errorEl.hidden = true;
      }
    }

    amountInput.addEventListener('input', () => {
      state.amount = amountInput.value;
      state.error = '';
      render();
    });
    fromSelect.addEventListener('change', () => {
      state.from = fromSelect.value;
      state.customPair = true;
      state.error = '';
      render();
    });
    toSelect.addEventListener('change', () => {
      state.to = toSelect.value;
      state.customPair = true;
      state.error = '';
      render();
    });
    swapBtn.addEventListener('click', () => {
      const prevFrom = state.from;
      state.from = state.to;
      state.to = prevFrom;
      state.customPair = true;
      state.error = '';
      render();
    });
    if (insertBtn) {
      insertBtn.addEventListener('click', () => {
        if (!lastResult) return;
        options.onInsertResult(`${lastResult.formatted} ${lastResult.to}`, lastResult);
      });
    }
    lockToggleBtn.addEventListener('click', () => {
      state.lockOpen = !state.lockOpen;
      if (state.lockOpen && !state.lockDraft) {
        try { state.lockDraft = engine.getRate(state.from, state.to).rate; } catch {}
      }
      state.error = '';
      render();
    });
    lockInput.addEventListener('input', () => {
      state.lockDraft = lockInput.value;
      state.error = '';
      errorEl.textContent = '';
      errorEl.hidden = true;
    });
    lockApplyBtn.addEventListener('click', () => {
      try {
        engine.lockRate(state.from, state.to, lockInput.value);
        state.lockDraft = '';
        state.lockOpen = false;
        state.error = '';
      } catch (err) {
        state.error = err instanceof Error ? err.message : String(err);
      }
      render();
    });
    lockClearBtn.addEventListener('click', () => {
      engine.unlockRate(state.from, state.to);
      state.lockDraft = '';
      state.lockOpen = false;
      state.error = '';
      render();
    });

    const theme = observeTheme(doc, mode => { root.dataset.theme = mode; });

    function updateContext(next = {}) {
      const nextKey = next.chatKey !== undefined ? String(next.chatKey) : state.chatKey;
      const nextCountry = next.countryCode !== undefined ? String(next.countryCode || '') : state.countryCode;
      const chatChanged = nextKey !== state.chatKey;
      if (chatChanged) {
        state.chatKey = nextKey;
        state.countryCode = nextCountry;
        state.amount = defaultAmount;
        state.customPair = false;
        state.lockOpen = false;
        state.lockDraft = '';
        state.error = '';
        const pair = defaultPairForCountry(currencyApi, nextCountry);
        state.from = pair.from;
        state.to = pair.to;
      } else if (nextCountry && nextCountry !== state.countryCode) {
        state.countryCode = nextCountry;
        if (!state.customPair) {
          const pair = defaultPairForCountry(currencyApi, nextCountry);
          state.from = pair.from;
          state.to = pair.to;
        }
      }
      if (next.guardEnabled !== undefined) state.guardEnabled = Boolean(next.guardEnabled);
      if (next.guardExempted !== undefined) state.guardExempted = Boolean(next.guardExempted);
      render();
    }

    function destroy() {
      theme.disconnect();
      root.remove();
    }

    render();
    return {
      root,
      render,
      updateContext,
      getState: () => ({...state, result: lastResult}),
      syncTheme: theme.sync,
      destroy
    };
  }

  function mountComposerGuard(options = {}) {
    const doc = options.document || g.document;
    const win = doc?.defaultView || g;
    const guardApi = options.guard || g.TradeComposerGuard;
    if (!guardApi) throw new Error('TradeComposerGuard 未加载。');
    const getComposer = options.getComposer || (() => findComposer(doc));
    const getSendButton = options.getSendButton || (() => findSendButton(doc));
    const {layer} = ensureLayer(doc, options.portalRoot);
    const ctx = {
      chatKey: String(options.chatKey || ''),
      phone: String(options.phone || ''),
      language: String(options.language || ''),
      enabled: options.enabled !== undefined ? Boolean(options.enabled) : true
    };

    let modalEl = null;
    let pending = null;
    let bypass = null;
    let destroyed = false;

    const theme = observeTheme(doc, mode => {
      if (layer.dataset) layer.dataset.theme = mode;
      if (modalEl) modalEl.dataset.theme = mode;
    });

    function isComposerEvent(target) {
      const composer = getComposer();
      return Boolean(composer && target && (target === composer || composer.contains(target)));
    }

    function isSendButtonEvent(target) {
      const btn = getSendButton();
      return Boolean(btn && target && (target === btn || btn.contains(target)));
    }

    function close() {
      pending = null;
      if (modalEl) {
        modalEl.remove();
        modalEl = null;
      }
    }

    function isExempted() {
      return !guardApi.needsConfirmation('测试', {
        enabled: true,
        phone: ctx.phone,
        language: ctx.language
      });
    }

    function openModal(nextPending) {
      close();
      pending = nextPending;
      const backdrop = doc.createElement('div');
      backdrop.className = 'tc-p0-backdrop';
      backdrop.setAttribute('data-p0-guard-modal', '1');
      backdrop.setAttribute('data-tc-p0-ui', '1');
      backdrop.dataset.theme = isDarkTheme(doc) ? 'dark' : 'light';

      const dialog = doc.createElement('div');
      dialog.className = 'tc-p0-dialog';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-label', '发送中文二次确认');

      const title = doc.createElement('h3');
      title.className = 'tc-p0-dialog-title';
      title.textContent = '发送前确认 · 检测到中文内容';

      const desc = doc.createElement('p');
      desc.className = 'tc-p0-dialog-desc';
      desc.textContent = '当前客户非中文会话（未识别为 +86 或中文语言），确认直接发送这条中文消息吗？';

      const preview = doc.createElement('div');
      preview.className = 'tc-p0-dialog-preview';
      preview.setAttribute('data-p0-guard-preview', '1');
      preview.textContent = nextPending.text.length > 300
        ? nextPending.text.slice(0, 300) + '…'
        : nextPending.text;

      const actions = doc.createElement('div');
      actions.className = 'tc-p0-dialog-actions';

      const cancelBtn = doc.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'tc-p0-btn';
      cancelBtn.setAttribute('data-p0-guard-cancel', '1');
      cancelBtn.textContent = '返回修改';

      const confirmBtn = doc.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'tc-p0-btn danger';
      confirmBtn.setAttribute('data-p0-guard-confirm', '1');
      confirmBtn.textContent = '仍要发送';

      cancelBtn.addEventListener('click', () => {
        const composer = pending?.composer;
        close();
        options.onCancel?.();
        composer?.focus?.();
      });

      confirmBtn.addEventListener('click', () => {
        if (pending !== nextPending) return;
        const currentPending = pending;
        close();
        const {composer, sendButton, text, chatKey} = currentPending;
        if (chatKey !== ctx.chatKey || !composer.isConnected || composer !== getComposer() ||
            text !== readComposerText(composer)) return;
        if (currentPending.trigger === 'click' || options.preferSendButtonOnConfirm) {
          if (sendButton !== getSendButton()) return;
        }
        if (typeof options.onConfirmSend === 'function') {
          options.onConfirmSend(currentPending);
          return;
        }
        bypass = {chatKey: currentPending.chatKey, text: currentPending.text};
        try {
          if (currentPending.trigger === 'click' && currentPending.sendButton?.isConnected) {
            currentPending.sendButton.click();
          } else if (options.preferSendButtonOnConfirm && currentPending.sendButton?.isConnected) {
            currentPending.sendButton.click();
          } else if (currentPending.composer?.isConnected) {
            const KEvent = win.KeyboardEvent || KeyboardEvent;
            currentPending.composer.dispatchEvent(new KEvent('keydown', {
              key: 'Enter',
              code: 'Enter',
              keyCode: 13,
              which: 13,
              bubbles: true,
              cancelable: true
            }));
          }
        } finally {
          bypass = null;
        }
      });

      backdrop.addEventListener('click', event => {
        if (event.target === backdrop) {
          const composer = pending?.composer;
          close();
          options.onCancel?.();
          composer?.focus?.();
        }
      });

      actions.append(cancelBtn, confirmBtn);
      dialog.append(title, desc, preview, actions);
      backdrop.append(dialog);
      layer.appendChild(backdrop);
      modalEl = backdrop;
      cancelBtn.focus();
      options.onIntercept?.(nextPending);
    }

    function maybeIntercept(event, trigger) {
      if (destroyed || event.defaultPrevented) return;
      const composer = getComposer();
      if (!composer) return;
      const text = readComposerText(composer);
      if (!guardApi.needsConfirmation(text, ctx)) return;
      if (bypass && bypass.chatKey === ctx.chatKey && bypass.text === text) {
        bypass = null;
        return;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      openModal({
        chatKey: ctx.chatKey,
        text,
        trigger,
        composer,
        sendButton: getSendButton()
      });
    }

    function onKeyDown(event) {
      if (destroyed) return;
      if (modalEl && event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        const composer = pending?.composer;
        close();
        options.onCancel?.();
        composer?.focus?.();
        return;
      }
      if (
        event.key === 'Enter' &&
        !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.isComposing &&
        isComposerEvent(event.target)
      ) {
        maybeIntercept(event, 'enter');
      }
    }

    function onClick(event) {
      if (destroyed) return;
      if (isSendButtonEvent(event.target)) {
        maybeIntercept(event, 'click');
      }
    }

    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('click', onClick, true);

    function setContext(next = {}) {
      const nextKey = next.chatKey !== undefined ? String(next.chatKey) : ctx.chatKey;
      if (nextKey !== ctx.chatKey) {
        close();
        bypass = null;
        ctx.chatKey = nextKey;
      }
      if (next.phone !== undefined) ctx.phone = String(next.phone || '');
      if (next.language !== undefined) ctx.language = String(next.language || '');
      if (next.enabled !== undefined) ctx.enabled = Boolean(next.enabled);
    }

    function setEnabled(enabled) {
      ctx.enabled = Boolean(enabled);
      if (!ctx.enabled) close();
    }

    function destroy() {
      destroyed = true;
      close();
      bypass = null;
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('click', onClick, true);
      theme.disconnect();
    }

    return {
      setContext,
      setEnabled,
      isEnabled: () => ctx.enabled,
      isExempted,
      isOpen: () => Boolean(modalEl && modalEl.isConnected),
      close,
      syncTheme: theme.sync,
      destroy
    };
  }

  function mountSlashComplete(options = {}) {
    const doc = options.document || g.document;
    const win = doc?.defaultView || g;
    const guardApi = options.guard || g.TradeComposerGuard;
    if (!guardApi) throw new Error('TradeComposerGuard 未加载。');
    const getComposer = options.getComposer || (() => findComposer(doc));
    const getPhrases = typeof options.getPhrases === 'function'
      ? options.getPhrases
      : () => (Array.isArray(options.phrases) ? options.phrases : []);
    const maxItems = Number.isInteger(options.maxItems) && options.maxItems > 0 ? options.maxItems : 6;
    const {layer} = ensureLayer(doc, options.portalRoot);

    let chatKey = String(options.chatKey || '');
    let popupEl = null;
    let activeIndex = 0;
    let activeState = null; // { composer, text, caret, match, phrases }
    let destroyed = false;

    const theme = observeTheme(doc, mode => {
      if (layer.dataset) layer.dataset.theme = mode;
      if (popupEl) popupEl.dataset.theme = mode;
    });

    function isComposerTarget(target) {
      const composer = getComposer();
      return Boolean(composer && target && (target === composer || composer.contains(target)));
    }

    function close() {
      activeState = null;
      activeIndex = 0;
      if (popupEl) {
        popupEl.remove();
        popupEl = null;
      }
    }

    function positionPopup(el, composer) {
      const rect = composer.getBoundingClientRect?.();
      const vw = win.innerWidth || 1024;
      const vh = win.innerHeight || 768;
      if (rect && (rect.width > 0 || rect.height > 0)) {
        const left = Math.max(8, Math.min(rect.left, vw - 280));
        const bottom = Math.max(8, vh - rect.top + 6);
        el.style.left = `${left}px`;
        el.style.bottom = `${bottom}px`;
      } else {
        el.style.left = '16px';
        el.style.bottom = '64px';
      }
    }

    function commitIndex(index) {
      const composer = activeState?.composer || getComposer();
      if (!composer) return false;
      const current = readComposerCaret(composer);
      if (!current) {
        close();
        return false;
      }
      const phrases = getPhrases();
      const match = guardApi.matchShortcut(current.text, current.caret, phrases);
      const inserted = guardApi.insertTab(current.text, current.caret, phrases, index);
      if (!match || !inserted) {
        close();
        return false;
      }
      const phrase = match.candidates[index];
      close();
      applyComposerReplacement(composer, match.start, match.end, phrase.target, inserted.text, inserted.caret);
      options.onSelect?.(phrase, inserted);
      return true;
    }

    function renderPopup() {
      if (!activeState || !activeState.match?.candidates?.length) {
        close();
        return;
      }
      const candidates = activeState.match.candidates.slice(0, maxItems);
      if (activeIndex >= candidates.length) activeIndex = 0;
      if (activeIndex < 0) activeIndex = candidates.length - 1;

      if (!popupEl) {
        popupEl = doc.createElement('div');
        popupEl.className = 'tc-p0-slash';
        popupEl.setAttribute('data-p0-slash-popup', '1');
        popupEl.setAttribute('data-tc-p0-ui', '1');
        popupEl.setAttribute('role', 'listbox');
        popupEl.setAttribute('aria-label', '快捷词候选');
        layer.appendChild(popupEl);
      }
      popupEl.dataset.theme = isDarkTheme(doc) ? 'dark' : 'light';
      positionPopup(popupEl, activeState.composer);

      const list = doc.createElement('div');
      list.className = 'tc-p0-slash-list';
      candidates.forEach((phrase, idx) => {
        const item = doc.createElement('button');
        item.type = 'button';
        item.className = `tc-p0-slash-item${idx === activeIndex ? ' active' : ''}`;
        item.setAttribute('role', 'option');
        item.setAttribute('data-p0-slash-item', String(idx));
        item.setAttribute('aria-selected', String(idx === activeIndex));

        const top = doc.createElement('div');
        top.className = 'tc-p0-slash-item-top';
        const title = doc.createElement('span');
        title.className = 'tc-p0-slash-title';
        title.textContent = phrase.title || '快捷话术';
        top.appendChild(title);
        if (phrase.category) {
          const cat = doc.createElement('span');
          cat.className = 'tc-p0-slash-cat';
          cat.textContent = phrase.category;
          top.appendChild(cat);
        }

        const target = doc.createElement('div');
        target.className = 'tc-p0-slash-target';
        target.textContent = phrase.target;

        item.append(top, target);
        item.addEventListener('mousedown', event => event.preventDefault());
        item.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          commitIndex(idx);
        });
        list.appendChild(item);
      });

      const hint = doc.createElement('div');
      hint.className = 'tc-p0-slash-hint';
      hint.textContent = 'Tab / Enter 补全 · ↑↓ 切换 · Esc 关闭';

      popupEl.replaceChildren(list, hint);
    }

    function refresh(targetComposer) {
      if (destroyed) return false;
      const composer = targetComposer || getComposer();
      if (!composer) {
        close();
        return false;
      }
      const state = readComposerCaret(composer);
      if (!state) {
        close();
        return false;
      }
      const phrases = getPhrases();
      const match = guardApi.matchShortcut(state.text, state.caret, phrases);
      if (!match || !match.candidates.length) {
        close();
        return false;
      }
      const prevLen = activeState?.match?.candidates?.length || 0;
      activeState = {composer, text: state.text, caret: state.caret, match, phrases};
      if (activeIndex >= Math.min(match.candidates.length, maxItems) || prevLen === 0) activeIndex = 0;
      renderPopup();
      return true;
    }

    function onInput(event) {
      if (destroyed || !isComposerTarget(event.target)) return;
      refresh(getComposer());
    }

    function onKeyUp(event) {
      if (destroyed || !isComposerTarget(event.target)) return;
      if (['ArrowDown', 'ArrowUp', 'Enter', 'Tab', 'Escape'].includes(event.key)) return;
      refresh(getComposer());
    }

    function onKeyDown(event) {
      if (destroyed || !isComposerTarget(event.target)) return;
      const composer = getComposer();

      if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
        if (!activeState) refresh(composer);
        if (!activeState || !activeState.match.candidates.length) return;
        const idx = activeIndex;
        if (commitIndex(idx)) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
        return;
      }

      if (!activeState || !popupEl) return;
      const count = Math.min(activeState.match.candidates.length, maxItems);
      if (!count) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        event.stopImmediatePropagation();
        activeIndex = (activeIndex + 1) % count;
        renderPopup();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        event.stopImmediatePropagation();
        activeIndex = (activeIndex - 1 + count) % count;
        renderPopup();
      } else if (
        event.key === 'Enter' &&
        !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.isComposing
      ) {
        if (commitIndex(activeIndex)) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        close();
      }
    }

    function onDocumentClick(event) {
      if (destroyed) return;
      if (isComposerTarget(event.target)) {
        refresh(getComposer());
        return;
      }
      if (popupEl && !popupEl.contains(event.target)) {
        close();
      }
    }

    doc.addEventListener('input', onInput, true);
    doc.addEventListener('keyup', onKeyUp, true);
    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('click', onDocumentClick, true);

    function setContext(next = {}) {
      const nextKey = next.chatKey !== undefined ? String(next.chatKey) : chatKey;
      if (nextKey !== chatKey) {
        chatKey = nextKey;
        close();
      }
    }

    function destroy() {
      destroyed = true;
      close();
      doc.removeEventListener('input', onInput, true);
      doc.removeEventListener('keyup', onKeyUp, true);
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('click', onDocumentClick, true);
      theme.disconnect();
    }

    return {
      refresh,
      setContext,
      isOpen: () => Boolean(popupEl && popupEl.isConnected),
      getActiveIndex: () => activeIndex,
      close,
      syncTheme: theme.sync,
      destroy
    };
  }

  function loadGuardPref(doc) {
    try {
      const raw = (doc?.defaultView || g).localStorage?.getItem(GUARD_PREF_KEY);
      if (raw === '0' || raw === 'false') return false;
      if (raw === '1' || raw === 'true') return true;
    } catch {}
    return true;
  }

  function saveGuardPref(doc, enabled) {
    try {
      (doc?.defaultView || g).localStorage?.setItem(GUARD_PREF_KEY, enabled ? '1' : '0');
    } catch {}
  }

  function createController(options = {}) {
    const doc = options.document || g.document;
    const currencyApi = options.currency || g.TradeCurrency || g.TradeCompanionCurrency;
    const guardApi = options.guard || g.TradeComposerGuard;
    const {layer, owned} = ensureLayer(doc, options.portalRoot);
    let guardEnabled = options.guardEnabled !== undefined ? Boolean(options.guardEnabled) : loadGuardPref(doc);

    const sharedFxState = {
      chatKey: '',
      countryCode: '',
      amount: options.defaultAmount !== undefined ? String(options.defaultAmount) : '100',
      from: 'USD',
      to: 'CNY',
      customPair: false,
      lockOpen: false,
      lockDraft: '',
      error: '',
      guardEnabled,
      guardExempted: false
    };

    // Mount slash completion before send guard so Enter completes a shortcut before triggering send interception.
    const slash = guardApi
      ? mountSlashComplete({
          document: doc,
          guard: guardApi,
          portalRoot: layer,
          getComposer: options.getComposer,
          getPhrases: options.getPhrases,
          maxItems: options.maxItems,
          onSelect: options.onSelectPhrase
        })
      : null;

    const guard = guardApi
      ? mountComposerGuard({
          document: doc,
          guard: guardApi,
          portalRoot: layer,
          getComposer: options.getComposer,
          getSendButton: options.getSendButton,
          enabled: guardEnabled,
          preferSendButtonOnConfirm: options.preferSendButtonOnConfirm !== false,
          onIntercept: options.onIntercept,
          onConfirmSend: options.onConfirmSend,
          onCancel: options.onCancel
        })
      : null;

    let fxInstance = null;
    let fxSlot = null;

    function setGuardEnabled(next) {
      guardEnabled = Boolean(next);
      saveGuardPref(doc, guardEnabled);
      sharedFxState.guardEnabled = guardEnabled;
      guard?.setEnabled(guardEnabled);
      fxInstance?.render();
    }

    function syncContext(ctx = {}) {
      const chatKey = String(ctx.chatKey || '');
      const countryCode = String(ctx.countryCode || '');
      const phone = String(ctx.phone || '');
      const language = String(ctx.language || '');

      slash?.setContext({chatKey});
      guard?.setContext({chatKey, phone, language, enabled: guardEnabled});

      const guardExempted = guard ? guard.isExempted() : false;
      if (fxInstance) {
        fxInstance.updateContext({chatKey, countryCode, guardEnabled, guardExempted});
      } else {
        const chatChanged = chatKey !== sharedFxState.chatKey;
        if (chatChanged) {
          sharedFxState.chatKey = chatKey;
          sharedFxState.countryCode = countryCode;
          sharedFxState.amount = options.defaultAmount !== undefined ? String(options.defaultAmount) : '100';
          sharedFxState.customPair = false;
          sharedFxState.lockOpen = false;
          sharedFxState.lockDraft = '';
          sharedFxState.error = '';
          if (currencyApi) {
            const pair = defaultPairForCountry(currencyApi, countryCode);
            sharedFxState.from = pair.from;
            sharedFxState.to = pair.to;
          }
        } else if (countryCode && countryCode !== sharedFxState.countryCode) {
          sharedFxState.countryCode = countryCode;
          if (!sharedFxState.customPair && currencyApi) {
            const pair = defaultPairForCountry(currencyApi, countryCode);
            sharedFxState.from = pair.from;
            sharedFxState.to = pair.to;
          }
        }
        sharedFxState.guardEnabled = guardEnabled;
        sharedFxState.guardExempted = guardExempted;
      }
    }

    function mountFxSlot(slotEl) {
      if (!currencyApi) return null;
      if (!slotEl) {
        if (fxInstance && (!fxSlot || !fxSlot.isConnected)) {
          fxInstance.destroy();
          fxInstance = null;
          fxSlot = null;
        }
        return null;
      }
      if (fxInstance && fxSlot === slotEl && fxInstance.root.isConnected) {
        fxInstance.render();
        return fxInstance;
      }
      if (fxInstance) fxInstance.destroy();
      fxSlot = slotEl;
      fxInstance = mountFxCalculator(slotEl, {
        document: doc,
        currency: currencyApi,
        engine: options.engine,
        sharedState: sharedFxState,
        onInsertResult: options.onInsertFx,
        onToggleGuard: setGuardEnabled
      });
      return fxInstance;
    }

    function syncTheme() {
      const mode = isDarkTheme(doc) ? 'dark' : 'light';
      if (layer.dataset) layer.dataset.theme = mode;
      fxInstance?.syncTheme();
      guard?.syncTheme();
      slash?.syncTheme();
    }

    function destroy() {
      fxInstance?.destroy();
      fxInstance = null;
      fxSlot = null;
      guard?.destroy();
      slash?.destroy();
      if (owned) layer.remove();
    }

    return {
      syncContext,
      mountFxSlot,
      syncTheme,
      setGuardEnabled,
      getGuardEnabled: () => guardEnabled,
      getFx: () => fxInstance,
      guard,
      slash,
      layer,
      destroy
    };
  }

  const api = {
    mountFxCalculator,
    mountComposerGuard,
    mountSlashComplete,
    createController,
    isDarkTheme,
    findComposer,
    findSendButton
  };

  g.TradeP0UI = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
