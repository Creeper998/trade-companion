const test = require('node:test');
const assert = require('node:assert/strict');

const Currency = require('../src/currency.js');

function makeMemoryStorage(initial = {}) {
  const store = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    }
  };
}

test('exposes the same API on CommonJS exports and globalThis.TradeCurrency', () => {
  assert.equal(globalThis.TradeCurrency, Currency);
  assert.equal(typeof Currency.currencyForCountry, 'function');
  assert.equal(typeof Currency.createEngine, 'function');
});

test('maps required country codes and Eurozone countries to ISO currency codes', () => {
  const required = {
    CN: 'CNY',
    US: 'USD',
    GB: 'GBP',
    MY: 'MYR',
    AE: 'AED',
    SA: 'SAR',
    BR: 'BRL',
    JP: 'JPY',
    MX: 'MXN',
    AR: 'ARS',
    ID: 'IDR'
  };
  for (const [country, expected] of Object.entries(required)) {
    assert.equal(Currency.currencyForCountry(country), expected, `${country} -> ${expected}`);
    assert.equal(Currency.currencyForCountry(` ${country.toLowerCase()} `), expected);
  }

  const euroCountries = [
    'AT', 'BE', 'BG', 'CY', 'DE', 'EE', 'ES', 'EU', 'FI', 'FR',
    'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK'
  ];
  for (const country of euroCountries) {
    assert.equal(Currency.currencyForCountry(country), 'EUR', `${country} -> EUR`);
  }

  assert.equal(Currency.currencyForCountry('UK'), 'GBP');
  assert.equal(Currency.currencyForCountry('KE'), 'KES');
  assert.equal(Currency.currencyForCountry('ZZ'), null);
  assert.equal(Currency.currencyForCountry('USA'), null);
  assert.equal(Currency.currencyForCountry(''), null);
  assert.equal(Currency.currencyForCountry(null), null);
});

test('every mapped country currency has metadata and a positive offline fallback rate', () => {
  const mappedCurrencies = new Set(Object.values(Currency.COUNTRY_CURRENCY));
  const engine = Currency.createEngine();
  for (const code of mappedCurrencies) {
    const info = Currency.getCurrencyInfo(code);
    assert.ok(info, `missing CURRENCIES metadata for ${code}`);
    assert.equal(info.code, code);
    assert.ok(Currency.OFFLINE_RATES.rates[code], `missing OFFLINE_RATES entry for ${code}`);
    const res = engine.convert('100', 'USD', code);
    assert.ok(res.value > 0, `expected positive offline conversion for USD -> ${code}`);
  }
});

test('performs exact BigInt decimal arithmetic without IEEE-754 floating-point drift', () => {
  const engine = Currency.createEngine();
  engine.setCachedRates({
    base: 'USD',
    rates: {
      USD: '1',
      CNY: '7.25',
      EUR: '0.92',
      JPY: '154.5',
      IDR: '16000',
      KWD: '0.307'
    }
  });

  // Classic JS float half-up trap: Math.round(1.005 * 100) / 100 === 1 in binary float.
  assert.equal(engine.convert('1.005', 'USD', 'USD').result, '1.01');
  // 19.99 * 7.25 = 144.9275 -> 144.93 half-up.
  assert.equal(engine.convert('19.99', 'USD', 'CNY').result, '144.93');
  // Comma-grouped input and RMB alias normalization.
  const grouped = engine.convert('1,000.00', 'USD', 'RMB', {grouping: true, withSymbol: true});
  assert.equal(grouped.to, 'CNY');
  assert.equal(grouped.result, '7250.00');
  assert.equal(grouped.formatted, '¥7,250.00');

  // Cross-rate cancellation without intermediate rounding error: 92 EUR * (7.25 / 0.92) = 725.00 CNY exact.
  assert.equal(engine.convert('92', 'EUR', 'CNY').result, '725.00');

  // Zero-decimal and 3-decimal currencies + small inverse rate precision.
  assert.equal(engine.convert('100', 'USD', 'JPY').result, '15450');
  assert.equal(engine.convert('100', 'USD', 'JPY', {decimals: 2}).result, '15450.00');
  assert.equal(engine.convert('100', 'USD', 'KWD').result, '30.700');
  const idrToUsd = engine.convert('1600000', 'IDR', 'USD');
  assert.equal(idrToUsd.result, '100.00');
  assert.equal(idrToUsd.rate, '0.0000625');
});

