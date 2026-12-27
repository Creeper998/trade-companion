/* Exact offline-capable currency mapping and exchange-rate engine. Zero dependencies. */
(function (g) {
  'use strict';

  const DEFAULT_STORAGE_KEY = 'trade_companion_currency_state_v1';
  const DEFAULT_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
  const MAX_SIGNIFICANT_DIGITS = 30;
  const MAX_EXPONENT = 18;
  const MAX_DECIMALS = 12;

  const CURRENCY_ALIASES = Object.freeze({
    RMB: 'CNY'
  });

  const CURRENCIES = Object.freeze({
    AED: Object.freeze({code: 'AED', symbol: 'د.إ', name: '阿联酋迪拉姆', decimals: 2}),
    ARS: Object.freeze({code: 'ARS', symbol: 'ARS$', name: '阿根廷比索', decimals: 2}),
    AUD: Object.freeze({code: 'AUD', symbol: 'A$', name: '澳大利亚元', decimals: 2}),
    BDT: Object.freeze({code: 'BDT', symbol: '৳', name: '孟加拉塔卡', decimals: 2}),
    BHD: Object.freeze({code: 'BHD', symbol: 'BD', name: '巴林第纳尔', decimals: 3}),
    BND: Object.freeze({code: 'BND', symbol: 'B$', name: '文莱元', decimals: 2}),
    BOB: Object.freeze({code: 'BOB', symbol: 'Bs', name: '玻利维亚诺', decimals: 2}),
    BRL: Object.freeze({code: 'BRL', symbol: 'R$', name: '巴西雷亚尔', decimals: 2}),
    CAD: Object.freeze({code: 'CAD', symbol: 'C$', name: '加拿大元', decimals: 2}),
    CHF: Object.freeze({code: 'CHF', symbol: 'CHF', name: '瑞士法郎', decimals: 2}),
    CLP: Object.freeze({code: 'CLP', symbol: 'CLP$', name: '智利比索', decimals: 0}),
    CNY: Object.freeze({code: 'CNY', symbol: '¥', name: '人民币', decimals: 2}),
    COP: Object.freeze({code: 'COP', symbol: 'COP$', name: '哥伦比亚比索', decimals: 0}),
    CRC: Object.freeze({code: 'CRC', symbol: '₡', name: '哥斯达黎加科朗', decimals: 2}),
    CZK: Object.freeze({code: 'CZK', symbol: 'Kč', name: '捷克克朗', decimals: 2}),
    DKK: Object.freeze({code: 'DKK', symbol: 'kr', name: '丹麦克朗', decimals: 2}),
    DOP: Object.freeze({code: 'DOP', symbol: 'RD$', name: '多米尼加比索', decimals: 2}),
    DZD: Object.freeze({code: 'DZD', symbol: 'DA', name: '阿尔及利亚第纳尔', decimals: 2}),
    EGP: Object.freeze({code: 'EGP', symbol: 'E£', name: '埃及镑', decimals: 2}),
    ETB: Object.freeze({code: 'ETB', symbol: 'Br', name: '埃塞俄比亚比尔', decimals: 2}),
    EUR: Object.freeze({code: 'EUR', symbol: '€', name: '欧元', decimals: 2}),
    GBP: Object.freeze({code: 'GBP', symbol: '£', name: '英镑', decimals: 2}),
    GHS: Object.freeze({code: 'GHS', symbol: '₵', name: '加纳塞地', decimals: 2}),
    GTQ: Object.freeze({code: 'GTQ', symbol: 'Q', name: '危地马拉格查尔', decimals: 2}),
    HKD: Object.freeze({code: 'HKD', symbol: 'HK$', name: '港元', decimals: 2}),
    HUF: Object.freeze({code: 'HUF', symbol: 'Ft', name: '匈牙利福林', decimals: 0}),
    IDR: Object.freeze({code: 'IDR', symbol: 'Rp', name: '印尼盾', decimals: 0}),
    ILS: Object.freeze({code: 'ILS', symbol: '₪', name: '以色列新谢克尔', decimals: 2}),
    INR: Object.freeze({code: 'INR', symbol: '₹', name: '印度卢比', decimals: 2}),
    IQD: Object.freeze({code: 'IQD', symbol: 'IQD', name: '伊拉克第纳尔', decimals: 0}),
    ISK: Object.freeze({code: 'ISK', symbol: 'kr', name: '冰岛克朗', decimals: 0}),
    JOD: Object.freeze({code: 'JOD', symbol: 'JD', name: '约旦第纳尔', decimals: 3}),
    JPY: Object.freeze({code: 'JPY', symbol: '¥', name: '日元', decimals: 0}),
    KES: Object.freeze({code: 'KES', symbol: 'KSh', name: '肯尼亚先令', decimals: 2}),
    KHR: Object.freeze({code: 'KHR', symbol: '៛', name: '柬埔寨瑞尔', decimals: 2}),
    KRW: Object.freeze({code: 'KRW', symbol: '₩', name: '韩元', decimals: 0}),
    KWD: Object.freeze({code: 'KWD', symbol: 'KD', name: '科威特第纳尔', decimals: 3}),
    KZT: Object.freeze({code: 'KZT', symbol: '₸', name: '哈萨克斯坦坚戈', decimals: 2}),
    LKR: Object.freeze({code: 'LKR', symbol: 'Rs', name: '斯里兰卡卢比', decimals: 2}),
    MAD: Object.freeze({code: 'MAD', symbol: 'MAD', name: '摩洛哥迪拉姆', decimals: 2}),
    MMK: Object.freeze({code: 'MMK', symbol: 'K', name: '缅甸缅元', decimals: 0}),
    MOP: Object.freeze({code: 'MOP', symbol: 'MOP$', name: '澳门元', decimals: 2}),
    MXN: Object.freeze({code: 'MXN', symbol: 'MX$', name: '墨西哥比索', decimals: 2}),
    MYR: Object.freeze({code: 'MYR', symbol: 'RM', name: '马来西亚林吉特', decimals: 2}),
    NGN: Object.freeze({code: 'NGN', symbol: '₦', name: '尼日利亚奈拉', decimals: 2}),
    NOK: Object.freeze({code: 'NOK', symbol: 'kr', name: '挪威克朗', decimals: 2}),
    NZD: Object.freeze({code: 'NZD', symbol: 'NZ$', name: '新西兰元', decimals: 2}),
    OMR: Object.freeze({code: 'OMR', symbol: 'OMR', name: '阿曼里亚尔', decimals: 3}),
    PEN: Object.freeze({code: 'PEN', symbol: 'S/', name: '秘鲁索尔', decimals: 2}),
    PHP: Object.freeze({code: 'PHP', symbol: '₱', name: '菲律宾比索', decimals: 2}),
    PKR: Object.freeze({code: 'PKR', symbol: 'Rs', name: '巴基斯坦卢比', decimals: 0}),
    PLN: Object.freeze({code: 'PLN', symbol: 'zł', name: '波兰兹罗提', decimals: 2}),
    PYG: Object.freeze({code: 'PYG', symbol: '₲', name: '巴拉圭瓜拉尼', decimals: 0}),
    QAR: Object.freeze({code: 'QAR', symbol: 'QR', name: '卡塔尔里亚尔', decimals: 2}),
    RON: Object.freeze({code: 'RON', symbol: 'lei', name: '罗马尼亚列伊', decimals: 2}),
    RSD: Object.freeze({code: 'RSD', symbol: 'RSD', name: '塞尔维亚第纳尔', decimals: 2}),
    RUB: Object.freeze({code: 'RUB', symbol: '₽', name: '俄罗斯卢布', decimals: 2}),
    SAR: Object.freeze({code: 'SAR', symbol: 'SAR', name: '沙特里亚尔', decimals: 2}),
    SEK: Object.freeze({code: 'SEK', symbol: 'kr', name: '瑞典克朗', decimals: 2}),
    SGD: Object.freeze({code: 'SGD', symbol: 'S$', name: '新加坡元', decimals: 2}),
    THB: Object.freeze({code: 'THB', symbol: '฿', name: '泰铢', decimals: 2}),
    TND: Object.freeze({code: 'TND', symbol: 'DT', name: '突尼斯第纳尔', decimals: 3}),
    TRY: Object.freeze({code: 'TRY', symbol: '₺', name: '土耳其里拉', decimals: 2}),
    TWD: Object.freeze({code: 'TWD', symbol: 'NT$', name: '新台币', decimals: 2}),
    TZS: Object.freeze({code: 'TZS', symbol: 'TSh', name: '坦桑尼亚先令', decimals: 2}),
    UAH: Object.freeze({code: 'UAH', symbol: '₴', name: '乌克兰格里夫纳', decimals: 2}),
    UGX: Object.freeze({code: 'UGX', symbol: 'USh', name: '乌干达先令', decimals: 0}),
    USD: Object.freeze({code: 'USD', symbol: '$', name: '美元', decimals: 2}),
    UYU: Object.freeze({code: 'UYU', symbol: '$U', name: '乌拉圭比索', decimals: 2}),
    UZS: Object.freeze({code: 'UZS', symbol: 'UZS', name: '乌兹别克斯坦苏姆', decimals: 2}),
    VND: Object.freeze({code: 'VND', symbol: '₫', name: '越南盾', decimals: 0}),
    ZAR: Object.freeze({code: 'ZAR', symbol: 'R', name: '南非兰特', decimals: 2})
  });

  const COUNTRY_CURRENCY = Object.freeze({
    // Eurozone & Euro-using territories (including EU code)
    AD: 'EUR', AT: 'EUR', AX: 'EUR', BE: 'EUR', BG: 'EUR', BL: 'EUR', CY: 'EUR',
    DE: 'EUR', EE: 'EUR', ES: 'EUR', EU: 'EUR', FI: 'EUR', FR: 'EUR', GF: 'EUR',
    GP: 'EUR', GR: 'EUR', HR: 'EUR', IE: 'EUR', IT: 'EUR', LT: 'EUR', LU: 'EUR',
    LV: 'EUR', MC: 'EUR', ME: 'EUR', MF: 'EUR', MQ: 'EUR', MT: 'EUR', NL: 'EUR',
    PM: 'EUR', PT: 'EUR', RE: 'EUR', SI: 'EUR', SK: 'EUR', SM: 'EUR', TF: 'EUR',
    VA: 'EUR', XK: 'EUR', YT: 'EUR',

    // Americas & USD-using territories
    AR: 'ARS', AS: 'USD', BO: 'BOB', BQ: 'USD', BR: 'BRL', CA: 'CAD', CL: 'CLP',
    CO: 'COP', CR: 'CRC', DO: 'DOP', EC: 'USD', FM: 'USD', GT: 'GTQ', GU: 'USD',
    IO: 'USD', MH: 'USD', MP: 'USD', MX: 'MXN', PA: 'USD', PE: 'PEN', PR: 'USD',
    PW: 'USD', PY: 'PYG', SV: 'USD', TC: 'USD', TL: 'USD', UM: 'USD', US: 'USD',
    UY: 'UYU', VG: 'USD', VI: 'USD',

    // Europe (non-Eurozone)
    CH: 'CHF', CZ: 'CZK', DK: 'DKK', FO: 'DKK', GB: 'GBP', GG: 'GBP', GL: 'DKK',
    HU: 'HUF', IM: 'GBP', IS: 'ISK', JE: 'GBP', LI: 'CHF', NO: 'NOK', PL: 'PLN',
    RO: 'RON', RS: 'RSD', RU: 'RUB', SE: 'SEK', SJ: 'NOK', TR: 'TRY', UA: 'UAH',
    UK: 'GBP',

    // Asia-Pacific
    AU: 'AUD', BD: 'BDT', BN: 'BND', CN: 'CNY', HK: 'HKD', ID: 'IDR', IN: 'INR',
    JP: 'JPY', KH: 'KHR', KR: 'KRW', KZ: 'KZT', LK: 'LKR', MM: 'MMK', MO: 'MOP',
    MY: 'MYR', NZ: 'NZD', PH: 'PHP', PK: 'PKR', SG: 'SGD', TH: 'THB', TW: 'TWD',
    UZ: 'UZS', VN: 'VND',

    // Middle East & Africa
    AE: 'AED', BH: 'BHD', DZ: 'DZD', EG: 'EGP', EH: 'MAD', ET: 'ETB', GH: 'GHS',
    IL: 'ILS', IQ: 'IQD', JO: 'JOD', KE: 'KES', KW: 'KWD', MA: 'MAD', NG: 'NGN',
    OM: 'OMR', QA: 'QAR', SA: 'SAR', TN: 'TND', TZ: 'TZS', UG: 'UGX', ZA: 'ZAR'
  });

  // Built-in offline fallback snapshot (units per 1 USD).
  const OFFLINE_RATES = Object.freeze({
    base: 'USD',
    updatedAt: '2026-12-01T00:00:00.000Z',
    rates: Object.freeze({
      USD: '1',
      AED: '3.6725',
      ARS: '1020',
      AUD: '1.54',
      BDT: '120',
      BHD: '0.376',
      BND: '1.34',
      BOB: '6.91',
      BRL: '5.8',
      CAD: '1.4',
      CHF: '0.88',
      CLP: '975',
      CNY: '7.25',
      COP: '4380',
      CRC: '512',
      CZK: '23.6',
      DKK: '6.86',
      DOP: '60.2',
      DZD: '134',
      EGP: '49.5',
      ETB: '122',
      EUR: '0.92',
      GBP: '0.79',
      GHS: '15.5',
      GTQ: '7.72',
      HKD: '7.78',
      HUF: '385',
      IDR: '16000',
      ILS: '3.72',
      INR: '84.5',
      IQD: '1310',
      ISK: '138',
      JOD: '0.709',
      JPY: '154',
      KES: '129',
      KHR: '4050',
      KRW: '1400',
      KWD: '0.307',
      KZT: '495',
      LKR: '293',
      MAD: '10',
      MMK: '2100',
      MOP: '8.01',
      MXN: '20.2',
      MYR: '4.45',
      NGN: '1650',
      NOK: '11.05',
      NZD: '1.69',
      OMR: '0.385',
      PEN: '3.77',
      PHP: '58.5',
      PKR: '278',
      PLN: '4.05',
      PYG: '7800',
      QAR: '3.64',
      RON: '4.58',
      RSD: '108',
      RUB: '98',
      SAR: '3.75',
      SEK: '10.85',
      SGD: '1.34',
      THB: '34.5',
      TND: '3.12',
      TRY: '34.5',
      TWD: '32.5',
      TZS: '2680',
      UAH: '41.5',
      UGX: '3700',
      UYU: '42.5',
      UZS: '12800',
      VND: '25400',
      ZAR: '18.1'
    })
  });

  function isPlainObject(value) {
    return !!value && typeof value === 'object' && !Array.isArray(value);
  }

  function gcd(a, b) {
    let x = a < 0n ? -a : a;
    let y = b < 0n ? -b : b;
    while (y !== 0n) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1n;
  }

  function reduceRat(num, den) {
    if (den <= 0n) throw new Error('无效的数值分母。');
    if (num === 0n) return {num: 0n, den: 1n};
    const d = gcd(num, den);
    return {num: num / d, den: den / d};
  }

  function mulRat(a, b) {
    return reduceRat(a.num * b.num, a.den * b.den);
  }

  function divRat(a, b) {
    if (b.num === 0n) throw new Error('除数不能为零。');
    return reduceRat(a.num * b.den, a.den * b.num);
  }

  function invRat(a) {
    if (a.num === 0n) throw new Error('零没有倒数汇率。');
    return {num: a.den, den: a.num};
  }

  function parseDecimal(input, {allowZero = true, label = '数值'} = {}) {
    let raw;
    if (typeof input === 'number') {
      if (!Number.isFinite(input)) throw new Error(`${label}必须为有限数字。`);
      if (input < 0 || Object.is(input, -0)) throw new Error(`${label}不能为负数。`);
      if (input > Number.MAX_SAFE_INTEGER) {
        throw new Error(`${label}超出安全整数范围，请改用字符串传入精确数值。`);
      }
      raw = String(input);
    } else if (typeof input === 'string') {
      raw = input.trim();
      if (!raw) throw new Error(`${label}不能为空。`);
      if (raw.startsWith('-')) throw new Error(`${label}不能为负数。`);
    } else {
      throw new Error(`${label}格式无效。`);
    }

    if (raw.includes(',')) {
      if (!/^\d{1,3}(?:,\d{3})+(?:\.\d+)?$/.test(raw)) {
        throw new Error(`${label}格式无效。`);
      }
      raw = raw.replace(/,/g, '');
    } else if (!/^(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) {
      throw new Error(`${label}格式无效。`);
    }

    const [mantissa, expPart] = raw.split(/[eE]/);
    const exp = expPart === undefined ? 0 : Number(expPart);
    if (!Number.isInteger(exp) || exp < -MAX_EXPONENT || exp > MAX_EXPONENT) {
      throw new Error(`${label}超出允许范围。`);
    }

    const parts = mantissa.split('.');
    const intPart = parts[0] || '';
    const fracPart = parts[1] || '';
    const digitsRaw = (intPart + fracPart).replace(/^0+(?=\d)/, '') || '0';
    if (digitsRaw.length > MAX_SIGNIFICANT_DIGITS) {
      throw new Error(`${label}有效位数过多。`);
    }

    const scale = fracPart.length - exp;
    if (scale > MAX_EXPONENT || scale < -MAX_EXPONENT) {
      throw new Error(`${label}超出允许精度范围。`);
    }
    if (digitsRaw !== '0' && scale < 0 && (digitsRaw.length - scale) > MAX_SIGNIFICANT_DIGITS) {
      throw new Error(`${label}有效位数过多。`);
    }

    let num;
    let den;
    let text;
    if (digitsRaw === '0') {
      num = 0n;
      den = 1n;
      text = '0';
    } else if (scale > 0) {
      num = BigInt(digitsRaw);
      den = 10n ** BigInt(scale);
      const padded = digitsRaw.padStart(scale + 1, '0');
      const whole = padded.slice(0, -scale);
      const frac = padded.slice(-scale).replace(/0+$/, '');
      text = frac ? `${whole}.${frac}` : whole;
    } else if (scale < 0) {
      const zeros = '0'.repeat(-scale);
      text = digitsRaw + zeros;
      num = BigInt(text);
      den = 1n;
    } else {
      num = BigInt(digitsRaw);
      den = 1n;
      text = digitsRaw;
    }

    if (!allowZero && num === 0n) {
      throw new Error(`${label}必须大于零。`);
    }

    const rat = reduceRat(num, den);
    return {num: rat.num, den: rat.den, text};
  }

  function formatRatFixedRaw(rat, decimals) {
    const factor = 10n ** BigInt(decimals);
    const scaled = rat.num * factor;
    let q = scaled / rat.den;
    const r = scaled % rat.den;
    if (r * 2n >= rat.den) q += 1n;
    if (decimals === 0) return q.toString();
    const s = q.toString().padStart(decimals + 1, '0');
    return `${s.slice(0, -decimals)}.${s.slice(-decimals)}`;
  }

  function formatRatFixed(rat, decimals) {
    if (!Number.isInteger(decimals) || decimals < 0 || decimals > MAX_DECIMALS) {
      throw new Error(`小数位数需为 0 到 ${MAX_DECIMALS} 的整数。`);
    }
    return formatRatFixedRaw(rat, decimals);
  }

  function toSafeExactNumber(decimalText, decimals) {
    const numeric = Number(decimalText);
    if (!Number.isFinite(numeric)) return null;
    const [whole] = decimalText.split('.');
    if (BigInt(whole) > BigInt(Number.MAX_SAFE_INTEGER)) return null;
    try {
      const reparsed = parseDecimal(String(numeric), {allowZero: true, label: '数值'});
      return formatRatFixed(reparsed, decimals) === decimalText ? numeric : null;
    } catch {
      return null;
    }
  }

  function trimDecimal(text) {
    return text.includes('.') ? text.replace(/\.?0+$/, '') : text;
  }

  function formatRateString(rat, defaultDecimals = 6) {
    if (rat.num === 0n) return '0';
    let decimals = defaultDecimals;
    if (rat.num * 100n < rat.den) {
      // Preserve at least 4 significant digits for arbitrarily small positive rates (e.g. 1e-18).
      let leadingZeros = 0;
      let probe = rat.num * 10n;
      while (probe < rat.den && leadingZeros < 64) {
        probe *= 10n;
        leadingZeros += 1;
      }
      decimals = Math.max(defaultDecimals, leadingZeros + 4);
    }
    return trimDecimal(formatRatFixedRaw(rat, decimals));
  }

  function addThousandsGrouping(decimalText) {
    const [whole, frac] = decimalText.split('.');
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return frac !== undefined ? `${grouped}.${frac}` : grouped;
  }

  function normalizeCountryCode(countryCode) {
    if (typeof countryCode !== 'string') return '';
    const trimmed = countryCode.trim();
    return /^[A-Za-z]{2}$/.test(trimmed) ? trimmed.toUpperCase() : '';
  }

  function normalizeCurrencyCode(currencyCode) {
    if (typeof currencyCode !== 'string') return '';
    const trimmed = currencyCode.trim();
    if (!/^[A-Za-z]{3}$/.test(trimmed)) return '';
    const raw = trimmed.toUpperCase();
    return CURRENCY_ALIASES[raw] || raw;
  }

  function requireCurrencyCode(currencyCode, label = '币种') {
    const code = normalizeCurrencyCode(currencyCode);
    if (!code) throw new Error(`无效的${label}代码。`);
    return code;
  }

  function currencyForCountry(countryCode) {
    const code = normalizeCountryCode(countryCode);
    return code ? (COUNTRY_CURRENCY[code] || null) : null;
  }

  function getCurrencyInfo(currencyCode) {
    const code = normalizeCurrencyCode(currencyCode);
    return code ? (CURRENCIES[code] || null) : null;
  }

  function listSupportedCurrencies() {
    return Object.keys(CURRENCIES).sort();
  }

  function pairKey(a, b) {
    return a < b ? `${a}:${b}` : `${b}:${a}`;
  }

  function normalizeRatesSnapshot(payload, fallbackUpdatedAt) {
    if (!isPlainObject(payload) || !isPlainObject(payload.rates)) {
      throw new Error('参考汇率数据结构无效。');
    }
    const base = requireCurrencyCode(payload.base || 'USD', '基准币种');
    const normalizedRates = {};
    const parsedRates = {};
    let count = 0;

    for (const [rawCode, rawVal] of Object.entries(payload.rates)) {
      const code = requireCurrencyCode(rawCode, '汇率币种');
      const parsed = parseDecimal(rawVal, {allowZero: false, label: `${code} 汇率`});
      normalizedRates[code] = parsed.text;
      parsedRates[code] = {num: parsed.num, den: parsed.den};
      count += 1;
    }

    if (count === 0) throw new Error('参考汇率表不能为空。');

    if (parsedRates[base]) {
      if (parsedRates[base].num !== parsedRates[base].den) {
        throw new Error(`基准币种 ${base} 的汇率必须为 1。`);
      }
    } else {
      normalizedRates[base] = '1';
      parsedRates[base] = {num: 1n, den: 1n};
    }

    const updatedAt = typeof payload.updatedAt === 'string' && !Number.isNaN(Date.parse(payload.updatedAt))
      ? payload.updatedAt
      : fallbackUpdatedAt;

    return {
      snapshot: {
        base,
        updatedAt,
        provider: typeof payload.provider === 'string' ? payload.provider.trim() : '',
        rates: normalizedRates
      },
      parsed: parsedRates
    };
  }

  function formatAmount(amount, currencyCode, options = {}) {
    const code = requireCurrencyCode(currencyCode);
    const parsed = parseDecimal(amount, {allowZero: true, label: '金额'});
    const info = CURRENCIES[code];
    const decimals = options.decimals !== undefined ? options.decimals : (info ? info.decimals : 2);
    const fixed = formatRatFixed(parsed, decimals);
    const numericText = options.grouping ? addThousandsGrouping(fixed) : fixed;
    if (options.withSymbol) {
      const symbol = info ? info.symbol : `${code} `;
      return `${symbol}${numericText}`;
    }
    return numericText;
  }

  function createEngine(options = {}) {
    const storage = options.storage && typeof options.storage.getItem === 'function' ? options.storage : null;
    const storageKey = typeof options.storageKey === 'string' && options.storageKey.trim()
      ? options.storageKey.trim()
      : DEFAULT_STORAGE_KEY;
    const now = typeof options.now === 'function' ? options.now : () => Date.now();
    const ttlMs = options.ttlMs !== undefined ? options.ttlMs : DEFAULT_CACHE_TTL_MS;
    if (typeof ttlMs !== 'number' || !Number.isFinite(ttlMs) || ttlMs <= 0) {
      throw new Error('缓存有效期 ttlMs 必须为正数。');
    }

    const offlineTable = normalizeRatesSnapshot(
      options.offlineRates || OFFLINE_RATES,
      OFFLINE_RATES.updatedAt
    );

    let cacheTable = null; // { snapshot, parsed } | null
    let locks = {}; // { [pairKey]: { from, to, rate, lockedAt, parsed } }

    function cloneCache() {
      if (!cacheTable) return null;
      return {
        base: cacheTable.snapshot.base,
        updatedAt: cacheTable.snapshot.updatedAt,
        provider: cacheTable.snapshot.provider,
        rates: {...cacheTable.snapshot.rates}
      };
    }

    function cloneLock(entry) {
      return {
        from: entry.from,
        to: entry.to,
        rate: entry.rate,
        lockedAt: entry.lockedAt
      };
    }

    function exportState() {
      const exportedLocks = {};
      for (const [key, entry] of Object.entries(locks)) {
        exportedLocks[key] = cloneLock(entry);
      }
      return {
        version: 1,
        cache: cloneCache(),
        locks: exportedLocks
      };
    }

    function saveToStorage() {
      if (!storage || typeof storage.setItem !== 'function') return false;
      try {
        storage.setItem(storageKey, JSON.stringify(exportState()));
        return true;
      } catch {
        return false;
      }
    }

    function applyLocks(rawLocks, {strict = false} = {}) {
      const next = {};
      if (rawLocks === undefined || rawLocks === null) return next;
      if (!isPlainObject(rawLocks)) {
        if (strict) throw new Error('手动锁定汇率格式无效。');
        return next;
      }
      for (const entry of Object.values(rawLocks)) {
        try {
          if (!isPlainObject(entry)) throw new Error('锁定项格式无效。');
          const from = requireCurrencyCode(entry.from, '源币种');
          const to = requireCurrencyCode(entry.to, '目标币种');
          if (from === to) throw new Error('相同币种无需锁定汇率。');
          const parsed = parseDecimal(entry.rate, {allowZero: false, label: '锁定汇率'});
          const lockedAt = typeof entry.lockedAt === 'string' && !Number.isNaN(Date.parse(entry.lockedAt))
            ? entry.lockedAt
            : new Date(now()).toISOString();
          next[pairKey(from, to)] = {
            from,
            to,
            rate: parsed.text,
            lockedAt,
            parsed: {num: parsed.num, den: parsed.den}
          };
        } catch (err) {
          if (strict) throw err;
        }
      }
      return next;
    }

    function importState(state) {
      if (!isPlainObject(state) || (state.version !== undefined && state.version !== 1)) {
        throw new Error('无效的汇率状态快照。');
      }
      const nextCache = state.cache
        ? normalizeRatesSnapshot(state.cache, new Date(now()).toISOString())
        : null;
      const nextLocks = applyLocks(state.locks, {strict: true});
      cacheTable = nextCache;
      locks = nextLocks;
      saveToStorage();
      return exportState();
    }

    function loadFromStorage() {
      if (!storage) return false;
      try {
        const raw = storage.getItem(storageKey);
        if (!raw) return false;
        const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (!isPlainObject(data) || (data.version !== undefined && data.version !== 1)) {
          return false;
        }
        let loaded = false;
        if (data.cache) {
          try {
            cacheTable = normalizeRatesSnapshot(data.cache, OFFLINE_RATES.updatedAt);
            loaded = true;
          } catch {
            cacheTable = null;
          }
        } else {
          cacheTable = null;
        }
        locks = applyLocks(data.locks, {strict: false});
        if (Object.keys(locks).length > 0) loaded = true;
        return loaded;
      } catch {
        cacheTable = null;
        locks = {};
        return false;
      }
    }

    function isCacheStale(at = now()) {
      if (!cacheTable) return true;
      const ts = Date.parse(cacheTable.snapshot.updatedAt);
      if (Number.isNaN(ts)) return true;
      const age = at - ts;
      return age < 0 || age >= ttlMs;
    }

    function setCachedRates(payload) {
      const normalized = normalizeRatesSnapshot(payload, new Date(now()).toISOString());
      cacheTable = normalized;
      saveToStorage();
      return cloneCache();
    }

    function getCachedRates() {
      return cloneCache();
    }

    function clearCachedRates() {
      cacheTable = null;
      saveToStorage();
    }

    function lockRate(fromCurrency, toCurrency, rate) {
      const from = requireCurrencyCode(fromCurrency, '源币种');
      const to = requireCurrencyCode(toCurrency, '目标币种');
      if (from === to) throw new Error('相同币种不能设置手动锁定汇率。');
      const parsed = parseDecimal(rate, {allowZero: false, label: '锁定汇率'});
      const entry = {
        from,
        to,
        rate: parsed.text,
        lockedAt: new Date(now()).toISOString(),
        parsed: {num: parsed.num, den: parsed.den}
      };
      locks[pairKey(from, to)] = entry;
      saveToStorage();
      return cloneLock(entry);
    }

    function unlockRate(fromCurrency, toCurrency) {
      const from = requireCurrencyCode(fromCurrency, '源币种');
      const to = requireCurrencyCode(toCurrency, '目标币种');
      const key = pairKey(from, to);
      if (!locks[key]) return false;
      delete locks[key];
      saveToStorage();
      return true;
    }

    function getLockedRate(fromCurrency, toCurrency) {
      const from = requireCurrencyCode(fromCurrency, '源币种');
      const to = requireCurrencyCode(toCurrency, '目标币种');
      const entry = locks[pairKey(from, to)];
      if (!entry) return null;
      return {
        ...cloneLock(entry),
        inverted: entry.from !== from
      };
    }

    function listLockedRates() {
      return Object.values(locks).map(cloneLock);
    }

    function clearLockedRates() {
      locks = {};
      saveToStorage();
    }

    function resolveRateInternal(fromCurrency, toCurrency) {
      const from = requireCurrencyCode(fromCurrency, '源币种');
      const to = requireCurrencyCode(toCurrency, '目标币种');

      if (from === to) {
        const known = Boolean(
          CURRENCIES[from] ||
          offlineTable.parsed[from] ||
          (cacheTable && cacheTable.parsed[from])
        );
        if (!known) {
          throw new Error(`不支持的币种：${from}。`);
        }
        return {
          from,
          to,
          rat: {num: 1n, den: 1n},
          source: 'identity',
          locked: false,
          rateInverted: false,
          stale: false,
          updatedAt: null
        };
      }

      // Priority 1: Manual locked rate (exact forward or exact rational inverse).
      const lock = locks[pairKey(from, to)];
      if (lock) {
        const inverted = lock.from !== from;
        return {
          from,
          to,
          rat: inverted ? invRat(lock.parsed) : lock.parsed,
          source: 'manual',
          locked: true,
          rateInverted: inverted,
          stale: false,
          updatedAt: lock.lockedAt
        };
      }

      // Priority 2: Local cached reference rates (both currencies present in cache).
      if (cacheTable && cacheTable.parsed[from] && cacheTable.parsed[to]) {
        return {
          from,
          to,
          rat: divRat(cacheTable.parsed[to], cacheTable.parsed[from]),
          source: 'cache',
          locked: false,
          rateInverted: false,
          stale: isCacheStale(),
          updatedAt: cacheTable.snapshot.updatedAt
        };
      }

      // Priority 3: Built-in offline fallback rates.
      if (offlineTable.parsed[from] && offlineTable.parsed[to]) {
        return {
          from,
          to,
          rat: divRat(offlineTable.parsed[to], offlineTable.parsed[from]),
          source: 'offline',
          locked: false,
          rateInverted: false,
          stale: true,
          updatedAt: offlineTable.snapshot.updatedAt
        };
      }

      throw new Error(`不支持的币种或缺少可用汇率：${from} -> ${to}。`);
    }

    function formatResolvedRate(resolved) {
      const rate = formatRateString(resolved.rat);
      const inverseRate = formatRateString(invRat(resolved.rat));
      return {
        from: resolved.from,
        to: resolved.to,
        rate,
        rateNumber: Number(formatRateString(resolved.rat, MAX_DECIMALS)),
        inverseRate,
        source: resolved.source,
        locked: resolved.locked,
        rateInverted: resolved.rateInverted,
        stale: resolved.stale,
        updatedAt: resolved.updatedAt
      };
    }

    function getRate(fromCurrency, toCurrency) {
      return formatResolvedRate(resolveRateInternal(fromCurrency, toCurrency));
    }

    function convert(amount, fromCurrency, toCurrency, convertOptions = {}) {
      const parsedAmount = parseDecimal(amount, {allowZero: true, label: '金额'});
      const resolved = resolveRateInternal(fromCurrency, toCurrency);
      const info = CURRENCIES[resolved.to];
      const decimals = convertOptions.decimals !== undefined
        ? convertOptions.decimals
        : (info ? info.decimals : 2);
      const resultRat = mulRat(parsedAmount, resolved.rat);
      const result = formatRatFixed(resultRat, decimals);
      const rateInfo = formatResolvedRate(resolved);
      const formatted = convertOptions.withSymbol
        ? `${info ? info.symbol : `${resolved.to} `}${convertOptions.grouping ? addThousandsGrouping(result) : result}`
        : (convertOptions.grouping ? addThousandsGrouping(result) : result);

      return {
        ...rateInfo,
        amount: parsedAmount.text,
        result,
        value: toSafeExactNumber(result, decimals),
        decimals,
        formatted
      };
    }

    function safeConvert(amount, fromCurrency, toCurrency, convertOptions = {}) {
      try {
        return {ok: true, ...convert(amount, fromCurrency, toCurrency, convertOptions)};
      } catch (err) {
        return {ok: false, error: err instanceof Error ? err.message : String(err)};
      }
    }

    function swap(first, second, third, fourth) {
      let amount;
      let from;
      let to;
      let opts;
      let prevResult;

      if (isPlainObject(first)) {
        amount = first.amount;
        from = first.from;
        to = first.to;
        prevResult = first.result;
        opts = isPlainObject(second) ? second : {};
      } else {
        amount = first;
        from = second;
        to = third;
        opts = isPlainObject(fourth) ? fourth : {};
      }

      let nextAmount = amount;
      if (opts.useResult) {
        if (prevResult !== undefined) {
          nextAmount = prevResult;
        } else {
          nextAmount = convert(amount, from, to, opts).result;
        }
      }
      return convert(nextAmount, to, from, opts);
    }

    if (storage) loadFromStorage();
    if (options.initialState) importState(options.initialState);

    return {
      getRate,
      convert,
      safeConvert,
      swap,
      lockRate,
      unlockRate,
      getLockedRate,
      listLockedRates,
      clearLockedRates,
      setCachedRates,
      updateCachedRates: setCachedRates,
      getCachedRates,
      clearCachedRates,
      isCacheStale,
      loadFromStorage,
      saveToStorage,
      exportState,
      importState
    };
  }

  function detectLocalStorage() {
    if (typeof g.window === 'undefined' || typeof g.document === 'undefined') return null;
    try {
      const store = g.localStorage;
      return store && typeof store.getItem === 'function' ? store : null;
    } catch {
      return null;
    }
  }

  const defaultEngine = createEngine({
    storage: detectLocalStorage()
  });

  const api = {
    COUNTRY_CURRENCY,
    CURRENCIES,
    OFFLINE_RATES,
    DEFAULT_STORAGE_KEY,
    DEFAULT_CACHE_TTL_MS,
    normalizeCountryCode,
    normalizeCurrencyCode,
    currencyForCountry,
    getCurrencyInfo,
    listSupportedCurrencies,
    formatAmount,
    createEngine,
    getRate: defaultEngine.getRate,
    convert: defaultEngine.convert,
    safeConvert: defaultEngine.safeConvert,
    swap: defaultEngine.swap,
    lockRate: defaultEngine.lockRate,
    unlockRate: defaultEngine.unlockRate,
    getLockedRate: defaultEngine.getLockedRate,
    listLockedRates: defaultEngine.listLockedRates,
    clearLockedRates: defaultEngine.clearLockedRates,
    setCachedRates: defaultEngine.setCachedRates,
    updateCachedRates: defaultEngine.updateCachedRates,
    getCachedRates: defaultEngine.getCachedRates,
    clearCachedRates: defaultEngine.clearCachedRates,
    isCacheStale: defaultEngine.isCacheStale,
    exportState: defaultEngine.exportState,
    importState: defaultEngine.importState
  };

  g.TradeCurrency = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
