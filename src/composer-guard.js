/* Pure composer decisions; offsets use UTF-16, like selectionStart. */
(function (g) {
  'use strict';
  function needsConfirmation(text, options) {
    const {enabled, phone = '', language = ''} = options || {};
    return !!enabled && typeof text === 'string' && !String(phone ?? '').trim().startsWith('+86') &&
      !/^zh(?:[-_]|$)/i.test(String(language ?? '').trim()) && /\p{Script=Han}/u.test(text);
  }

  function matchShortcut(text, caret, phrases) {
    if (typeof text !== 'string' || !Number.isInteger(caret) || caret < 0 || caret > text.length) return null;
    if (!phrases || typeof phrases[Symbol.iterator] !== 'function') return null;
    if (/^[\p{L}\p{M}\p{N}_/-]/u.test(text.slice(caret))) return null;
    const match = /(?:^|\s)\/([\p{L}\p{M}\p{N}_-]*)$/u.exec(text.slice(0, caret));
    if (!match) return null;
    const prefix = match[1].toLowerCase();
    // Exact titles first, then title and metadata prefixes. Preserve library order on ties.
    const groups = [[], [], []];
    for (const phrase of phrases) {
      if (typeof phrase?.target !== 'string' || !phrase.target.trim()) continue;
      const title = typeof phrase.title === 'string' ? phrase.title.trim().toLowerCase() : '';
      if (title && title === prefix) groups[0].push(phrase);
      else if (title && title.startsWith(prefix)) groups[1].push(phrase);
      else if ([phrase.category, phrase.product, phrase.zh, phrase.target]
        .some(value => typeof value === 'string' && value.trim().toLowerCase().startsWith(prefix))) groups[2].push(phrase);
    }
    return {start: caret - match[1].length - 1, end: caret, candidates: groups.flat()};
  }

  function insertTab(text, caret, phrases, index = 0) {
    if (!Number.isInteger(index) || index < 0) return null;
    const match = matchShortcut(text, caret, phrases);
    const phrase = match?.candidates[index];
    if (!phrase?.target) return null;
    return {text: text.slice(0, match.start) + phrase.target + text.slice(match.end),
      caret: match.start + phrase.target.length};
  }

  g.TradeComposerGuard = {needsConfirmation, matchShortcut, insertTab};
})(globalThis);