test('supports local cached reference rates, persistence, TTL staleness, and non-USD base', () => {
  let currentTime = Date.parse('2026-12-27T10:00:00.000Z');
  const storage = makeMemoryStorage();

  const engine = Currency.createEngine({
    storage,
    ttlMs: 60 * 60 * 1000,
    now: () => currentTime
  });

  // Before cache: offline fallback.
  const offlineRes = engine.convert('100', 'USD', 'CNY');
  assert.equal(offlineRes.source, 'offline');
  assert.equal(offlineRes.stale, true);
  assert.equal(engine.isCacheStale(), true);

  // Set local cached reference rates.
  engine.setCachedRates({
    base: 'CNY',
    provider: 'local-cache',
    rates: {
      USD: '0.138',
      MYR: '0.621'
    }
  });
  assert.equal(engine.isCacheStale(), false);
  const cachedRes = engine.convert('138', 'USD', 'CNY');
  assert.equal(cachedRes.source, 'cache');
  assert.equal(cachedRes.stale, false);
  assert.equal(cachedRes.result, '1000.00');

  // Rehydrate a brand-new engine from the same storage.
  const restored = Currency.createEngine({
    storage,
    ttlMs: 60 * 60 * 1000,
    now: () => currentTime
  });
  assert.equal(restored.convert('138', 'USD', 'CNY').result, '1000.00');
  assert.equal(restored.convert('138', 'USD', 'CNY').source, 'cache');

  // Currency absent from cache falls back cleanly to built-in offline table.
  const fallbackRes = restored.convert('100', 'USD', 'SAR');
  assert.equal(fallbackRes.source, 'offline');
  assert.equal(fallbackRes.result, '375.00');

  // After TTL expires, cache is marked stale but remains usable offline.
  currentTime += 2 * 60 * 60 * 1000;
  assert.equal(restored.isCacheStale(), true);
  const staleRes = restored.convert('138', 'USD', 'CNY');
  assert.equal(staleRes.source, 'cache');
  assert.equal(staleRes.stale, true);
  assert.equal(staleRes.result, '1000.00');

  // Clearing cache restores offline fallback.
  restored.clearCachedRates();
  assert.equal(restored.getCachedRates(), null);
  assert.equal(restored.convert('100', 'USD', 'CNY').source, 'offline');
});

test('manual locked rate takes precedence over cached/offline rates and restores on unlock', () => {
  const storage = makeMemoryStorage();
  const engine = Currency.createEngine({storage});

  engine.setCachedRates({
    base: 'USD',
    rates: {USD: '1', CNY: '7.10', EUR: '0.90'}
  });
  assert.equal(engine.convert('100', 'USD', 'CNY').result, '710.00');
  assert.equal(engine.convert('100', 'USD', 'CNY').source, 'cache');

  // Lock manual rate: overrides cache and survives subsequent cache updates.
  engine.lockRate('USD', 'CNY', '7.25');
  engine.setCachedRates({
    base: 'USD',
    rates: {USD: '1', CNY: '7.05', EUR: '0.90'}
  });

  const forward = engine.convert('100', 'USD', 'CNY');
  assert.equal(forward.source, 'manual');
  assert.equal(forward.locked, true);
  assert.equal(forward.rateInverted, false);
  assert.equal(forward.rate, '7.25');
  assert.equal(forward.result, '725.00');

  // Reverse direction uses exact rational reciprocal 1 / 7.25 -> exact round-trip!
  const reverse = engine.convert('725', 'CNY', 'USD');
  assert.equal(reverse.source, 'manual');
  assert.equal(reverse.locked, true);
  assert.equal(reverse.rateInverted, true);
  assert.equal(reverse.result, '100.00');

  // Re-locking in reverse direction replaces previous lock without conflicting pair state.
  engine.lockRate('CNY', 'USD', '0.14');
  assert.equal(engine.listLockedRates().length, 1);
  assert.equal(engine.convert('100', 'CNY', 'USD').result, '14.00');
  assert.equal(engine.convert('14', 'USD', 'CNY').result, '100.00');

  // Persists across engine reload.
  const reloaded = Currency.createEngine({storage});
  assert.equal(reloaded.getLockedRate('USD', 'CNY').inverted, true);
  assert.equal(reloaded.convert('14', 'USD', 'CNY').source, 'manual');

  // Unlocking from either direction restores cached reference rate.
  assert.equal(reloaded.unlockRate('USD', 'CNY'), true);
  assert.equal(reloaded.unlockRate('USD', 'CNY'), false);
  const restoredCache = reloaded.convert('100', 'USD', 'CNY');
  assert.equal(restoredCache.source, 'cache');
  assert.equal(restoredCache.locked, false);
  assert.equal(restoredCache.result, '705.00');

  // Clearing cache then falls back to built-in offline rate.
  reloaded.clearCachedRates();
  const restoredOffline = reloaded.convert('100', 'USD', 'CNY');
  assert.equal(restoredOffline.source, 'offline');
  assert.equal(restoredOffline.result, '725.00');
});

