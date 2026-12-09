/* Генератор заданий «Пиратский клад». Работает и в браузере (window.PM), и в node (import/require).
   make(topic, level, lang) -> {q, ans:{n,d}, kind, hint, why}
   q: строка задания. Знаки: + − · : (ru) или + − × ÷ (en), дроби "a/b", неизвестное x.
   ans: рациональное число (d=1 для целых). */
(function (root, factory) {
  const PM = factory();
  if (typeof module === 'object' && module.exports) module.exports = PM;
  else root.PM = PM;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const TOPICS = ['times-table', 'add', 'sub', 'mul', 'div', 'mixed', 'fractions', 'percent', 'equations'];
  const LEVELS = ['easy', 'medium', 'hard'];

  let rnd = Math.random, ramp = 1;
  // ramp < 1 в начале моря: широкие диапазоны чисел сужаются к нижней границе (выбор типа задания не трогаем)
  const R = (a, b) => { if (ramp < 1 && b - a >= 6) b = a + Math.round((b - a) * (.5 + .5 * ramp)); return a + Math.floor(rnd() * (b - a + 1)); };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const fstr = f => f.d === 1 ? String(f.n) : f.n + '/' + f.d;
  const eq = (a, b) => a && b && a.n * b.d === b.n * a.d;

  // знаки по языку
  function S(lang) {
    return lang === 'en'
      ? { mul: '×', div: '÷', of: 'of', min: '−' }
      : { mul: '·', div: ':', of: 'от', min: '−' };
  }
  const L = (lang, ru, en) => lang === 'en' ? en : ru;

  // разложение по разрядам для подсказок к умножению
  function mulWhy(a, b, s, lang) {
    if (a < 10 || b >= 10 && a >= 10 && b > 12) return a + ' ' + s.mul + ' ' + b + ' = ' + a * b;
    const tens = a - a % 10, ones = a % 10;
    if (!ones) return a + ' ' + s.mul + ' ' + b + ' = ' + (a / 10) + ' ' + s.mul + ' ' + b + ' ' + L(lang, 'десятков', 'tens') + ' = ' + a * b;
    return a + ' ' + s.mul + ' ' + b + ' = ' + tens + ' ' + s.mul + ' ' + b + ' + ' + ones + ' ' + s.mul + ' ' + b + ' = ' + tens * b + ' + ' + ones * b + ' = ' + a * b;
  }

  const G = {
    'times-table'(lv, lang, s) {
      if (lv === 0) { const a = R(2, 5), b = R(2, 10); return T(a + ' ' + s.mul + ' ' + b, Q(a * b), L(lang, 'Таблица', 'Times table'),
        L(lang, 'Сложи ' + a + ' раз по ' + b + ' или вспомни таблицу на ' + a + '.', 'Add ' + b + ' ' + a + ' times, or recall the ' + a + ' times table.'),
        a + ' ' + s.mul + ' ' + b + ' = ' + a * b); }
      if (lv === 1) { const a = R(2, 10), b = R(2, 10);
        if (rnd() < .5) return T(a + ' ' + s.mul + ' ' + b, Q(a * b), L(lang, 'Таблица', 'Times table'), L(lang, 'Вспомни таблицу на ' + a + '.', 'Recall the ' + a + ' times table.'), a + ' ' + s.mul + ' ' + b + ' = ' + a * b);
        return T(a * b + ' ' + s.div + ' ' + a, Q(b), L(lang, 'Деление', 'Division'), L(lang, 'Какое число умножить на ' + a + ', чтобы получилось ' + a * b + '?', 'What times ' + a + ' makes ' + a * b + '?'),
          a * b + ' ' + s.div + ' ' + a + ' = ' + b + L(lang, ', потому что ', ', because ') + a + ' ' + s.mul + ' ' + b + ' = ' + a * b); }
      const a = R(3, 12), b = R(3, 12), t = R(0, 2);
      if (t === 0) return T(a + ' ' + s.mul + ' ' + b, Q(a * b), L(lang, 'Таблица', 'Times table'), L(lang, 'Разложи: ' + a + ' ' + s.mul + ' ' + b + ' = ' + a + ' ' + s.mul + ' ' + (b - 1) + ' + ' + a + '.', 'Split it: ' + a + ' ' + s.mul + ' ' + (b - 1) + ' + ' + a + '.'), mulWhy(a, b, s, lang));
      if (t === 1) return T(a * b + ' ' + s.div + ' ' + b, Q(a), L(lang, 'Деление', 'Division'), L(lang, 'Ищи в таблице на ' + b + '.', 'Look in the ' + b + ' times table.'), a * b + ' ' + s.div + ' ' + b + ' = ' + a + L(lang, ', потому что ', ', because ') + b + ' ' + s.mul + ' ' + a + ' = ' + a * b);
      return T(a + ' ' + s.mul + ' x = ' + a * b, Q(b), L(lang, 'Пропущенный множитель', 'Missing factor'), L(lang, 'x = ' + a * b + ' ' + s.div + ' ' + a, 'x = ' + a * b + ' ' + s.div + ' ' + a), 'x = ' + a * b + ' ' + s.div + ' ' + a + ' = ' + b);
    },
    add(lv, lang, s) {
      const [a, b] = lv === 0 ? [R(11, 49), R(5, 29)] : lv === 1 ? [R(28, 89), R(17, 79)] : [R(156, 789), R(128, 498)];
      const ta = a - a % 10, tb = b - b % 10;
      return T(a + ' + ' + b, Q(a + b), L(lang, 'Сложение', 'Addition'), L(lang, 'Сложи отдельно десятки и единицы.', 'Add tens and ones separately.'),
        lv < 2 ? ta + ' + ' + tb + ' = ' + (ta + tb) + ', ' + (a % 10) + ' + ' + (b % 10) + ' = ' + (a % 10 + b % 10) + ', ' + L(lang, 'вместе ', 'total ') + (a + b)
          : a + ' + ' + b + ' = ' + a + ' + ' + (b - b % 100) + ' + ' + (b % 100) + ' = ' + (a + b));
    },
    sub(lv, lang, s) {
      let a, b;
      if (lv === 0) { a = R(20, 60); b = R(3, a - 8); } else if (lv === 1) { a = R(52, 160); b = R(18, a - 12); } else { a = R(302, 950); b = R(117, a - 40); }
      const bt = b - b % 10;
      return T(a + ' ' + s.min + ' ' + b, Q(a - b), L(lang, 'Вычитание', 'Subtraction'), L(lang, 'Вычитай по частям: сначала десятки, потом единицы.', 'Subtract in parts: tens first, then ones.'),
        a + ' ' + s.min + ' ' + bt + ' = ' + (a - bt) + ', ' + (a - bt) + ' ' + s.min + ' ' + (b % 10) + ' = ' + (a - b));
    },
    mul(lv, lang, s) {
      let a, b;
      if (lv === 0) { a = R(11, 25); b = R(2, 5); } else if (lv === 1) { a = R(13, 69); b = R(3, 9); } else if (rnd() < .5) { a = R(12, 39); b = R(11, 19); } else { a = R(112, 349); b = R(3, 8); }
      const hint = b >= 10 ? L(lang, 'Разложи второй множитель: ' + b + ' = 10 + ' + (b - 10) + '.', 'Split: ' + b + ' = 10 + ' + (b - 10) + '.') : L(lang, 'Разложи первый множитель по разрядам.', 'Split the first number by place value.');
      const why = b >= 10 ? a + ' ' + s.mul + ' 10 + ' + a + ' ' + s.mul + ' ' + (b - 10) + ' = ' + a * 10 + ' + ' + a * (b - 10) + ' = ' + a * b : mulWhy(a, b, s, lang);
      return T(a + ' ' + s.mul + ' ' + b, Q(a * b), L(lang, 'Умножение', 'Multiplication'), hint, why);
    },
    div(lv, lang, s) {
      let d, q;
      if (lv === 0) { d = R(2, 9); q = R(2, 10); } else if (lv === 1) { d = R(3, 9); q = R(12, 49); } else { d = R(11, 25); q = R(12, 39); }
      const n = d * q;
      return T(n + ' ' + s.div + ' ' + d, Q(q), L(lang, 'Деление', 'Division'), L(lang, 'Подбери число: что умножить на ' + d + ', чтобы вышло ' + n + '?', 'What times ' + d + ' makes ' + n + '?'),
        n + ' ' + s.div + ' ' + d + ' = ' + q + L(lang, ', потому что ', ', because ') + d + ' ' + s.mul + ' ' + q + ' = ' + n);
    },
    mixed(lv, lang, s) {
      if (lv === 0) return G[pick(['add', 'sub', 'mul', 'div'])](0, lang, s);
      if (lv === 1) {
        const a = R(5, 40), b = R(2, 9), c = R(2, 9);
        if (rnd() < .5) return T(a + ' + ' + b + ' ' + s.mul + ' ' + c, Q(a + b * c), L(lang, 'Порядок действий', 'Order of operations'), L(lang, 'Сначала умножение, потом сложение.', 'Multiply first, then add.'), b + ' ' + s.mul + ' ' + c + ' = ' + b * c + ', ' + a + ' + ' + b * c + ' = ' + (a + b * c));
        const p = b * c, big = p + R(3, 40);
        return T(big + ' ' + s.min + ' ' + p + ' ' + s.div + ' ' + b, Q(big - c), L(lang, 'Порядок действий', 'Order of operations'), L(lang, 'Сначала деление, потом вычитание.', 'Divide first, then subtract.'), p + ' ' + s.div + ' ' + b + ' = ' + c + ', ' + big + ' ' + s.min + ' ' + c + ' = ' + (big - c));
      }
      const a = R(3, 19), b = R(2, 15), c = R(2, 6), d = R(1, Math.min(20, (a + b) * c - 1));
      if (rnd() < .5) return T('(' + a + ' + ' + b + ') ' + s.mul + ' ' + c + ' ' + s.min + ' ' + d, Q((a + b) * c - d), L(lang, 'Скобки', 'Brackets'), L(lang, 'Сначала скобки, потом умножение, потом вычитание.', 'Brackets, then multiply, then subtract.'), a + ' + ' + b + ' = ' + (a + b) + ', ' + (a + b) + ' ' + s.mul + ' ' + c + ' = ' + (a + b) * c + ', ' + (a + b) * c + ' ' + s.min + ' ' + d + ' = ' + ((a + b) * c - d));
      const k = R(2, 9), m = R(2, 9), n = k * m + R(1, 30);
      return T(n + ' ' + s.min + ' ' + k + ' ' + s.mul + ' ' + m + ' + ' + d, Q(n - k * m + d), L(lang, 'Порядок действий', 'Order of operations'), L(lang, 'Сначала умножение, потом слева направо.', 'Multiply first, then left to right.'), k + ' ' + s.mul + ' ' + m + ' = ' + k * m + ', ' + n + ' ' + s.min + ' ' + k * m + ' = ' + (n - k * m) + ', ' + (n - k * m) + ' + ' + d + ' = ' + (n - k * m + d));
    },
    fractions(lv, lang, s) {
      const F = L(lang, 'Дроби', 'Fractions');
      if (lv === 0) {
        const d = R(3, 10), a = R(1, d - 1), b = R(1, d - 1);
        if (rnd() < .5 || a === b) { const r = Q(a + b, d); return T(a + '/' + d + ' + ' + b + '/' + d, r, F, L(lang, 'Знаменатели одинаковые: сложи числители.', 'Same denominators: add the numerators.'), a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + (r.d !== d ? ' = ' + fstr(r) : '')); }
        const hi = Math.max(a, b), lo = Math.min(a, b), r = Q(hi - lo, d);
        return T(hi + '/' + d + ' ' + s.min + ' ' + lo + '/' + d, r, F, L(lang, 'Знаменатели одинаковые: вычти числители.', 'Same denominators: subtract the numerators.'), hi + '/' + d + ' ' + s.min + ' ' + lo + '/' + d + ' = ' + (hi - lo) + '/' + d + (r.d !== d ? ' = ' + fstr(r) : ''));
      }
      if (lv === 1) {
        if (rnd() < .4) { // дробь от числа
          const d = pick([2, 3, 4, 5, 8, 10]), a = co(d), k = R(2, 12), n = d * k;
          return T(a + '/' + d + ' ' + s.of + ' ' + n, Q(a * k), F, L(lang, 'Раздели на знаменатель, умножь на числитель.', 'Divide by the denominator, multiply by the numerator.'), n + ' ' + s.div + ' ' + d + ' = ' + k + ', ' + k + ' ' + s.mul + ' ' + a + ' = ' + a * k);
        }
        const [d1, m] = pick([[2, 2], [2, 3], [2, 4], [3, 2], [3, 3], [4, 2], [5, 2]]), d2 = d1 * m;
        const a = co(d1), b = co(d2), A = a * m;
        if (rnd() < .5 || A <= b) { const r = Q(A + b, d2); return T(a + '/' + d1 + ' + ' + b + '/' + d2, r, F, L(lang, 'Приведи к знаменателю ' + d2 + '.', 'Use the denominator ' + d2 + '.'), a + '/' + d1 + ' = ' + A + '/' + d2 + ', ' + A + '/' + d2 + ' + ' + b + '/' + d2 + ' = ' + (A + b) + '/' + d2 + (r.d !== d2 ? ' = ' + fstr(r) : '')); }
        const r = Q(A - b, d2);
        return T(a + '/' + d1 + ' ' + s.min + ' ' + b + '/' + d2, r, F, L(lang, 'Приведи к знаменателю ' + d2 + '.', 'Use the denominator ' + d2 + '.'), a + '/' + d1 + ' = ' + A + '/' + d2 + ', ' + A + '/' + d2 + ' ' + s.min + ' ' + b + '/' + d2 + ' = ' + (A - b) + '/' + d2 + (r.d !== d2 ? ' = ' + fstr(r) : ''));
      }
      const t = R(0, 2);
      if (t === 2) { // умножение дробей
        const b = R(2, 4), d = R(2, 6), a = co(b), c = co(d);
        const r = Q(a * c, b * d);
        return T(a + '/' + b + ' ' + s.mul + ' ' + c + '/' + d, r, F, L(lang, 'Числитель на числитель, знаменатель на знаменатель.', 'Numerator times numerator, denominator times denominator.'), a + '/' + b + ' ' + s.mul + ' ' + c + '/' + d + ' = ' + a * c + '/' + b * d + (r.d !== b * d ? ' = ' + fstr(r) : ''));
      }
      let d1 = R(2, 6), d2 = R(2, 6); while (d2 === d1 || d1 % d2 === 0 || d2 % d1 === 0) { d1 = R(2, 6); d2 = R(2, 6); }
      const l = d1 * d2 / gcd(d1, d2), a = co(d1), b = co(d2), A = a * l / d1, B = b * l / d2;
      if (t === 0 || A === B) { const r = Q(A + B, l); return T(a + '/' + d1 + ' + ' + b + '/' + d2, r, F, L(lang, 'Общий знаменатель ' + l + '.', 'Common denominator ' + l + '.'), A + '/' + l + ' + ' + B + '/' + l + ' = ' + (A + B) + '/' + l + (r.d !== l ? ' = ' + fstr(r) : '')); }
      const [x, y, X, Y, dx, dy] = A > B ? [a, b, A, B, d1, d2] : [b, a, B, A, d2, d1];
      const r = Q(X - Y, l);
      return T(x + '/' + dx + ' ' + s.min + ' ' + y + '/' + dy, r, F, L(lang, 'Общий знаменатель ' + l + '.', 'Common denominator ' + l + '.'), X + '/' + l + ' ' + s.min + ' ' + Y + '/' + l + ' = ' + (X - Y) + '/' + l + (r.d !== l ? ' = ' + fstr(r) : ''));
    },
    percent(lv, lang, s) {
      const P = L(lang, 'Проценты', 'Percent');
      if (lv === 0) {
        const [p, k] = pick([[10, 10], [50, 2], [25, 4], [100, 1]]), n = k * R(2, 15) * (p === 10 ? 1 : 2);
        return T(p + '% ' + s.of + ' ' + n, Q(n * p / 100), P, p === 100 ? L(lang, '100% это всё число.', '100% is the whole number.') : L(lang, p + '% это 1/' + k + ' числа.', p + '% is 1/' + k + ' of the number.'), p + '% = 1/' + k + ', ' + n + ' ' + s.div + ' ' + k + ' = ' + n / k);
      }
      if (lv === 1) {
        const p = pick([20, 30, 40, 75, 5, 1, 60]), n = (p === 1 || p === 5 ? 100 : 20) * R(1, 9) * (p === 75 ? 1 : 1);
        const n2 = p === 75 ? 4 * R(3, 30) : n;
        const val = n2 * p / 100;
        if (val !== Math.round(val)) return G.percent(1, lang, s);
        return T(p + '% ' + s.of + ' ' + n2, Q(val), P, L(lang, 'Найди 1% или 10%, потом умножь.', 'Find 1% or 10%, then multiply.'), p === 75 ? '75% = 3/4, ' + n2 + ' ' + s.div + ' 4 ' + s.mul + ' 3 = ' + val : '1% = ' + n2 / 100 + ', ' + p + ' ' + s.mul + ' ' + n2 / 100 + ' = ' + val);
      }
      const t = R(0, 2);
      if (t === 0) { const p = pick([15, 35, 45, 120, 150]), n = 20 * R(2, 20), val = n * p / 100; return T(p + '% ' + s.of + ' ' + n, Q(val), P, L(lang, 'Сложи части: 10%, 5%, 100%…', 'Build it from 10%, 5%, 100%...'), '10% = ' + n / 10 + ', ' + p + '% = ' + p / 10 + ' ' + s.mul + ' ' + n / 10 + ' = ' + val); }
      if (t === 1) { const p = pick([10, 20, 25, 50, 75, 5]), b = pick([20, 40, 60, 80, 100, 200]), a = b * p / 100; if (a !== Math.round(a)) return G.percent(2, lang, s);
        return T(L(lang, 'сколько % составляет ' + a + ' от ' + b, 'what % of ' + b + ' is ' + a), Q(p), P, L(lang, 'Раздели ' + a + ' на ' + b + ' и умножь на 100.', 'Divide ' + a + ' by ' + b + ', multiply by 100.'), a + ' ' + s.div + ' ' + b + ' ' + s.mul + ' 100 = ' + p + '%'); }
      const p = pick([10, 20, 25, 30, 50]), n = 20 * R(2, 15), val = n - n * p / 100;
      return T(L(lang, n + ' ' + s.min + ' ' + p + '% ' + s.of + ' ' + n, n + ' ' + s.min + ' ' + p + '% ' + s.of + ' ' + n), Q(val), P, L(lang, 'Найди скидку, потом вычти.', 'Find the discount, then subtract.'), p + '% ' + s.of + ' ' + n + ' = ' + n * p / 100 + ', ' + n + ' ' + s.min + ' ' + n * p / 100 + ' = ' + val);
    },
    equations(lv, lang, s) {
      const E = L(lang, 'Уравнение', 'Equation');
      const x = lv === 2 ? R(2, 25) : R(2, 20);
      if (lv === 0) {
        const t = R(0, 3), a = R(2, 30), k = R(2, 9);
        if (t === 0) return T('x + ' + a + ' = ' + (x + a), Q(x), E, L(lang, 'Вычти ' + a + ' из обеих частей.', 'Subtract ' + a + ' from both sides.'), 'x = ' + (x + a) + ' ' + s.min + ' ' + a + ' = ' + x);
        if (t === 1) return T('x ' + s.min + ' ' + a + ' = ' + x, Q(x + a), E, L(lang, 'Прибавь ' + a + ' к обеим частям.', 'Add ' + a + ' to both sides.'), 'x = ' + x + ' + ' + a + ' = ' + (x + a));
        if (t === 2) return T(k + 'x = ' + k * x, Q(x), E, L(lang, 'Раздели обе части на ' + k + '.', 'Divide both sides by ' + k + '.'), 'x = ' + k * x + ' ' + s.div + ' ' + k + ' = ' + x);
        return T('x ' + s.div + ' ' + k + ' = ' + x, Q(x * k), E, L(lang, 'Умножь обе части на ' + k + '.', 'Multiply both sides by ' + k + '.'), 'x = ' + x + ' ' + s.mul + ' ' + k + ' = ' + x * k);
      }
      if (lv === 1) {
        const a = R(2, 9), b = R(1, 30);
        if (rnd() < .5) return T(a + 'x + ' + b + ' = ' + (a * x + b), Q(x), E, L(lang, 'Сначала убери ' + b + ', потом раздели на ' + a + '.', 'Remove ' + b + ' first, then divide by ' + a + '.'), a + 'x = ' + (a * x + b) + ' ' + s.min + ' ' + b + ' = ' + a * x + ', x = ' + a * x + ' ' + s.div + ' ' + a + ' = ' + x);
        const bb = Math.min(b, a * x - 1);
        return T(a + 'x ' + s.min + ' ' + bb + ' = ' + (a * x - bb), Q(x), E, L(lang, 'Сначала прибавь ' + bb + ', потом раздели на ' + a + '.', 'Add ' + bb + ' first, then divide by ' + a + '.'), a + 'x = ' + (a * x - bb) + ' + ' + bb + ' = ' + a * x + ', x = ' + a * x + ' ' + s.div + ' ' + a + ' = ' + x);
      }
      const t = R(0, 2);
      if (t === 0) { const c = R(2, 6), a = c + R(1, 5), b = R(1, 20), d = (a - c) * x + b;
        return T(a + 'x + ' + b + ' = ' + c + 'x + ' + d, Q(x), E, L(lang, 'Собери x слева, числа справа.', 'Collect x on the left, numbers on the right.'), a + 'x ' + s.min + ' ' + c + 'x = ' + d + ' ' + s.min + ' ' + b + ', ' + (a - c) + 'x = ' + (d - b) + ', x = ' + x); }
      if (t === 1) { const a = R(2, 6), b = R(1, 9); return T(a + '(x + ' + b + ') = ' + a * (x + b), Q(x), E, L(lang, 'Раздели обе части на ' + a + '.', 'Divide both sides by ' + a + '.'), 'x + ' + b + ' = ' + (x + b) + ', x = ' + x); }
      const a = R(2, 5), b = R(1, 15), xx = a * R(1, 9);
      return T('x/' + a + ' + ' + b + ' = ' + (xx / a + b), Q(xx), E, L(lang, 'Убери ' + b + ', потом умножь на ' + a + '.', 'Remove ' + b + ', then multiply by ' + a + '.'), 'x/' + a + ' = ' + xx / a + ', x = ' + xx / a + ' ' + s.mul + ' ' + a + ' = ' + xx);
    }
  };
  function co(d, lo = 1) { let a; do a = R(lo, d - 1); while (gcd(a, d) !== 1); return a; }
  function T(q, ans, kind, hint, why) { return { q, ans, kind, hint, why }; }

  function make(topic, level, lang, rampArg) {
    if (topic === 'orig') topic = 'times-table';
    const lv = typeof level === 'number' ? level : Math.max(0, LEVELS.indexOf(level));
    const t = G[topic] ? topic : 'times-table';
    ramp = rampArg == null ? 1 : Math.max(0, Math.min(1, rampArg));
    let p; try { p = G[t](lv, lang, S(lang)); } finally { ramp = 1; }
    p.topic = t; p.frac = p.ans.d !== 1 || /\d\/\d/.test(p.q) && t === 'fractions';
    p.traps = traps(p);
    p.opts = choices(p.ans, p.traps, t === 'fractions');
    return p;
  }

  /* типичные ошибки: из них берутся ложные варианты и ложные полосы тумана */
  const digitsOp = (x, y, f) => { let r = 0, k = 1; while (x || y) { r += f(x % 10, y % 10) * k; x = Math.floor(x / 10); y = Math.floor(y / 10); k *= 10; } return r; };
  function traps(p) {
    const A = p.ans, out = [], q = p.q.replace(/[×·]/g, '*').replace(/[÷:]/g, '/').replace(/−/g, '-');
    const add = v => { if (v && v.n > 0 && !eq(v, A) && !out.some(o => eq(o, v))) out.push(v); };
    const ok = v => Number.isInteger(v) && v > 0;
    let m;
    if (A.d === 1) {
      const a = A.n, put = v => { if (ok(v) && Math.abs(v - a) <= Math.max(12, a * .6)) add(Q(v)); },
        wide = v => { if (ok(v) && v >= a / 10 && v <= a * 5) add(Q(v)); }; // ошибки порядка действий и процентов уводят далеко
      if ((m = q.match(/^(\d+) ([-+*/]) (\d+)$/))) {
        const x = +m[1], y = +m[3];
        if (m[2] === '+') { put(digitsOp(x, y, (u, v) => (u + v) % 10)); put(a - 10); put(a + 10); }
        if (m[2] === '-') { put(digitsOp(x, y, (u, v) => Math.abs(u - v))); put(a + 10); put(a - 10); }
        if (m[2] === '*') { put(a + x); put(a - x); put(a + y); put(a - y); }
        if (m[2] === '/') { put(a + 1); put(a - 1); put(x - y); }
      } else if ((m = q.match(/^(\d+) \+ (\d+) \* (\d+)$/))) wide((+m[1] + +m[2]) * +m[3]);
      else if ((m = q.match(/^(\d+) - (\d+) \/ (\d+)$/))) wide((+m[1] - +m[2]) / +m[3]);
      else if ((m = q.match(/^\((\d+) \+ (\d+)\) \* (\d+) - (\d+)$/))) wide(+m[1] + +m[2] * +m[3] - +m[4]);
      else if ((m = q.match(/^(\d+) - (\d+) \* (\d+) \+ (\d+)$/))) { wide((+m[1] - +m[2]) * +m[3] + +m[4]); wide(+m[1] - +m[2] * +m[3] - +m[4]); }
      else if ((m = q.match(/^(\d+)% \S+ (\d+)$/))) { const pc = +m[1], n = +m[2]; wide(n - a); wide(n * pc / 10); wide(a / 10); wide(a * 2); wide(n / pc); }
      else if ((m = q.match(/(\d+) - (\d+)% \S+ \d+$/))) wide(+m[1] * +m[2] / 100);
      else if (/%/.test(p.q) || /%/.test(p.why)) { wide(100 - a); wide(a * 2); wide(a / 2); }
      else if (/x/.test(q)) {
        const ns = (q.match(/\d+/g) || []).map(Number), c = ns[ns.length - 1];
        for (const n of ns.slice(0, -1)) { wide(c + n); wide(c - n); wide(c / n); }
        put(a + 1); put(a - 1);
      } else if ((m = q.match(/^(\d+)\/(\d+) \S+ (\d+)$/))) { put(+m[3] / +m[2]); put(+m[3] / +m[1]); }
    } else {
      if ((m = q.match(/^(\d+)\/(\d+) ([-+*]) (\d+)\/(\d+)$/))) {
        const [a, b, c, d] = [+m[1], +m[2], +m[4], +m[5]];
        if (m[3] === '+') add(Q(a + c, b + d));
        if (m[3] === '-' && b !== d) add(Q(Math.abs(a - c), Math.abs(b - d)));
        if (m[3] === '*') { add(Q(a * d, b * c)); add(Q(a + c, b + d)); }
        if (b === d && m[3] !== '*') add(Q(m[3] === '+' ? a + c : Math.abs(a - c), b + d));
      }
      add(Q(A.n + 1, A.d)); if (A.n > 1) add(Q(A.n - 1, A.d));
    }
    return out;
  }
  // ввод ученика: "12", "3/4", "1 1/2"
  function parse(str) {
    str = String(str).trim().replace(',', '.');
    let m;
    if ((m = str.match(/^(\d+)\s+(\d+)\/(\d+)$/))) { const d = +m[3]; if (!d) return null; return Q(+m[1] * d + +m[2], d); }
    if ((m = str.match(/^(\d+)\/(\d+)$/))) { const d = +m[2]; if (!d) return null; return Q(+m[1], d); }
    if ((m = str.match(/^-?\d+$/))) return Q(+str);
    if ((m = str.match(/^\d+\.\d+$/))) { const p = str.split('.')[1].length, d = 10 ** p; return Q(Math.round(+str * d), d); }
    return null;
  }
  const val = f => f.n / f.d;

  /* четыре варианта (бочонки на лёгком уровне и полосы тумана на всех уровнях).
     Место верного ответа среди вариантов по величине выбирается равновероятно,
     порядок кнопок перемешан; сначала берутся типичные ошибки, потом соседние числа. */
  function choices(ans, tr, frac) {
    const v0 = val(ans), want = R(0, 3), seen = [ans];
    const fresh = c => c && c.n > 0 && !seen.some(o => eq(o, c));
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const lo = [], hi = [];
    const take = c => { if (fresh(c)) { seen.push(c); (val(c) < v0 ? lo : hi).push(c); } };
    shuffle((tr || []).slice()).forEach(take);
    // соседние значения: целые на шаг 1..sp, дроби на 1..3 по числителю
    const near = [];
    if (ans.d === 1) {
      const sp = Math.max(3, Math.round(ans.n * .15)); for (let k = 1; k <= sp + 3; k++) near.push(Q(ans.n - k), Q(ans.n + k));
      if (frac && ans.n === 1) for (let k = 2; k <= 6; k++) near.push(Q(ans.n * k - 1, k), Q(ans.n * k + 1, k)); // целый ответ в дробях: соседи-дроби
    }
    else for (let k = 1; k <= 4; k++) near.push(Q(ans.n - k, ans.d), Q(ans.n + k, ans.d));
    // запасные соседи: только если не хватило своих (малые дроби и целые ответы в дробях)
    const spare = [];
    if (ans.d !== 1) for (let k = 1; k <= 3; k++) { spare.push(Q(ans.n, ans.d + k), Q(2 * ans.n - 1, 2 * ans.d)); if (ans.d - k >= 2) spare.push(Q(ans.n, ans.d - k)); }
    const side = (arr, lower) => arr.filter(c => c.n > 0 && (lower ? val(c) < v0 : val(c) > v0));
    const nearLo = shuffle(side(near, 1)).concat(shuffle(side(spare, 1))), nearHi = shuffle(side(near, 0)).concat(shuffle(side(spare, 0)));
    const pickSide = (side, pool, n) => { const r = shuffle(side.slice()).slice(0, n); for (const c of pool) { if (r.length >= n) break; if (!r.some(o => eq(o, c)) && !eq(c, ans)) r.push(c); } return r; };
    let below = pickSide(lo, nearLo, want), above = pickSide(hi, nearHi, 3 - want);
    if (below.length < want) above = pickSide(hi, nearHi, 3 - below.length);
    const out = shuffle([ans, ...below, ...above]);
    return out;
  }

  return { TOPICS, LEVELS, make, parse, eq, fstr, val, choices, Q, setRandom: f => { rnd = f; } };
});
