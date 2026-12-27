/* Pure quote expiry evaluation, urgency sorting, and XSS-safe badge rendering. Zero dependencies. */
(function (g) {
  'use strict';

  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const EXPIRING_THRESHOLD_DAYS = 3;
  const MAX_VALID_DAYS = 365000;

  const STATUS_PRIORITY = Object.freeze({
    expired: 0,
    expiring: 1,
    valid: 2,
    invalid: 3
  });

  const TONE_BY_STATUS = Object.freeze({
    expired: 'red',
    expiring: 'amber',
    valid: 'green',
    invalid: 'muted'
  });

  const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?(?:(Z|z)|([+-])(\d{2}):?(\d{2}))?)?$/;

  function isLeapYear(year) {
    return Number.isInteger(year) && ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0);
  }

  function daysInMonth(year, month) {
    if (month === 2) return isLeapYear(year) ? 29 : 28;
    if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
    if (month >= 1 && month <= 12) return 31;
    return 0;
  }

  function formatIsoDate(year, month, day) {
    return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function toDayIndex(year, month, day) {
    const d = new Date(0);
    d.setUTCFullYear(year, month - 1, day);
    return Math.floor(d.getTime() / MS_PER_DAY);
  }

  function fromDayIndex(dayIndex) {
    const d = new Date(dayIndex * MS_PER_DAY);
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    if (!Number.isInteger(year) || year < 1 || year > 9999) return null;
    return {
      year,
      month,
      day,
      dayIndex,
      iso: formatIsoDate(year, month, day)
    };
  }

  function makeCalendarDate(year, month, day) {
    if (!Number.isInteger(year) || year < 1 || year > 9999) return null;
    if (!Number.isInteger(month) || month < 1 || month > 12) return null;
    const maxDay = daysInMonth(year, month);
    if (!Number.isInteger(day) || day < 1 || day > maxDay) return null;
    return {
      year,
      month,
      day,
      dayIndex: toDayIndex(year, month, day),
      iso: formatIsoDate(year, month, day)
    };
  }

  function parseCalendarDate(value) {
    if (value instanceof Date) {
      if (!Number.isFinite(value.getTime())) return null;
      return makeCalendarDate(value.getFullYear(), value.getMonth() + 1, value.getDate());
    }
    if (typeof value !== 'string') return null;
    const text = value.trim();
    if (!text) return null;

    const match = ISO_DATE_RE.exec(text);
    if (!match) return null;

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    if (match[4] !== undefined) {
      const hour = Number(match[4]);
      const minute = Number(match[5]);
      const second = match[6] !== undefined ? Number(match[6]) : 0;
      if (hour > 23 || minute > 59 || second > 59) return null;
    }

    if (match[9] !== undefined) {
      const tzHour = Number(match[10]);
      const tzMinute = Number(match[11]);
      if (tzHour > 23 || tzMinute > 59) return null;
    }

    return makeCalendarDate(year, month, day);
  }

  function parseNowDate(now) {
    if (now === undefined) return parseCalendarDate(new Date());
    if (typeof now === 'number') {
      if (!Number.isFinite(now)) return null;
      return parseCalendarDate(new Date(now));
    }
    return parseCalendarDate(now);
  }

  function hasExplicitValue(value) {
    if (value === undefined || value === null) return false;
    if (typeof value === 'string' && value.trim() === '') return false;
    return true;
  }

  function parseValidDays(value) {
    if (typeof value === 'number') {
      return Number.isInteger(value) && value >= 0 && value <= MAX_VALID_DAYS ? value : null;
    }
    if (typeof value === 'string') {
      const text = value.trim();
      if (!/^\d+$/.test(text)) return null;
      const num = Number(text);
      return Number.isSafeInteger(num) && num >= 0 && num <= MAX_VALID_DAYS ? num : null;
    }
    return null;
  }

  function resolveExpiryDate(quote) {
    if (!quote || typeof quote !== 'object' || Array.isArray(quote)) return null;

    if (hasExplicitValue(quote.expiresAt)) {
      const parsed = parseCalendarDate(quote.expiresAt);
      return parsed ? {date: parsed, source: 'expiresAt'} : null;
    }

    let baseRaw;
    let source;
    if (hasExplicitValue(quote.createdAt)) {
      baseRaw = quote.createdAt;
      source = 'createdAt';
    } else if (hasExplicitValue(quote.date)) {
      baseRaw = quote.date;
      source = 'date';
    } else {
      return null;
    }

    const baseDate = parseCalendarDate(baseRaw);
    const validDays = parseValidDays(quote.validDays);
    if (!baseDate || validDays === null) return null;

    const expiryDate = fromDayIndex(baseDate.dayIndex + validDays);
    return expiryDate ? {date: expiryDate, source} : null;
  }

  function invalidEvaluation() {
    return {
      status: 'invalid',
      daysLeft: null,
      tone: TONE_BY_STATUS.invalid,
      label: '日期无效',
      expiresAt: null,
      source: null
    };
  }

  function evaluateQuoteExpiry(quote, now) {
    const today = parseNowDate(now);
    const resolved = resolveExpiryDate(quote);
    if (!today || !resolved) return invalidEvaluation();

    const daysLeft = resolved.date.dayIndex - today.dayIndex;
    let status;
    let label;
    if (daysLeft < 0) {
      status = 'expired';
      label = `已过期 ${Math.abs(daysLeft)} 天`;
    } else if (daysLeft <= EXPIRING_THRESHOLD_DAYS) {
      status = 'expiring';
      label = daysLeft === 0 ? '今日到期' : `剩余 ${daysLeft} 天`;
    } else {
      status = 'valid';
      label = `剩余 ${daysLeft} 天`;
    }

    return {
      status,
      daysLeft,
      tone: TONE_BY_STATUS[status],
      label,
      expiresAt: resolved.date.iso,
      source: resolved.source
    };
  }

  function sortQuotesByUrgency(list, now) {
    if (!Array.isArray(list)) return [];
    const fixedNow = parseNowDate(now);
    const referenceNow = fixedNow ? fixedNow.iso : now;

    return list
      .map((quote, index) => ({
        quote,
        index,
        evaluation: evaluateQuoteExpiry(quote, referenceNow)
      }))
      .sort((a, b) => {
        const pa = STATUS_PRIORITY[a.evaluation.status];
        const pb = STATUS_PRIORITY[b.evaluation.status];
        if (pa !== pb) return pa - pb;
        if (
          a.evaluation.daysLeft !== null &&
          b.evaluation.daysLeft !== null &&
          a.evaluation.daysLeft !== b.evaluation.daysLeft
        ) {
          return a.evaluation.daysLeft - b.evaluation.daysLeft;
        }
        return a.index - b.index;
      })
      .map(item => item.quote);
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderQuoteExpiryBadge(quote, now, options) {
    const opts = options && typeof options === 'object' ? options : {};
    const result = evaluateQuoteExpiry(quote, now);
    const quoteNumber = quote && typeof quote === 'object' && typeof quote.number === 'string'
      ? quote.number.trim()
      : '';

    let text = result.label;
    if (typeof opts.prefix === 'string' && opts.prefix.trim()) {
      text = `${opts.prefix.trim()} · ${result.label}`;
    } else if (opts.showNumber && quoteNumber) {
      text = `${quoteNumber} · ${result.label}`;
    }

    let title;
    if (typeof opts.title === 'string' && opts.title.trim()) {
      title = opts.title.trim();
    } else if (result.status === 'invalid') {
      title = quoteNumber ? `${quoteNumber} · 报价到期日期无效` : '报价到期日期无效';
    } else {
      title = quoteNumber
        ? `${quoteNumber} · 到期日 ${result.expiresAt} · ${result.label}`
        : `到期日 ${result.expiresAt} · ${result.label}`;
    }

    const extraClass = typeof opts.className === 'string' ? opts.className.trim() : '';
    const classes = extraClass
      ? `quote-expiry-badge quote-expiry-badge--${result.tone} ${extraClass}`
      : `quote-expiry-badge quote-expiry-badge--${result.tone}`;

    const attrs = [
      `class="${escapeHtml(classes)}"`,
      `data-status="${result.status}"`,
      `data-tone="${result.tone}"`
    ];
    if (result.daysLeft !== null) {
      attrs.push(`data-days-left="${result.daysLeft}"`);
    }
    if (result.expiresAt !== null) {
      attrs.push(`data-expires-at="${result.expiresAt}"`);
    }
    attrs.push(`title="${escapeHtml(title)}"`);

    return `<span ${attrs.join(' ')}>${escapeHtml(text)}</span>`;
  }

  const api = Object.freeze({
    EXPIRING_THRESHOLD_DAYS,
    STATUS_PRIORITY,
    TONE_BY_STATUS,
    isLeapYear,
    escapeHtml,
    parseCalendarDate,
    resolveExpiryDate,
    evaluateQuoteExpiry,
    sortQuotesByUrgency,
    renderQuoteExpiryBadge
  });

  g.TradeCompanionQuoteExpiry = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