test('supports bidirectional swap preserving input amount or carrying converted output', () => {
  const engine = Currency.createEngine();
  engine.lockRate('USD', 'CNY', '7.25');

  const forward = engine.convert('100', 'USD', 'CNY');
  assert.equal(forward.result, '725.00');

  // Default swap keeps input amount (100 CNY -> USD).
  const swappedKeepAmount = engine.swap(forward);
  assert.equal(swappedKeepAmount.from, 'CNY');
  assert.equal(swappedKeepAmount.to, 'USD');
  assert.equal(swappedKeepAmount.amount, '100');
  assert.equal(swappedKeepAmount.result, '13.79');
  assert.equal(swappedKeepAmount.locked, true);
  assert.equal(swappedKeepAmount.rateInverted, true);

  // Round-trip swap carries output result (725.00 CNY -> 100.00 USD exact).
  const swappedRoundTrip = engine.swap(forward, {useResult: true});
  assert.equal(swappedRoundTrip.from, 'CNY');
  assert.equal(swappedRoundTrip.to, 'USD');
  assert.equal(swappedRoundTrip.amount, '725');
  assert.equal(swappedRoundTrip.result, '100.00');

  // Positional arguments work identically.
  const positional = engine.swap('100', 'USD', 'CNY', {useResult: true});
  assert.equal(positional.from, 'CNY');
  assert.equal(positional.to, 'USD');
  assert.equal(positional.result, '100.00');
});

test('recovers safely from corrupted local storage data by falling back to offline rates', () => {
  const badJsonStorage = makeMemoryStorage({
    [Currency.DEFAULT_STORAGE_KEY]: '{not valid json'
  });
  const engine1 = Currency.createEngine({storage: badJsonStorage});
  assert.equal(engine1.getCachedRates(), null);
  assert.equal(engine1.convert('100', 'USD', 'EUR').source, 'offline');

  const badRatesStorage = makeMemoryStorage({
    [Currency.DEFAULT_STORAGE_KEY]: JSON.stringify({
      version: 1,
      cache: {base: 'USD', rates: {CNY: -7.25}},
      locks: {
        'CNY:USD': {from: 'USD', to: 'CNY', rate: '7.30', lockedAt: '2026-12-27T00:00:00.000Z'},
        'BAD:EUR': {from: 'EUR', to: 'USD', rate: '-1'}
      }
    })
  });
  const engine2 = Currency.createEngine({storage: badRatesStorage});
  assert.equal(engine2.getCachedRates(), null);
  // Valid lock survived while invalid cache & invalid lock were discarded.
  assert.equal(engine2.convert('100', 'USD', 'CNY').source, 'manual');
  assert.equal(engine2.convert('100', 'USD', 'CNY').result, '730.00');
  assert.equal(engine2.convert('100', 'EUR', 'USD').source, 'offline');
});

test('rejects negative, malformed, non-finite, and unsupported inputs safely', () => {
  const engine = Currency.createEngine();

  // Zero amount is valid.
  assert.equal(engine.convert(0, 'USD', 'CNY').result, '0.00');
  assert.equal(engine.convert('0.00', 'USD', 'JPY').result, '0');

  // Negative & invalid amounts must be rejected.
  const badAmounts = [
    -1, -0.01, -0, '-0', '-0.01', '-100',
    NaN, Infinity, -Infinity, 'NaN', 'Infinity',
    '', '   ', null, undefined, true, false, {}, [],
    'abc', '12abc', '12.34.56', '.', '10.', '1,2,3', '100,', ',100', '1e999'
  ];
  for (const bad of badAmounts) {
    assert.throws(() => engine.convert(bad, 'USD', 'CNY'), `expected reject for amount ${String(bad)}`);
    const safe = engine.safeConvert(bad, 'USD', 'CNY');
    assert.equal(safe.ok, false);
    assert.equal(typeof safe.error, 'string');
    assert.ok(safe.error.length > 0);
  }

  // Zero, negative, or invalid rates must be rejected.
  for (const badRate of [0, '0', '0.00', -7.25, '-1', NaN, Infinity, '', null, 'abc']) {
    assert.throws(() => engine.lockRate('USD', 'CNY', badRate));
    assert.throws(() => engine.setCachedRates({base: 'USD', rates: {CNY: badRate}}));
  }

  // Same-currency lock, invalid currency codes, unknown currency, bad decimals, bad base rate.
  assert.throws(() => engine.lockRate('USD', 'USD', '1.1'));
  assert.throws(() => engine.lockRate('CNY', 'RMB', '1'));
  assert.throws(() => engine.convert('100', 'US', 'CNY'));
  assert.throws(() => engine.convert('100', 'USD', 'ZZZ'));
  assert.throws(() => engine.convert('100', 'USD', 'CNY', {decimals: -1}));
  assert.throws(() => engine.convert('100', 'USD', 'CNY', {decimals: 1.5}));
  assert.throws(() => engine.setCachedRates({base: 'USD', rates: {USD: '1.5', CNY: '7.25'}}));
  assert.throws(() => engine.setCachedRates({base: 'USD', rates: {}}));
  assert.throws(() => Currency.createEngine({ttlMs: 0}));
  assert.throws(() => Currency.createEngine({ttlMs: -100}));
});

