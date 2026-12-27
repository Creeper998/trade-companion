const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {JSDOM} = require('jsdom');

const QuoteExpiry = require('../src/quote-expiry.js');
const {
  evaluateQuoteExpiry,
  sortQuotesByUrgency,
  renderQuoteExpiryBadge,
  escapeHtml,
  isLeapYear
} = QuoteExpiry;

test('exports identical API on module.exports and globalThis.TradeCompanionQuoteExpiry (and works in browser-only global)', () => {
  assert.strictEqual(globalThis.TradeCompanionQuoteExpiry, QuoteExpiry);
  assert.equal(typeof evaluateQuoteExpiry, 'function');
  assert.equal(typeof sortQuotesByUrgency, 'function');
  assert.equal(typeof renderQuoteExpiryBadge, 'function');

  // Verify browser content-script execution without CommonJS `module`.
  const source = fs.readFileSync(path.resolve(__dirname, '../src/quote-expiry.js'), 'utf8');
  const sandbox = {};
  sandbox.globalThis = sandbox;
  vm.runInNewContext(source, sandbox);
  assert.equal(typeof sandbox.TradeCompanionQuoteExpiry.evaluateQuoteExpiry, 'function');
  assert.equal(
    sandbox.TradeCompanionQuoteExpiry.evaluateQuoteExpiry({expiresAt: '2026-05-04'}, '2026-05-01').status,
    'expiring'
  );
});

test('evaluates valid quotes from expiresAt (YYYY-MM-DD / ISO) and createdAt + validDays', () => {
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-05-10'}, '2026-05-01'),
    {
      status: 'valid',
      daysLeft: 9,
      tone: 'green',
      label: '剩余 9 天',
      expiresAt: '2026-05-10',
      source: 'expiresAt'
    }
  );

  // ISO datetime strings use calendar day without time-of-day rounding drift.
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-05-05T00:05:00Z'}, '2026-05-01T23:55:00+08:00'),
    {
      status: 'valid',
      daysLeft: 4,
      tone: 'green',
      label: '剩余 4 天',
      expiresAt: '2026-05-05',
      source: 'expiresAt'
    }
  );

  // Derives expiry from createdAt + validDays (numeric or integer string).
  assert.deepEqual(
    evaluateQuoteExpiry({createdAt: '2026-05-01T09:30:00.000Z', validDays: 10}, '2026-05-05'),
    {
      status: 'valid',
      daysLeft: 6,
      tone: 'green',
      label: '剩余 6 天',
      expiresAt: '2026-05-11',
      source: 'createdAt'
    }
  );

  assert.deepEqual(
    evaluateQuoteExpiry({date: '2026-05-01', validDays: '7'}, '2026-05-01'),
    {
      status: 'valid',
      daysLeft: 7,
      tone: 'green',
      label: '剩余 7 天',
      expiresAt: '2026-05-08',
      source: 'date'
    }
  );

  // Explicit expiresAt takes precedence over createdAt + validDays.
  assert.equal(
    evaluateQuoteExpiry({expiresAt: '2026-05-20', createdAt: '2026-05-01', validDays: 2}, '2026-05-01').daysLeft,
    19
  );
  // Blank expiresAt falls back to createdAt + validDays.
  assert.equal(
    evaluateQuoteExpiry({expiresAt: '   ', createdAt: '2026-05-01', validDays: 6}, '2026-05-01').expiresAt,
    '2026-05-07'
  );
});

