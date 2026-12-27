(function (g) {
  'use strict';

  const marker = 'audio,[data-testid*="ptt"],[data-icon*="ptt"],[data-testid*="voice-message"],[aria-label*="voice message" i],[aria-label*="语音消息"]';
  const find = (el, selector) => el?.matches?.(selector) ? el : el?.querySelector?.(selector);
  const isVoiceBubble = el => !!find(el, marker);

  function extractVoiceAudioRef(el) {
    if (!isVoiceBubble(el)) return null;
    const audio = find(el, 'audio');
    const src = audio?.currentSrc || audio?.getAttribute('src') || audio?.querySelector('source[src]')?.getAttribute('src') || null;
    const label = find(el, '[data-testid*="duration"],[data-testid="ptt-time"]')?.textContent
      || [...el.querySelectorAll('span')].find(s => !s.closest('[data-testid="msg-meta"]') && /^\d+:\d\d$/.test(s.textContent.trim()))?.textContent;
    const time = /^(\d+):([0-5]\d)$/.exec(label?.trim());
    const seconds = audio?.duration || Number(audio?.dataset.duration || el.dataset.duration);
    const duration = Number.isFinite(seconds) && seconds > 0 ? seconds : time ? +time[1] * 60 + +time[2] : null;
    return {src, duration};
  }

  // Cache each stage separately so translation retries never re-upload successful audio.
  const speechCache = new WeakMap(), translationCache = new WeakMap();
  function run(caches, adapter, input, language, timeoutMs) {
    if (typeof adapter !== 'function') throw new Error('missing adapter');
    if (!caches.has(adapter)) caches.set(adapter, []);
    const entries = caches.get(adapter);
    const hit = entries.find(e => e.input === input && e.language === language && e.timeoutMs === timeoutMs);
    if (hit) return hit.promise;

    const controller = new AbortController();
    const {signal} = controller;
    const entry = {input, language, timeoutMs};
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const deadline = new Promise((_, reject) => {
      signal.addEventListener('abort', () => reject(new Error('timeout')), {once:true});
    });
    const work = Promise.resolve().then(() => adapter(input, {language, signal}));
    entry.promise = Promise.race([deadline, work]).then(value => {
      const text = typeof value === 'string' ? value : value?.text;
      if (typeof text !== 'string' || !text.trim()) throw new Error('empty result');
      return text.trim();
    }).catch(() => {
      const index = entries.indexOf(entry);
      if (index >= 0) entries.splice(index, 1);
      throw new Error(signal.aborted ? 'timeout' : 'failed');
    }).finally(() => clearTimeout(timer));
    entries.push(entry);
    if (entries.length > 16) entries.shift();
    return entry.promise;
  }

  // Explicit invocation only. Adapters receive (input, {language, signal}).
  async function transcribeAndTranslateVoice(audioInput, opts = {}) {
    const {stt, translate, sourceLang = 'auto', targetLang = 'zh-CN', timeoutMs = 15000} = opts;
    const input = audioInput && typeof audioInput === 'object' && 'src' in audioInput ? audioInput.src : audioInput;
    let transcript = '';
    if (!input || (typeof input === 'string' && !input.trim()) || input.size === 0 || input.byteLength === 0) {
      return {status:'error', error:'empty-audio'};
    }
    try {
      transcript = await run(speechCache, stt, input, sourceLang, timeoutMs);
      const translation = await run(translationCache, translate, transcript, targetLang, timeoutMs);
      return {status:'success', transcript, translation};
    } catch (err) {
      return {status:transcript ? 'partial' : 'error', transcript, error:err.message};
    }
  }

  const escape = text => String(text ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);

  function renderVoiceTranscriptCard({status, transcript, translation, error}) {
    const original = transcript ? '<div>原文：' + escape(transcript) + '</div>' : '';
    const reason = error === 'timeout' ? '请求超时' : error === 'empty-audio' ? '暂无音频' : transcript ? '翻译失败' : '转写失败';
    const body = status === 'loading' ? '正在转译…'
      : status === 'success' ? '<div>译文：' + escape(translation) + '</div>'
      : reason + ' <button type="button" data-action="retry-voice">重试</button>';
    return '<section class="voice-transcript" aria-live="polite">' + original + body + '</section>';
  }

  const api = {isVoiceBubble, extractVoiceAudioRef, transcribeAndTranslateVoice, renderVoiceTranscriptCard};
  g.TradeCompanionVoiceNote = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