test('exports and imports state snapshots cleanly and integrates with TradeEnrichment', () => {
  const engineA = Currency.createEngine();
  engineA.setCachedRates({base: 'USD', rates: {USD: '1', MYR: '4.42', EUR: '0.91'}});
  engineA.lockRate('USD', 'MYR', '4.50');

  const snapshot = engineA.exportState();
  const engineB = Currency.createEngine({initialState: snapshot});
  assert.deepEqual(engineB.exportState(), snapshot);
  assert.equal(engineB.convert('100', 'USD', 'MYR').result, '450.00');
  assert.equal(engineB.convert('100', 'USD', 'MYR').source, 'manual');
  assert.equal(engineB.convert('100', 'USD', 'EUR').result, '91.00');
  assert.equal(engineB.convert('100', 'USD', 'EUR').source, 'cache');

  // Verify invalid snapshot rejection.
  assert.throws(() => engineB.importState(null));
  assert.throws(() => engineB.importState({version: 2}));

  // Verify direct compatibility with TradeEnrichment inferred country codes.
  globalThis.libphonenumber = require('../vendor/libphonenumber-min.js');
  require('../vendor/country-zones.js');
  require('../src/core.js');
  require('../src/enrichment.js');
  const inferred = globalThis.TradeEnrichment.infer('+60 12 345 6789');
  assert.equal(inferred.countryCode, 'MY');
  assert.equal(Currency.currencyForCountry(inferred.countryCode), 'MYR');
});

test('handles tiny rates, persistence round-trip, unsafe JS precision, TTL boundaries, and strict ASCII codes', () => {
  let currentTime = Date.parse('2026-12-27T10:00:00.000Z');
  const engine = Currency.createEngine({
    ttlMs: 60 * 60 * 1000,
    now: () => currentTime
  });

  // Tiny positive rate must never display as "0" or rateNumber 0.
  engine.lockRate('USD', 'CNY', '1e-18');
  const tiny = engine.convert('1e18', 'USD', 'CNY');
  assert.equal(tiny.result, '1.00');
  assert.equal(tiny.rate, '0.000000000000000001');
  assert.equal(tiny.rateNumber, 1e-18);

  // Expanded scientific notation exceeding MAX_SIGNIFICANT_DIGITS is rejected up front so locks always round-trip.
  assert.throws(() => engine.lockRate('EUR', 'USD', '1234567890123e18'));
  engine.lockRate('EUR', 'USD', '123456789012e18');
  const roundTripped = Currency.createEngine({initialState: engine.exportState()});
  assert.equal(roundTripped.getLockedRate('EUR', 'USD').rate, '123456789012000000000000000000');

  // Unsafe JS numbers are rejected as numeric input; exact large string results avoid returning lossy Number values.
  assert.throws(() => engine.convert(9007199254740993, 'USD', 'USD'));
  const bigExact = engine.convert('9007199254740993', 'USD', 'USD');
  assert.equal(bigExact.result, '9007199254740993.00');
  assert.equal(bigExact.value, null);

  // Future timestamps and exact TTL boundary must be flagged stale.
  engine.setCachedRates({
    base: 'USD',
    updatedAt: '2099-01-01T00:00:00.000Z',
    rates: {USD: '1', CNY: '7.20'}
  });
  assert.equal(engine.isCacheStale(), true);
  engine.setCachedRates({
    base: 'USD',
    updatedAt: '2026-12-27T10:00:00.000Z',
    rates: {USD: '1', CNY: '7.20'}
  });
  assert.equal(engine.isCacheStale(), false);
  currentTime += 60 * 60 * 1000;
  assert.equal(engine.isCacheStale(), true);

  // Unknown same-currency and non-ASCII lookalike codes must be rejected.
  assert.throws(() => engine.convert('100', 'ZZZ', 'ZZZ'));
  assert.equal(Currency.currencyForCountry('ıd'), null);
  assert.equal(Currency.normalizeCurrencyCode('ıdr'), '');
});