test('handles 3-day expiring threshold and same-day expiry accurately', () => {
  // 4 days left is still valid (green).
  assert.equal(evaluateQuoteExpiry({expiresAt: '2026-05-05'}, '2026-05-01').status, 'valid');
  assert.equal(evaluateQuoteExpiry({expiresAt: '2026-05-05'}, '2026-05-01').tone, 'green');

  // 3 days left is expiring (amber).
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-05-04'}, '2026-05-01'),
    {
      status: 'expiring',
      daysLeft: 3,
      tone: 'amber',
      label: '剩余 3 天',
      expiresAt: '2026-05-04',
      source: 'expiresAt'
    }
  );

  // 1 day left is expiring (amber).
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-05-02'}, '2026-05-01'),
    {
      status: 'expiring',
      daysLeft: 1,
      tone: 'amber',
      label: '剩余 1 天',
      expiresAt: '2026-05-02',
      source: 'expiresAt'
    }
  );

  // Same-day expiry (daysLeft === 0) reports 今日到期.
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-05-01T00:00:00Z'}, '2026-05-01T23:59:59+08:00'),
    {
      status: 'expiring',
      daysLeft: 0,
      tone: 'amber',
      label: '今日到期',
      expiresAt: '2026-05-01',
      source: 'expiresAt'
    }
  );

  // validDays: 0 means expiring on the creation day itself.
  assert.deepEqual(
    evaluateQuoteExpiry({createdAt: '2026-05-01', validDays: 0}, '2026-05-01'),
    {
      status: 'expiring',
      daysLeft: 0,
      tone: 'amber',
      label: '今日到期',
      expiresAt: '2026-05-01',
      source: 'createdAt'
    }
  );
});

test('marks past-due quotes as expired with red tone and exact negative daysLeft', () => {
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2026-04-30'}, '2026-05-01'),
    {
      status: 'expired',
      daysLeft: -1,
      tone: 'red',
      label: '已过期 1 天',
      expiresAt: '2026-04-30',
      source: 'expiresAt'
    }
  );

  assert.deepEqual(
    evaluateQuoteExpiry({createdAt: '2026-04-10', validDays: 10}, '2026-05-01'),
    {
      status: 'expired',
      daysLeft: -11,
      tone: 'red',
      label: '已过期 11 天',
      expiresAt: '2026-04-20',
      source: 'createdAt'
    }
  );
});

test('handles leap years, non-leap years, year boundaries, and Date/timestamp inputs', () => {
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(2025), false);
  assert.equal(isLeapYear(1900), false);

  // Leap year Feb 29 is valid and counted accurately.
  assert.deepEqual(
    evaluateQuoteExpiry({expiresAt: '2024-02-29'}, '2024-02-28'),
    {
      status: 'expiring',
      daysLeft: 1,
      tone: 'amber',
      label: '剩余 1 天',
      expiresAt: '2024-02-29',
      source: 'expiresAt'
    }
  );
  assert.equal(evaluateQuoteExpiry({expiresAt: '2024-03-01'}, '2024-02-28').daysLeft, 2);
  assert.equal(evaluateQuoteExpiry({createdAt: '2024-02-28', validDays: 1}, '2024-02-28').expiresAt, '2024-02-29');

  // Century leap year 2000-02-29 is valid; non-leap Feb 29 must be rejected without rollover.
  assert.equal(evaluateQuoteExpiry({expiresAt: '2000-02-29'}, '2000-02-28').status, 'expiring');
  assert.equal(evaluateQuoteExpiry({expiresAt: '2025-02-29'}, '2025-02-28').status, 'invalid');
  assert.equal(evaluateQuoteExpiry({expiresAt: '1900-02-29'}, '1900-02-28').status, 'invalid');

  // Non-leap Feb 28 + 1 day -> Mar 1; cross-year Dec 30 -> Jan 2 is 3 days.
  assert.equal(evaluateQuoteExpiry({createdAt: '2025-02-28', validDays: 1}, '2025-02-28').expiresAt, '2025-03-01');
  assert.equal(evaluateQuoteExpiry({expiresAt: '2027-01-02'}, '2026-12-30').daysLeft, 3);
  assert.equal(evaluateQuoteExpiry({createdAt: '2026-12-31', validDays: 5}, '2026-12-31').expiresAt, '2027-01-05');

  // Local Date instance and epoch ms work for `now`.
  const localNow = new Date(2026, 4, 1, 14, 30, 0);
  assert.equal(evaluateQuoteExpiry({expiresAt: '2026-05-04'}, localNow).daysLeft, 3);
  assert.equal(evaluateQuoteExpiry({expiresAt: '2026-05-04'}, localNow.getTime()).daysLeft, 3);
});

