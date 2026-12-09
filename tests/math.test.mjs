// Независимая проверка генератора: каждое задание заново вычисляется своим парсером выражений.
// Запуск: node tests/math.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const PM = require('../math.js');

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const F = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } let g = gcd(Number(n), Number(d)); g = BigInt(g); return [n / g, d / g]; };
const add = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const sub = (a, b) => F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const mul = (a, b) => F(a[0] * b[0], a[1] * b[1]);
const div = (a, b) => { if (b[0] === 0n) throw new Error('div0'); return F(a[0] * b[1], a[1] * b[0]); };

// рекурсивный спуск: + − · × : ÷ скобки, дроби a/b как деление, "p%" = p/100, "от"/"of" = умножение
function evaluate(src, x) {
  let s = src.replace(/−/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/\s(?:от|of)\s/g, ' * ').replace(/%/g, '%');
  s = s.replace(/(\d)\s*x/g, '$1*x').replace(/(\d)\s*\(/g, '$1*(');
  const toks = s.match(/\d+|[-+*/()%x]/g);
  let i = 0;
  const peek = () => toks[i], next = () => toks[i++];
  function prim() {
    const t = next();
    if (t === '(') { const v = expr(); if (next() !== ')') throw new Error('paren'); return post(v); }
    if (t === 'x') { if (x === undefined) throw new Error('x'); return post(x); }
    if (/^\d+$/.test(t)) return post(F(t));
    throw new Error('tok ' + t + ' in ' + src);
  }
  function post(v) { if (peek() === '%') { next(); return div(v, F(100)); } return v; }
  function term() { let v = prim(); while (peek() === '*' || peek() === '/') { const o = next(), r = prim(); v = o === '*' ? mul(v, r) : div(v, r); } return v; }
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const o = next(), r = term(); v = o === '+' ? add(v, r) : sub(v, r); } return v; }
  const v = expr(); if (i !== toks.length) throw new Error('trailing in ' + src); return v;
}
const same = (a, b) => a[0] * b[1] === b[0] * a[1];

let n = 0, fails = 0; const kinds = {}, ranks = {}, mag = {};
const RAMPS = [0, .5, 1];
for (const lang of ['ru', 'en'])
  for (const topic of PM.TOPICS)
    for (const level of PM.LEVELS)
      for (let k = 0; k < 1500; k++) {
        const ramp = RAMPS[k % 3];
        const p = PM.make(topic, level, lang, ramp); n++;
        const ans = F(p.ans.n, p.ans.d);
        let ok = false, why = '';
        try {
          let q = p.q, m;
          if ((m = q.match(/^(?:сколько % составляет|what % of) (\d+)(?: от | is )(\d+)$/))) {
            // ru: "сколько % составляет a от b"; en: "what % of b is a"
            const [a, b] = lang === 'en' ? [m[2], m[1]] : [m[1], m[2]];
            ok = same(mul(div(F(a), F(b)), F(100)), ans);
          } else if (q.includes('=')) {
            const [L, R] = q.split('=');
            ok = same(evaluate(L, ans), evaluate(R, ans));
          } else ok = same(evaluate(q), ans);
        } catch (e) { why = e.message; }
        // ответ должен быть положительным и не огромным; для целых тем без дробей
        if (ok && (ans[0] <= 0n)) { ok = false; why = 'non-positive'; }
        if (ok && p.topic !== 'fractions' && ans[1] !== 1n) { ok = false; why = 'fraction answer outside fractions topic'; }
        if (!p.hint || !p.why || !p.kind) { ok = false; why = 'missing text'; }
        if (/[—–]/.test(p.q + p.hint + p.why)) { ok = false; why = 'dash'; }
        // в дробных заданиях операнды несократимы (кроме лёгкого уровня с одним знаменателем)
        if (ok && p.topic === 'fractions' && level !== 'easy') for (const m of p.q.matchAll(/(\d+)\/(\d+)/g)) if (gcd(+m[1], +m[2]) !== 1) { ok = false; why = 'reducible operand ' + m[0]; }
        // варианты (бочонки и полосы тумана): 4 разных положительных, верный ровно один
        const ch = p.opts;
        if (ch.length !== 4 || ch.filter(c => same(F(c.n, c.d), ans)).length !== 1 || new Set(ch.map(c => c.n / c.d)).size !== 4 || ch.some(c => c.n <= 0)) { ok = false; why = 'choices ' + ch.map(PM.fstr); }
        // ложные варианты-ловушки действительно неверны
        if (p.traps.some(c => same(F(c.n, c.d), ans))) { ok = false; why = 'trap equals answer'; }
        // место верного ответа среди вариантов по величине
        const rk = ch.filter(c => c.n / c.d < p.ans.n / p.ans.d).length, rkKey = topic + '/' + level;
        (ranks[rkKey] = ranks[rkKey] || [0, 0, 0, 0])[rk]++;
        // нарастание: в начале моря числа не больше, чем в конце
        const mk = topic + '/' + level + '/' + ramp; mag[mk] = (mag[mk] || 0) + Number(ans[0]) / Number(ans[1]);
        // английский режим без кириллицы
        if (lang === 'en' && /[А-Яа-яЁё]/.test(p.q + p.hint + p.why + p.kind)) { ok = false; why = 'cyrillic in en'; }
        // ввод: строка ответа парсится обратно
        if (!PM.eq(PM.parse(PM.fstr(p.ans)), p.ans)) { ok = false; why = 'parse'; }
        kinds[topic + '/' + level] = (kinds[topic + '/' + level] || 0) + 1;
        if (!ok) { fails++; if (fails < 15) console.log('FAIL', lang, topic, level, JSON.stringify(p), why); }
      }
// равномерность места верного ответа: каждое место 15..35 %
for (const [k, r] of Object.entries(ranks)) { const t = r.reduce((a, b) => a + b, 0); if (r.some(v => v / t < .15 || v / t > .35)) { fails++; console.log('FAIL rank', k, r.map(v => (v / t * 100).toFixed(0) + '%').join(' ')); } }
// нарастание внутри моря: средний ответ при ramp=0 не больше, чем при ramp=1 (с запасом на шум)
for (const t of PM.TOPICS) for (const l of PM.LEVELS) { const a = mag[t + '/' + l + '/0'], b = mag[t + '/' + l + '/1']; if (a > b * 1.08) { fails++; console.log('FAIL ramp', t, l, a, b); } }
// parse edge cases
const pc = [['12', [12, 1]], ['3/4', [3, 4]], ['6/8', [3, 4]], ['1 1/2', [3, 2]], ['0.5', [1, 2]], ['abc', null], ['3/0', null]];
for (const [s, e] of pc) { const r = PM.parse(s); const ok = e === null ? r === null : r && r.n === e[0] && r.d === e[1]; if (!ok) { fails++; console.log('FAIL parse', s, r); } }
// примеры для глаза
for (const t of PM.TOPICS) console.log(t.padEnd(12), PM.LEVELS.map(l => { const p = PM.make(t, l, 'ru'); return p.q + ' = ' + PM.fstr(p.ans); }).join('   |   '));
console.log(`\n${n} заданий, ошибок: ${fails}`);
process.exit(fails ? 1 : 0);