test('returns invalid safely for malformed dates, bad validDays, and invalid now without throwing', () => {
  const invalidCases = [
    null,
    undefined,
    '2026-05-01',
    [],
    {},
    {expiresAt: 'not-a-date'},
    {expiresAt: '2026-04-31'},
    {expiresAt: '2026-02-30'},
    {expiresAt: '2026-13-01'},
    {expiresAt: '2026-00-10'},
    {expiresAt: '2026-5-1'},
    {expiresAt: '2026-05-01T25:00:00Z'},
    {expiresAt: '2026-05-01T10:60:00Z'},
    {expiresAt: '2026-05-01T10:00:00+25:00'},
    {expiresAt: new Date('invalid')},
    {expiresAt: 1700000000000},
    // Explicit invalid expiresAt must NOT silently fall back to createdAt + validDays.
    {expiresAt: '2025-02-29', createdAt: '2025-02-28', validDays: 5},
    {createdAt: '2026-05-01'},
    {validDays: 7},
    {createdAt: '2026-05-01', validDays: -1},
    {createdAt: '2026-05-01', validDays: 2.5},
    {createdAt: '2026-05-01', validDays: NaN},
    {createdAt: '2026-05-01', validDays: Infinity},
    {createdAt: '2026-05-01', validDays: '3.5'},
    {createdAt: '2026-05-01', validDays: 'abc'},
    {createdAt: '2026-05-01', validDays: true},
    {createdAt: '2026-05-01', validDays: 9999999}
  ];

  for (const input of invalidCases) {
    assert.deepEqual(
      evaluateQuoteExpiry(input, '2026-05-01'),
      {
        status: 'invalid',
        daysLeft: null,
        tone: 'muted',
        label: '日期无效',
        expiresAt: null,
        source: null
      }
    );
  }

  for (const badNow of ['bad-now', '', null, NaN, new Date('invalid'), {}]) {
    assert.equal(evaluateQuoteExpiry({expiresAt: '2026-05-10'}, badNow).status, 'invalid');
  }
});

test('sortQuotesByUrgency orders expired -> expiring -> valid -> invalid stably without mutating input', () => {
  const quotes = Object.freeze([
    {id: 'valid-far', expiresAt: '2026-05-20'},
    {id: 'invalid-1', expiresAt: 'bad-date'},
    {id: 'expiring-3', expiresAt: '2026-05-04'},
    {id: 'expired-1', expiresAt: '2026-04-30'},
    {id: 'today-a', expiresAt: '2026-05-01'},
    {id: 'valid-near', expiresAt: '2026-05-05'},
    {id: 'expired-5', expiresAt: '2026-04-26'},
    {id: 'today-b', createdAt: '2026-04-29', validDays: 2},
    {id: 'invalid-2'}
  ]);

  const sorted = sortQuotesByUrgency(quotes, '2026-05-01');
  assert.deepEqual(
    sorted.map(q => q.id),
    [
      'expired-5',
      'expired-1',
      'today-a',
      'today-b',
      'expiring-3',
      'valid-near',
      'valid-far',
      'invalid-1',
      'invalid-2'
    ]
  );
  // Original array order untouched.
  assert.equal(quotes[0].id, 'valid-far');
  assert.deepEqual(sortQuotesByUrgency(null, '2026-05-01'), []);
  assert.deepEqual(sortQuotesByUrgency('not-an-array', '2026-05-01'), []);

  // Null entries and invalid `now` do not throw and preserve relative order for invalid ties.
  const mixed = [null, {id: 'a', expiresAt: '2026-05-02'}, undefined];
  assert.equal(sortQuotesByUrgency(mixed, '2026-05-01')[0].id, 'a');
  assert.deepEqual(
    sortQuotesByUrgency([{id: 'first', expiresAt: '2026-05-01'}, {id: 'second', expiresAt: '2026-04-01'}], 'bad-now')
      .map(q => q.id),
    ['first', 'second']
  );
});

test('renderQuoteExpiryBadge outputs compact status badges and escapes XSS payloads safely', () => {
  const cases = [
    {
      quote: {number: 'QT-101', expiresAt: '2026-04-29'},
      status: 'expired',
      tone: 'red',
      daysLeft: '-2',
      text: '已过期 2 天'
    },
    {
      quote: {number: 'QT-102', expiresAt: '2026-05-01'},
      status: 'expiring',
      tone: 'amber',
      daysLeft: '0',
      text: '今日到期'
    },
    {
      quote: {number: 'QT-103', expiresAt: '2026-05-04'},
      status: 'expiring',
      tone: 'amber',
      daysLeft: '3',
      text: '剩余 3 天'
    },
    {
      quote: {number: 'QT-104', expiresAt: '2026-05-12'},
      status: 'valid',
      tone: 'green',
      daysLeft: '11',
      text: '剩余 11 天'
    },
    {
      quote: {number: 'QT-105', expiresAt: '2025-02-29'},
      status: 'invalid',
      tone: 'muted',
      daysLeft: undefined,
      text: '日期无效'
    }
  ];

  for (const c of cases) {
    const html = renderQuoteExpiryBadge(c.quote, '2026-05-01');
    const dom = new JSDOM(`<body>${html}</body>`);
    const span = dom.window.document.body.firstElementChild;
    assert.equal(dom.window.document.body.children.length, 1);
    assert.equal(span.tagName, 'SPAN');
    assert.ok(span.classList.contains('quote-expiry-badge'));
    assert.ok(span.classList.contains(`quote-expiry-badge--${c.tone}`));
    assert.equal(span.dataset.status, c.status);
    assert.equal(span.dataset.tone, c.tone);
    assert.equal(span.dataset.daysLeft, c.daysLeft);
    assert.equal(span.textContent, c.text);
    dom.window.close();
  }

  // XSS payloads in number, expiresAt, prefix, title, and className must be strictly escaped.
  assert.equal(escapeHtml(`<>&"'`), '&lt;&gt;&amp;&quot;&#39;');

  const xssQuote = {
    number: `"><img src=x onerror=alert(1)>'&`,
    expiresAt: '2026-05-03'
  };
  const xssHtml = renderQuoteExpiryBadge(xssQuote, '2026-05-01', {
    prefix: '<script>alert("p")</script>',
    className: '" onclick="alert(2)',
    title: `' onmouseover="alert(3)" <svg/onload=alert(4)>`
  });

  assert.equal(xssHtml.includes('<script>'), false);
  assert.equal(xssHtml.includes('<img'), false);
  assert.equal(xssHtml.includes('<svg'), false);
  assert.ok(xssHtml.includes('&lt;script&gt;'));
  assert.ok(xssHtml.includes('&quot; onclick=&quot;alert(2)'));

  const dom = new JSDOM(`<body>${xssHtml}</body>`);
  const doc = dom.window.document;
  assert.equal(doc.querySelectorAll('*').length, 4); // html, head, body, span
  assert.equal(doc.querySelectorAll('script, img, svg').length, 0);
  const badge = doc.body.firstElementChild;
  assert.equal(badge.tagName, 'SPAN');
  assert.equal(badge.getAttribute('onclick'), null);
  assert.equal(badge.getAttribute('onmouseover'), null);
  assert.equal(badge.textContent, '<script>alert("p")</script> · 剩余 2 天');
  assert.equal(badge.getAttribute('title'), `' onmouseover="alert(3)" <svg/onload=alert(4)>`);
  dom.window.close();

  // Malicious quote.number with showNumber + malicious invalid expiresAt also stays inert.
  const badExpiryXss = renderQuoteExpiryBadge(
    {number: '<img src=x onerror=alert(1)>', expiresAt: '"><script>alert(9)</script>'},
    '2026-05-01',
    {showNumber: true}
  );
  const dom2 = new JSDOM(`<body>${badExpiryXss}</body>`);
  assert.equal(dom2.window.document.querySelectorAll('script, img').length, 0);
  const badge2 = dom2.window.document.body.firstElementChild;
  assert.equal(badge2.dataset.status, 'invalid');
  assert.equal(badge2.dataset.daysLeft, undefined);
  assert.equal(badge2.textContent, '<img src=x onerror=alert(1)> · 日期无效');
  assert.equal(badge2.getAttribute('title'), '<img src=x onerror=alert(1)> · 报价到期日期无效');
  dom2.window.close();
});
