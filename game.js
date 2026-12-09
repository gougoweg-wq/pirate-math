/* Пиратский клад: ответ на задание это дальность выстрела. Враг прячется в тумане на этой дальности.
   Промах показывает, на сколько недолёт или перелёт. Пять морей, в последнем кракен. */
(function () {
  'use strict';
  const GAME = 'pirate-math';
  const $ = id => document.getElementById(id);
  const LV = ['easy', 'medium', 'hard'];

  /* ---------------- тексты ---------------- */
  const TX = {
    ru: {
      title: 'Пиратский клад', titleHtml: 'Пиратский <em>клад</em>', loading: 'Сушим порох…', gold: 'дублонов', pause: 'Пауза', hint: 'Подсказка', range: 'Дальность',
      soundOn: 'Звук: вкл', soundOff: 'Звук: выкл', kegsTip: 'Три попадания с первого выстрела подряд заряжают бортовой залп',
      lede: 'Ответ на задание это дальность выстрела. Враг прячется в одной из полос тумана, ровно на этой дальности.',
      whatCount: 'Что считаем', whoBridge: 'Кто на мостике', go: 'В путь', sailsH: 'Паруса',
      ranks: [['Юнга', 'лёгкий'], ['Боцман', 'средний'], ['Капитан', 'сложный']],
      topics: { 'times-table': 'Таблица и деление', add: 'Сложение', sub: 'Вычитание', mul: 'Умножение', div: 'Деление', mixed: 'Смешанное', fractions: 'Дроби', percent: 'Проценты', equations: 'Уравнения' },
      seas: ['Бухта юнги', 'Коралловые рифы', 'Туманный пролив', 'Штормовое море', 'Логово кракена'],
      goNote: (s, st) => 'Следующее: ' + s + (st ? '. Звёзд на этой теме: ' + st + ' из 15' : ''),
      locked: 'Сначала пройди предыдущее море',
      entry: (i, n) => 'запись ' + i + ' из ' + n, krakenEntry: (hp) => 'у кракена ' + hp + ' ' + (hp % 10 === 1 && hp % 100 !== 11 ? 'щупальце' : hp % 10 >= 2 && hp % 10 <= 4 && (hp % 100 < 12 || hp % 100 > 14) ? 'щупальца' : 'щупалец'),
      under: d => 'недолёт ' + d, over: d => 'перелёт ' + d, near: 'Почти!', offMap: 'перелёт!',
      miss1: 'Мимо! ', miss2: 'Верно так: ', bosun: 'Боцман стреляет сам: ', hit: ['Попал!', 'В щепки!', 'Есть!', 'Точно в цель!'],
      broadside: 'Бортовой залп!', bang: 'БАХ!', typeFirst: 'Сначала введи дальность',
      paused: 'Пауза', pausedTxt: 'Корабль стоит на якоре. Можно передохнуть.', resume: 'Дальше', toMap: 'К карте', journal: 'Для учителя: журнал ответов',
      seaDone: 'Море пройдено', krakenDone: 'Клад найден!', firstTry: 'С первого выстрела', goldGot: 'Дублонов за море', best: 'Лучший результат',
      next: 'Следующее море', again: 'Ещё раз', map: 'Карта', sailCost: c => c + ' дубл.', sailNames: ['Парусина', 'Полоски', 'Заплаты', 'Алые', 'Чёрные'],
      fracHelp: 'дробь вводи через /', mapLabel: 'Карта морей',
      noCanvas: 'Этот браузер не умеет рисовать игру (нет Canvas). Открой её в Chrome, Firefox, Edge или Safari.'
    },
    en: {
      title: 'Pirate Treasure', titleHtml: 'Pirate <em>Treasure</em>', loading: 'Drying the powder…', gold: 'doubloons', pause: 'Pause', hint: 'Hint', range: 'Range',
      soundOn: 'Sound: on', soundOff: 'Sound: off', kegsTip: 'Three first-shot hits in a row load a broadside',
      lede: 'Your answer is how far the cannonball flies. The enemy hides in one of the fog banks, right at that distance.',
      whatCount: 'Pick your math', whoBridge: "Who's on the bridge?", go: 'Set sail', sailsH: 'Sails',
      ranks: [['Cabin boy', 'easy'], ['Bosun', 'medium'], ['Captain', 'hard']],
      topics: { 'times-table': 'Times table', add: 'Addition', sub: 'Subtraction', mul: 'Multiplication', div: 'Division', mixed: 'Mixed', fractions: 'Fractions', percent: 'Percent', equations: 'Equations' },
      seas: ['Cabin Boy Cove', 'Coral Reefs', 'Fog Strait', 'Storm Sea', "Kraken's Lair"],
      goNote: (s, st) => 'Next: ' + s + (st ? '. Stars on this topic: ' + st + ' of 15' : ''),
      locked: 'Finish the previous sea first',
      entry: (i, n) => 'entry ' + i + ' of ' + n, krakenEntry: (hp) => 'kraken has ' + hp + (hp === 1 ? ' tentacle' : ' tentacles'),
      under: d => 'short by ' + d, over: d => 'long by ' + d, near: 'So close!', offMap: 'way too long!',
      miss1: 'Missed! ', miss2: "Here's how: ", bosun: 'The bosun takes the shot: ', hit: ['Hit!', 'Splinters!', 'Got it!', 'Dead on!'],
      broadside: 'Broadside!', bang: 'BOOM!', typeFirst: 'Enter the range first',
      paused: 'Paused', pausedTxt: 'The ship is at anchor. Take a breath.', resume: 'Continue', toMap: 'To the map', journal: 'For the teacher: answer log',
      seaDone: 'Sea cleared', krakenDone: 'Treasure found!', firstTry: 'First-shot hits', goldGot: 'Doubloons this sea', best: 'Best',
      next: 'Next sea', again: 'Again', map: 'Map', sailCost: c => c + ' doubloons', sailNames: ['Canvas', 'Stripes', 'Patches', 'Scarlet', 'Black'],
      fracHelp: 'type fractions with /', mapLabel: 'Sea chart',
      noCanvas: "This browser can't draw the game (no Canvas). Please open it in Chrome, Firefox, Edge or Safari."
    }
  };
  let lang = 'ru';
  const t = k => TX[lang][k];

  /* ---------------- сохранение ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('pm2-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pm2-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const SEAS = [{ n: 5 }, { n: 6 }, { n: 7, fog: 1.15 }, { n: 7, storm: 1 }, { n: 8, kraken: 1 }];
  const SAILS = [{ id: 'plain', cost: 0 }, { id: 'stripes', cost: 120 }, { id: 'patches', cost: 220 }, { id: 'scarlet', cost: 340 }, { id: 'black', cost: 480 }];
  const S = {
    topic: store.get('topic', 'times-table'), level: store.get('level', 1), sea: 0,
    gold: store.get('gold', 0), sails: store.get('sails', ['plain']), sail: store.get('sail', 'plain'),
    progress: store.get('progress', {}), sound: store.get('sound', false)
  };
  if (!PM.TOPICS.includes(S.topic)) S.topic = 'times-table';
  if (!(S.level >= 0 && S.level <= 2)) S.level = 1;
  lang = store.get('lang', 'ru') === 'en' ? 'en' : 'ru';
  const key = () => S.topic + '|' + S.level;
  const prog = () => S.progress[key()] || (S.progress[key()] = { stars: [0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0] });
  const unlocked = i => i === 0 || prog().stars[i - 1] > 0;
  const nextSea = () => { const p = prog(); for (let i = 0; i < 5; i++) if (!p.stars[i]) return unlocked(i) ? i : 0; return 0; };

  // параметры адреса: ?topic=&level=&lang= пропускают меню
  const qs = new URLSearchParams(location.search);
  let skipMenu = false;
  if (qs.get('lang') === 'en' || qs.get('lang') === 'ru') lang = qs.get('lang');
  { let tp = qs.get('topic'); if (tp === 'orig' || tp === 'table') tp = 'times-table'; if (tp && PM.TOPICS.includes(tp)) { S.topic = tp; skipMenu = true; } }
  if (LV.includes(qs.get('level'))) { S.level = LV.indexOf(qs.get('level')); skipMenu = skipMenu || !!qs.get('topic'); }

  /* ---------------- звук (выключен по умолчанию) ---------------- */
  let ac = null;
  function audio() { if (!S.sound) return null; try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) { ac = null; } return ac; }
  function tone(f, d, type, v, delay) { const a = audio(); if (!a) return; try { const t0 = a.currentTime + (delay || 0), o = a.createOscillator(), g = a.createGain(); o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t0); g.gain.setValueAtTime(v || .2, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + d + .02); } catch (e) { } }
  let noiseBuf = null;
  function noise(d, v, f, hp) { const a = audio(); if (!a) return; try { if (!noiseBuf) { noiseBuf = a.createBuffer(1, a.sampleRate * 1.5, a.sampleRate); const c = noiseBuf.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(), t0 = a.currentTime; s.buffer = noiseBuf; fl.type = hp ? 'highpass' : 'lowpass'; fl.frequency.value = f; g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + d); s.connect(fl).connect(g).connect(a.destination); s.start(t0); s.stop(t0 + d); } catch (e) { } }
  const sfx = {
    boom() { noise(.5, .7, 380); tone(70, .3, 'sine', .35); },
    splash() { noise(.45, .35, 1800, true); },
    crack() { noise(.25, .6, 1200); tone(140, .2, 'square', .08); },
    coin(i) { tone(988 + i * 60, .09, 'square', .05, i * .05); },
    star(i) { tone(523 * [1, 1.25, 1.5][i], .25, 'triangle', .2); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .3, 'triangle', .18, i * .12)); },
    slap() { noise(.35, .6, 260); }
  };

  /* ---------------- холст и рисование тушью ---------------- */
  const INK = '#2a1f16', INK2 = 'rgba(42,31,22,.55)', INK3 = 'rgba(42,31,22,.28)', WAX = '#a8261b', SEA = 'rgba(47,93,98,', PAPER_HI = '#f4ead0', PAPER = '#eadcb8', PAPER_LO = '#d6c294';
  const cv = $('cv');
  const ctx = cv.getContext && cv.getContext('2d');
  // экран загрузки сразу на нужном языке
  document.documentElement.lang = lang; document.title = t('title');
  document.querySelectorAll('#loading [data-t], #nocanvas [data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  if (!ctx) { $('loading').hidden = true; $('nocanvas').hidden = false; return; }
  let W = 0, H = 0, DPR = 1, quality = 1; // quality 0 на слабых машинах
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  // линия «от руки»: лёгкое дрожание пера
  function inkLine(g, pts, rnd, amp) {
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 18));
      for (let k = 1; k <= n; k++) { const f = k / n, j = k === n ? 0 : (rnd() - .5) * amp; g.lineTo(x0 + (x1 - x0) * f + j, y0 + (y1 - y0) * f + j); }
    }
    g.stroke();
  }
  function hatch(g, x, y, w, h, gap, ang, rnd) { // штриховка прямоугольной области (обрезка задаётся снаружи)
    g.beginPath(); const L = w + h;
    for (let d = -L; d < L; d += gap) { const j = (rnd() - .5) * gap * .4; g.moveTo(x + d + j, y + h); g.lineTo(x + d + j + h * Math.tan(ang), y); }
    g.stroke();
  }

  /* корабль сбоку, нос вправо; s = высота спрайта */
  function drawShip(s, opts) {
    const w = s * 1.25, c = mk(w + 8, s + 8), g = c.getContext('2d'), rnd = mulberry(opts.seed || 3);
    g.translate(4, 4); g.lineJoin = 'round'; g.lineCap = 'round';
    const X = v => v * w, Y = v => v * s;
    // корпус
    const hull = new Path2D(); hull.moveTo(X(.03), Y(.6)); hull.lineTo(X(.2), Y(.6)); hull.lineTo(X(.22), Y(.68)); hull.quadraticCurveTo(X(.6), Y(.7), X(.9), Y(.62));
    hull.lineTo(X(.86), Y(.74)); hull.quadraticCurveTo(X(.55), Y(.98), X(.12), Y(.86)); hull.closePath();
    g.fillStyle = opts.hull || '#cdb685'; g.fill(hull);
    g.save(); g.clip(hull); g.strokeStyle = INK2; g.lineWidth = 1; hatch(g, 0, Y(.75), w, Y(.25), 5, .6, rnd);
    g.strokeStyle = INK3; g.beginPath(); g.moveTo(X(.1), Y(.76)); g.quadraticCurveTo(X(.55), Y(.84), X(.88), Y(.69)); g.stroke(); g.restore();
    g.strokeStyle = INK; g.lineWidth = Math.max(1.6, s / 70); g.stroke(hull);
    // пушечные порты
    g.fillStyle = INK; for (let i = 0; i < 4; i++) g.fillRect(X(.3 + i * .13), Y(.71 - i * .01), s * .045, s * .04);
    // бушприт
    g.beginPath(); g.moveTo(X(.86), Y(.62)); g.lineTo(X(1.0), Y(.5)); g.stroke();
    // мачты
    const masts = [[.36, .06], [.64, .14]];
    g.lineWidth = Math.max(2, s / 55);
    masts.forEach(([mx, top]) => { g.beginPath(); g.moveTo(X(mx), Y(.66)); g.lineTo(X(mx), Y(top)); g.stroke(); });
    // такелаж
    g.lineWidth = .8; g.strokeStyle = INK2;
    inkLine(g, [[X(.36), Y(.06)], [X(.05), Y(.6)]], rnd, 1); inkLine(g, [[X(.36), Y(.06)], [X(.64), Y(.14)], [X(1.0), Y(.5)]], rnd, 1);
    // паруса
    masts.forEach(([mx, top], mi) => {
      [[top + .06, .19], [top + .28, .21]].forEach(([y0, hh], si) => {
        const half = (mi ? .12 : .14) - si * .01, x0 = X(mx - half), x1 = X(mx + half), yy = Y(y0), yb = Y(y0 + hh), belly = s * .05;
        const sp = new Path2D(); sp.moveTo(x0, yy); sp.lineTo(x1, yy); sp.quadraticCurveTo(x1 + belly, (yy + yb) / 2, x1 - s * .01, yb); sp.lineTo(x0 + s * .01, yb); sp.quadraticCurveTo(x0 + belly * .6, (yy + yb) / 2, x0, yy); sp.closePath();
        g.fillStyle = opts.sail === 'black' ? '#3a2e24' : opts.sail === 'scarlet' ? '#b8432f' : PAPER_HI; g.fill(sp);
        g.save(); g.clip(sp);
        if (opts.sail === 'stripes') { g.fillStyle = 'rgba(168,38,27,.75)'; for (let k = 0; k < 3; k++) g.fillRect(x0 + (x1 - x0) * (.18 + k * .3), yy, (x1 - x0) * .12, yb - yy); }
        if (opts.sail === 'patches') { g.fillStyle = PAPER_LO; g.fillRect(x0 + (x1 - x0) * .55, yy + (yb - yy) * .25, (x1 - x0) * .25, (yb - yy) * .3); g.strokeStyle = INK2; g.lineWidth = 1; g.setLineDash([2, 2]); g.strokeRect(x0 + (x1 - x0) * .55, yy + (yb - yy) * .25, (x1 - x0) * .25, (yb - yy) * .3); g.setLineDash([]); g.fillRect(x0 + (x1 - x0) * .12, yy + (yb - yy) * .6, (x1 - x0) * .2, (yb - yy) * .25); }
        g.strokeStyle = opts.sail === 'black' ? 'rgba(234,220,184,.35)' : INK3; g.lineWidth = 1;
        for (let k = 1; k < 5; k++) { const xx = x1 - (x1 - x0) * k * .09; g.beginPath(); g.moveTo(xx, yy + 2); g.quadraticCurveTo(xx + belly * .8, (yy + yb) / 2, xx - 2, yb - 2); g.stroke(); }
        g.restore();
        g.strokeStyle = INK; g.lineWidth = Math.max(1.4, s / 85); g.stroke(sp);
        g.beginPath(); g.moveTo(x0 - s * .02, yy); g.lineTo(x1 + s * .02, yy); g.lineWidth = Math.max(1.6, s / 70); g.stroke();
      });
    });
    // флаг
    const fx = X(.36), fy = Y(.06), fw = s * .17, fh = s * .09;
    g.beginPath(); g.moveTo(fx, fy); g.quadraticCurveTo(fx + fw * .5, fy - fh * .25, fx + fw, fy + fh * .1); g.lineTo(fx + fw * .82, fy + fh * .5); g.lineTo(fx + fw, fy + fh * .9);
    g.quadraticCurveTo(fx + fw * .5, fy + fh * .7, fx, fy + fh); g.closePath(); g.fillStyle = opts.flag || WAX; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.2; g.stroke();
    if (opts.skull) { g.fillStyle = PAPER_HI; g.beginPath(); g.arc(fx + fw * .4, fy + fh * .42, fh * .2, 0, 7); g.fill(); g.fillRect(fx + fw * .34, fy + fh * .55, fh * .25, fh * .12); }
    return { c, w: w + 8, h: s + 8, mx: X(.98) + 4, my: Y(.66) + 4 };
  }

  /* туман: полоса на воде и облака над ней; сверху точечная гравюра и завитки по кромке */
  function drawFog(w, h, seed) {
    const c = mk(w, h), g = c.getContext('2d'), rnd = mulberry(seed);
    const rMax = Math.min(h * .22, w * .16), blobs = [];
    for (let i = 0; i < 11; i++) { const r = rMax * (.6 + .4 * rnd()); blobs.push([w * .5 + (rnd() - .5) * (w - 2 * r - 8), h * (.42 + .22 * rnd()), r]); }
    const band = new Path2D(); const by = h * .62, bh = h * .3, br = bh / 2;
    band.moveTo(br, by); band.lineTo(w - br, by); band.arc(w - br, by + br, br, -Math.PI / 2, Math.PI / 2); band.lineTo(br, by + bh); band.arc(br, by + br, br, Math.PI / 2, Math.PI * 1.5);
    blobs.sort((p, q) => p[1] - q[1]);
    g.fillStyle = PAPER; g.fill(band); g.strokeStyle = INK2; g.lineWidth = 1.3;
    blobs.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.beginPath(); g.arc(x, y, r, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); });
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = INK3; const dots = quality ? 1100 : 350;
    for (let i = 0; i < dots; i++) { const x = rnd() * w, y = rnd() * h; if (rnd() < .25 + (y / h) * .6) g.fillRect(x, y, 1.4, 1.4); }
    // мягкий низ: туман тает в волнах
    g.globalCompositeOperation = 'destination-out';
    const gr = g.createLinearGradient(0, h * .8, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = gr; g.fillRect(0, h * .8, w, h * .2);
    g.globalCompositeOperation = 'source-over';
    return c;
  }

  /* ---------------- сцена ---------------- */
  const scene = { bg: null, waves: null, player: null, enemy: null, ruler: null, fog: null, seaY: 0, x0: 0, x1: 0, rulerY: 0 };
  let axis = { min: 0, max: 10, frac: false, den: 1 };
  function v2x(v) { return scene.x0 + (v - axis.min) / (axis.max - axis.min) * (scene.x1 - scene.x0); }

  function resize() {
    const r = $('stage').getBoundingClientRect();
    W = Math.max(320, r.width); H = Math.max(180, r.height);
    DPR = quality ? Math.min(window.devicePixelRatio || 1, 1.5) : 1;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    scene.seaY = Math.round(H * .6); scene.rulerY = Math.round(scene.seaY + (H - scene.seaY) * .5);
    scene.x0 = Math.round(W * .27); scene.x1 = Math.round(W * .955);
    buildBg(); buildShips(); buildRuler(); buildFog(); dirty = true;
  }

  function buildBg() {
    const c = mk(W * DPR, H * DPR), g = c.getContext('2d'), rnd = mulberry(17 + S.sea);
    g.scale(DPR, DPR); g.lineCap = 'round';
    const sy = scene.seaY, sea = SEAS[S.sea];
    // румбы от розы ветров
    const cx = W - Math.min(W, H) * .17, cy = H * .2, R = Math.min(W, H) * .11;
    g.strokeStyle = INK3; g.lineWidth = .7;
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * W * 1.2, cy + Math.sin(a) * W * 1.2); g.stroke(); }
    // небо: редкая горизонтальная штриховка
    g.strokeStyle = sea.storm ? INK2 : INK3; g.lineWidth = 1;
    for (let y = 10; y < sy - 30; y += sea.storm ? 9 : 14) { const xa = rnd() * W * .5, len = W * (.15 + rnd() * .35); inkLine(g, [[xa, y], [xa + len, y]], rnd, .8); }
    // облака
    g.lineWidth = 1.4; g.strokeStyle = INK2;
    for (let k = 0; k < 3; k++) {
      const x = W * (.15 + k * .25 + rnd() * .1), y = sy * (.18 + rnd() * .3), n = 4 + (rnd() * 3 | 0), r = Math.min(W, H) * .04;
      g.fillStyle = 'rgba(244,234,208,.85)'; g.beginPath(); for (let i = 0; i < n; i++) g.arc(x + i * r * 1.1, y - Math.sin(i / (n - 1) * Math.PI) * r * .6, r * (.8 + rnd() * .4), Math.PI, 0); g.fill(); g.stroke();
      g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + n * r * 1.1, y); g.stroke();
    }
    // дальний берег
    g.fillStyle = 'rgba(214,194,148,.7)'; g.strokeStyle = INK; g.lineWidth = 1.4;
    const coast = new Path2D(); coast.moveTo(W * .5, sy); const hx = W * .5; for (let i = 0; i <= 12; i++) coast.lineTo(hx + i * W * .04, sy - Math.sin(i / 12 * Math.PI) * H * (.06 + rnd() * .03)); coast.lineTo(W * .98, sy); g.fill(coast); g.stroke(coast);
    g.save(); g.clip(coast); g.strokeStyle = INK3; g.lineWidth = 1; hatch(g, W * .5, sy - H * .1, W * .5, H * .1, 6, .9, rnd); g.restore();
    // роза ветров
    g.save(); g.translate(cx, cy);
    g.fillStyle = 'rgba(244,234,208,.9)'; g.beginPath(); g.arc(0, 0, R * 1.08, 0, 7); g.fill();
    g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, R * 1.08, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, R * .95, 0, 7); g.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 - Math.PI / 2, L = i % 2 ? R * .55 : R * .92, wdt = R * (i % 2 ? .1 : .14);
      for (let side = -1; side <= 1; side += 2) {
        g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.lineTo(Math.cos(a + side * Math.PI / 2) * wdt, Math.sin(a + side * Math.PI / 2) * wdt); g.closePath();
        g.fillStyle = side < 0 ? (i === 0 ? WAX : INK) : PAPER_HI; g.fill(); g.stroke();
      }
    }
    g.fillStyle = INK; g.font = '700 ' + Math.round(R * .5) + 'px "Amatic SC",serif'; g.textAlign = 'center'; g.fillText(lang === 'en' ? 'N' : 'С', 0, -R * 1.18);
    g.restore();
    // море: заливка и горизонт
    g.fillStyle = SEA + (sea.storm ? '.24)' : '.15)'); g.fillRect(0, sy, W, H - sy);
    g.strokeStyle = INK; g.lineWidth = 1.8; inkLine(g, [[0, sy], [W, sy]], rnd, 1);
    // рифы
    if (S.sea === 1) { g.fillStyle = PAPER_LO; for (let i = 0; i < 4; i++) { const x = W * (.35 + i * .17 + rnd() * .05), y = sy + (H - sy) * (.2 + rnd() * .3), r = H * .025; g.beginPath(); g.moveTo(x - r * 2, y); g.lineTo(x - r, y - r * 1.4); g.lineTo(x, y - r * .6); g.lineTo(x + r * .8, y - r * 1.6); g.lineTo(x + r * 2, y); g.closePath(); g.fill(); g.stroke(); } }
    scene.bg = c;
    // волны: полоса с периодом P, сдвигается по времени
    const P = 64, wc = mk((W + P) * DPR, (H - sy) * DPR), wg = wc.getContext('2d'); wg.scale(DPR, DPR); wg.strokeStyle = INK2; wg.lineCap = 'round';
    const rows = quality ? (sea.storm ? 9 : 7) : 4;
    for (let r = 0; r < rows; r++) {
      const y = (H - sy) * (r + .6) / (rows + .4), amp = 2 + r * .6 * (sea.storm ? 1.8 : 1), off = (r % 2) * P / 2; wg.lineWidth = .8 + r * .15;
      for (let x = -P + off; x < W + P; x += P / (r < 2 ? 1 : 2)) { wg.beginPath(); wg.moveTo(x, y); wg.quadraticCurveTo(x + 7, y - amp * 2, x + 14, y); wg.quadraticCurveTo(x + 20, y - amp, x + 26, y + 1); wg.stroke(); }
    }
    scene.waves = { c: wc, P };
  }
  function buildShips() {
    const s = Math.min(H * .42, W * .19);
    scene.player = drawShip(s, { seed: 5, sail: S.sail, flag: WAX });
    scene.enemy = drawShip(s * .82, { seed: 9, hull: '#bfa778', flag: INK, skull: true });
  }
  function buildRuler() {
    const c = mk(W * DPR, (H - scene.seaY) * DPR + 2), g = c.getContext('2d'), rnd = mulberry(41); g.scale(DPR, DPR);
    const y = scene.rulerY - scene.seaY, x0 = scene.x0, x1 = scene.x1;
    g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 2; g.lineCap = 'round';
    inkLine(g, [[x0, y], [x1, y]], rnd, .6);
    const span = axis.max - axis.min, fs = Math.max(12, Math.min(18, H * .042));
    g.font = '800 ' + fs + 'px Podkova,Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'top';
    if (axis.frac) {
      const den = axis.den, steps = Math.round(span * den);
      for (let i = 0; i <= steps; i++) { const v = axis.min + i / den, x = v2x(v), major = i % den === 0; g.lineWidth = major ? 2 : 1; g.beginPath(); g.moveTo(x, y - (major ? 9 : 5)); g.lineTo(x, y + (major ? 9 : 5)); g.stroke(); if (major) g.fillText(String(Math.round(v)), x, y + 11); }
    } else {
      const major = niceInt(span / 8), minor = major >= 5 ? major / 5 : major >= 2 ? major / 2 : major;
      for (let v = axis.min; v <= axis.max + 1e-9; v += minor) { const isMaj = Math.abs(v / major - Math.round(v / major)) < 1e-6, x = v2x(v); g.lineWidth = isMaj ? 2 : 1; g.beginPath(); g.moveTo(x, y - (isMaj ? 9 : 4)); g.lineTo(x, y + (isMaj ? 9 : 4)); g.stroke(); if (isMaj) g.fillText(String(Math.round(v)), x, y + 11); }
    }
    // дуга «0» у пушки
    g.font = '600 ' + Math.round(fs * 1.2) + 'px Caveat,cursive'; g.textAlign = 'left'; g.fillStyle = INK2;
    g.fillText(lang === 'en' ? 'cable lengths' : 'кабельтовы', x0, y + 11 + fs * 1.15);
    scene.ruler = c;
  }
  function niceInt(x) { const st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000]; for (const v of st) if (v >= x) return v; return 10000; }
  function niceStep(x) { const p = Math.pow(10, Math.floor(Math.log10(Math.max(x, 1e-9)))), m = x / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
  function buildFog() { const sw = scene.enemy ? scene.enemy.w : H * .4, w = Math.max(sw * 1.4, (scene.x1 - scene.x0) * fogFrac * 1.2 + H * .14), h = H * .56; scene.fog = { c: drawFog(w, h, 77 + task.no), w, h, sw }; }

  /* ---------------- частицы и надписи (пулы без выделений памяти в кадре) ---------------- */
  const PART = 220, P = new Array(PART);
  for (let i = 0; i < PART; i++) P[i] = { on: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, r: 1, kind: 0, rot: 0, vr: 0 };
  let pi = 0;
  function emit(x, y, vx, vy, life, r, kind) { const p = P[pi = (pi + 1) % PART]; p.on = true; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.life = p.max = life; p.r = r; p.kind = kind; p.rot = Math.random() * 6; p.vr = (Math.random() - .5) * 10; }
  // kind: 0 брызги, 1 щепки, 2 дым, 3 искры, 4 монета (летит к счётчику)
  const TXT = []; for (let i = 0; i < 8; i++) TXT.push({ on: false, x: 0, y: 0, s: '', life: 0, font: '', color: '', scale: 1 });
  function say(x, y, s, font, color, life) { const o = TXT.find(o => !o.on) || TXT[0]; o.on = true; o.x = x; o.y = y; o.s = s; o.font = font; o.color = color; o.life = o.max = life || 1.4; }

  /* ---------------- игровое состояние ---------------- */
  let task = { no: 0 }, fogFrac = .12, taskSeq = 0;
  const G = {
    running: false, paused: true, tries: 0, input: '', busy: false, kegs: 0, hits: 0, first: 0, total: 0, goldSea: 0, kHp: 8,
    marks: [], target: { x: 0, v: 0, sink: 0, alpha: 1, fogA: 1, fogV: [0, 0, 0, 0], fogJ: [0, 0, 0, 0], arrive: 0, kraken: false }, balls: [], shake: 0, stop: 0, recoil: 0, flash: 0, log: []
  };
  for (let i = 0; i < 3; i++) G.balls.push({ on: false, t: 0, dur: 1, x0: 0, y0: 0, x1: 0, y1: 0, h: 0, val: null, main: false, delay: 0, bosun: false });

  // шкала строится по самому дальнему из четырёх вариантов, поэтому место цели на ней ничего не подсказывает
  function setAxis() {
    let a = 0; for (const o of task.opts) a = Math.max(a, PM.val(o));
    if (task.topic === 'fractions' && task.opts.some(o => o.d !== 1)) {
      const top = Math.max(1, Math.ceil(a * (1.12 + Math.random() * .3)));
      let den = task.ans.d; if (top * den > 48) den = den % 2 ? 1 : 2;
      axis = { min: 0, max: top, frac: true, den: Math.max(1, den) };
    } else {
      const top = a * (1.1 + Math.random() * .3), step = niceInt(top / 8);
      axis = { min: 0, max: Math.max(step * Math.ceil(top / step), a + step / 2), frac: false, den: 1 };
    }
    fogFrac = .1 * (SEAS[S.sea].fog || 1);
  }

  function newTask() {
    const lvl = S.level, sea = SEAS[S.sea], done = sea.kraken ? 8 - G.kHp : G.total, n = sea.kraken ? 8 : sea.n;
    // внутри моря задания крупнеют: первое из нижней части диапазона, последнее из всего
    task = PM.make(S.topic, lvl, lang, done / Math.max(1, n - 1)); task.no = ++taskSeq;
    G.tries = 0; G.input = ''; G.busy = false; G.marks.length = 0; $('shots').textContent = '';
    setAxis(); buildRuler(); buildFog();
    const tg = G.target; tg.v = PM.val(task.ans); tg.x = v2x(tg.v); tg.sink = 0; tg.alpha = 1; tg.fogA = 1; tg.arrive = 1; tg.kraken = !!SEAS[S.sea].kraken;
    // четыре полосы тумана: над верным ответом и над типичными ошибками; центр каждой сдвинут случайно
    for (let i = 0; i < 4; i++) { tg.fogV[i] = task.opts[i] ? PM.val(task.opts[i]) : tg.v; tg.fogJ[i] = Math.random() - .5; }
    renderTask(); renderInput(); renderHud();
    $('note').textContent = task.ans.d !== 1 ? t('fracHelp') : ''; $('note').className = 'note';
    $('btnHint').disabled = false;
  }

  /* --- запись задания: дроби столбиком --- */
  function renderTask() {
    const el = $('task'); el.replaceChildren();
    el.classList.toggle('long', task.q.length > 22);
    task.q.split(/(\d+\/\d+|x)/).forEach(part => {
      if (!part) return;
      const m = part.match(/^(\d+)\/(\d+)$/);
      if (m) { const f = document.createElement('span'); f.className = 'fr'; const a = document.createElement('span'), b = document.createElement('span'); a.textContent = m[1]; b.textContent = m[2]; f.append(a, b); el.append(f); }
      else if (part === 'x') { const i = document.createElement('i'); i.textContent = 'x'; el.append(i); }
      else el.append(document.createTextNode(part));
    });
    el.append(document.createTextNode(task.q.includes('=') ? '' : /^(сколько|what)/.test(task.q) ? '?' : ' = ?'));
    $('kind').textContent = task.kind;
    $('entryNo').textContent = SEAS[S.sea].kraken ? t('krakenEntry')(G.kHp) : t('entry')(G.total + 1, SEAS[S.sea].n);
  }
  function renderHud() {
    $('seaName').textContent = TX[lang].seas[S.sea];
    const n = SEAS[S.sea].kraken ? 8 : SEAS[S.sea].n, done = SEAS[S.sea].kraken ? 8 - G.kHp : G.total;
    let s = ''; for (let i = 0; i < n; i++) s += i < done ? '<s>|</s>' : '|';
    $('tally').innerHTML = s; $('tally').setAttribute('aria-label', done + '/' + n);
    $('goldN').textContent = S.gold;
    const kegs = $('kegs').children; for (let i = 0; i < 3; i++) kegs[i].classList.toggle('on', i < G.kegs);
    $('kegs').classList.toggle('full', G.kegs >= 3);
  }
  function renderInput() {
    const o = $('out'); o.textContent = G.input || '?'; o.classList.toggle('empty', !G.input);
    const easy = S.level === 0, pad = $('pad');
    if (easy && (!pad.dataset.easy || pad.dataset.task !== String(task.no))) {
      pad.className = 'kegpick'; pad.dataset.easy = '1'; pad.dataset.task = task.no; pad.replaceChildren();
      task.opts.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = PM.fstr(c); b.onclick = () => { if (G.busy || G.paused) return; G.input = PM.fstr(c); renderInput(); b.disabled = true; fire(); }; pad.append(b); });
    } else if (!easy && pad.dataset.easy !== '0') {
      pad.className = 'pad'; pad.dataset.easy = '0'; pad.replaceChildren();
      ['7', '8', '9', 'del', '4', '5', '6', '/', '1', '2', '3', 'fire', '0'].forEach(k => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'k' + (k === 'fire' ? ' fire' : k === '0' ? ' zero' : ''); b.dataset.k = k;
        b.textContent = k === 'del' ? '⌫' : k === 'fire' ? (lang === 'en' ? 'Fire' : 'Огонь') : k;
        if (k === 'del') b.setAttribute('aria-label', lang === 'en' ? 'Delete' : 'Стереть');
        b.onclick = () => press(k); pad.append(b);
      });
    }
  }
  function press(k) {
    if (G.busy || G.paused || !G.running) return;
    if (k === 'del') G.input = G.input.slice(0, -1);
    else if (k === 'fire') { fire(); return; }
    else if (k === '/') { if (G.input && !G.input.includes('/')) G.input += '/'; }
    else if (G.input.length < 7) G.input = (G.input === '0' ? '' : G.input) + k;
    renderInput();
  }

  /* --- выстрел --- */
  function fire(forced) {
    let val = forced || PM.parse(G.input);
    if (!val) { const o = $('out'); o.classList.remove('err'); void o.offsetWidth; o.classList.add('err'); note(t('typeFirst'), 'bad'); return; }
    G.busy = true;
    const broadside = !forced && G.kegs >= 3;
    const mx = scene.player.mx + shipX() - 4, my = shipY() + scene.player.my - scene.player.h;
    const vx = PM.val(val), xLand = Math.min(v2x(vx), scene.x1 + W * .03), dist = Math.max(60, xLand - mx);
    const n = broadside ? 3 : 1;
    for (let i = 0; i < n; i++) {
      const b = G.balls[i]; b.on = true; b.t = 0; b.delay = i * .12; b.dur = .55 + dist / W * .9; b.x0 = mx; b.y0 = my;
      b.x1 = xLand + (i ? (i === 1 ? -1 : 1) * H * .03 : 0); b.y1 = scene.seaY + H * .03; b.h = dist * .35 + H * .1; b.val = val; b.main = i === 0; b.bosun = !!forced; b.broad = broadside;
    }
    G.recoil = 1; G.flash = .12; sfx.boom(); G.shake = Math.max(G.shake, 4);
    for (let i = 0; i < 14; i++) emit(mx + 6, my, 1 + Math.random() * 3, -Math.random() * 1.5, .9 + Math.random() * .6, 6 + Math.random() * 8, 2);
    for (let i = 0; i < 10; i++) emit(mx + 4, my, 3 + Math.random() * 5, (Math.random() - .5) * 4, .25, 2, 3);
    if (broadside) say(mx + 60, my - 40, t('broadside'), '700 ' + Math.round(H * .1) + 'px "Amatic SC",serif', WAX, 1.3);
    if (!forced) G.log.push({ q: task.q, a: PM.fstr(task.ans), in: G.input, ok: PM.eq(val, task.ans) });
  }
  function land(b) {
    const hit = PM.eq(b.val, task.ans), tg = G.target;
    if (!b.main) { if (hit) explode(b.x1, scene.seaY - H * .06, .6); else splash(b.x1); return; }
    if (hit) {
      G.stop = .1; G.shake = 14; G.flash = .18; tg.fogA = 0; explode(tg.x, scene.seaY - H * .08, 1);
      const words = t('hit'); say(tg.x, scene.seaY - H * .42, b.bosun ? '' : t('bang'), '700 ' + Math.round(H * .16) + 'px "Amatic SC",serif', WAX, 1.1);
      G.marks.push({ x: tg.x, label: PM.fstr(task.ans), hit: true });
      if (b.bosun) { note(t('bosun') + task.why, 'bad'); finishTask(false); return; }
      const first = G.tries === 0; let gain = first ? 10 : 5; if (b.broad) gain *= 2;
      G.kegs = first ? (b.broad ? 0 : Math.min(3, G.kegs + 1)) : 0;
      addGold(gain, tg.x, scene.seaY - H * .1);
      note(words[Math.floor(Math.random() * words.length)] + ' ' + task.q + (task.q.includes('=') ? ', x = ' : ' = ') + PM.fstr(task.ans), 'good');
      if (first) G.first++;
      finishTask(true);
    } else {
      splash(b.x1);
      const d = PM.val(b.val) - PM.val(task.ans), ad = Math.abs(d);
      const diffStr = task.ans.d !== 1 || b.val.d !== 1 ? PM.fstr(PM.Q(Math.abs(b.val.n * task.ans.d - task.ans.n * b.val.d), b.val.d * task.ans.d)) : String(ad);
      const near = task.ans.d !== 1 || b.val.d !== 1 ? ad <= axis.max * .035 : ad <= Math.max(1, PM.val(task.ans) * .06);
      const off = PM.val(b.val) > axis.max;
      say(Math.min(b.x1, scene.x1), scene.seaY - H * .2, off ? t('offMap') : near ? t('near') : d < 0 ? t('under')(diffStr) : t('over')(diffStr), '600 ' + Math.round(H * .085) + 'px Caveat,cursive', near ? WAX : INK, 1.6);
      G.kegs = 0; G.tries++; renderHud();
      G.marks.push({ x: Math.min(b.x1, scene.x1 + W * .02), label: PM.fstr(b.val), hit: false });
      $('shots').textContent += (G.tries > 1 ? ',  ' : '') + PM.fstr(b.val) + ': ' + (off ? t('offMap') : d < 0 ? t('under')(diffStr) : t('over')(diffStr));
      if (G.tries === 1) { note(t('miss1') + task.hint, 'bad'); G.input = ''; renderInput(); G.busy = false; if (S.level === 0) { /* бочонок с промахом уже погашен */ } }
      else {
        note(t('miss2') + task.why, 'bad');
        if (SEAS[S.sea].kraken) { krakenSlap(); setTimeout(() => { if (G.running) fire(task.ans); }, 1900); }
        else setTimeout(() => { if (G.running) fire(task.ans); }, 1700);
      }
    }
  }
  function finishTask(scored) {
    const sea = SEAS[S.sea];
    if (sea.kraken) { if (scored) G.kHp--; }
    G.total++;
    renderHud();
    setTimeout(() => {
      if (!G.running) return;
      if (sea.kraken ? G.kHp <= 0 : G.total >= sea.n) seaDone();
      else { G.target.sink = 0; newTask(); }
    }, 1500);
    G.target.sink = .001;
  }
  function krakenSlap() { G.shake = 18; sfx.slap(); for (let i = 0; i < 20; i++) emit(shipX() + scene.player.w * .6, scene.seaY, (Math.random() - .5) * 8, -2 - Math.random() * 6, .9, 2 + Math.random() * 3, 0); }
  function explode(x, y, k) {
    sfx.crack();
    for (let i = 0; i < 26 * k; i++) emit(x, y, (Math.random() - .5) * 11, -Math.random() * 9 - 2, 1 + Math.random() * .5, 2 + Math.random() * 6, 1);
    for (let i = 0; i < 16 * k; i++) emit(x, y, (Math.random() - .5) * 4, -Math.random() * 3, 1.2 + Math.random(), 8 + Math.random() * 12, 2);
    for (let i = 0; i < 14 * k; i++) emit(x, y, (Math.random() - .5) * 9, (Math.random() - .5) * 9, .35, 2.4, 3);
  }
  function splash(x) { sfx.splash(); const y = scene.seaY; for (let i = 0; i < 22; i++) emit(x + (Math.random() - .5) * 10, y, (Math.random() - .5) * 3, -3 - Math.random() * 7, 1 + Math.random() * .4, 1.5 + Math.random() * 2.5, 0); }
  function addGold(n, x, y) {
    S.gold += n; G.goldSea += n; store.set('gold', S.gold);
    for (let i = 0; i < Math.min(12, n); i++) emit(x, y, (Math.random() - .5) * 6, -4 - Math.random() * 4, 1.1 + i * .04, 5, 4);
    say(x + H * .1, y - H * .2, '+' + n, '800 ' + Math.round(H * .07) + 'px Podkova,serif', WAX, 1.2);
    let shown = S.gold - n; const el = $('goldN'), box = $('gold');
    const tick = () => { shown++; el.textContent = shown; box.classList.remove('tick'); void box.offsetWidth; box.classList.add('tick'); sfx.coin(shown % 5); if (shown < S.gold) setTimeout(tick, 45); };
    setTimeout(tick, 500);
  }
  function note(s, cls) { const n = $('note'); n.textContent = s; n.className = 'note ' + (cls || ''); }

  /* --- ход моря --- */
  function startSea(i) {
    S.sea = i; G.running = true; G.paused = false; G.total = 0; G.first = 0; G.kegs = 0; G.goldSea = 0; G.kHp = 8; G.log = []; G.busy = false;
    for (const b of G.balls) b.on = false; for (const p of P) p.on = false;
    hideSheets(); $('app').removeAttribute('aria-hidden');
    resize(); newTask(); renderHud(); $('btnSound').textContent = S.sound ? t('soundOn') : t('soundOff');
  }
  function seaDone() {
    G.running = false; G.paused = true;
    const sea = SEAS[S.sea], total = G.total, first = G.first, ratio = first / Math.max(1, total);
    const stars = ratio >= .9 ? 3 : ratio >= .7 ? 2 : 1;
    const p = prog(); p.stars[S.sea] = Math.max(p.stars[S.sea], stars); p.best[S.sea] = Math.max(p.best[S.sea], G.goldSea); store.set('progress', S.progress);
    try { window.parent && window.parent.postMessage({ type: 'rts-game-result', game: GAME, topic: S.topic, level: LV[S.level], correct: first, total, stars }, '*'); } catch (e) { }
    try { if (sea.kraken && window.__rtsComplete) window.__rtsComplete({ score: stars }); } catch (e) { }
    sfx.win();
    $('resTitle').textContent = sea.kraken ? t('krakenDone') : t('seaDone');
    const st = $('resStars'); st.replaceChildren();
    for (let i = 0; i < 3; i++) {
      const c = mk(112, 112); c.className = 'star'; drawStar(c.getContext('2d'), 56, 58, 50, i < stars); st.append(c);
      setTimeout(() => { c.classList.add(i < stars ? 'on' : 'off'); if (i < stars) sfx.star(i); }, 350 + i * 260);
    }
    $('resStats').innerHTML = t('firstTry') + ': <b>' + first + ' / ' + total + '</b><br>' + t('goldGot') + ': <b>' + G.goldSea + '</b>. ' + t('best') + ': <b>' + p.best[S.sea] + '</b>';
    const btns = $('resBtns'); btns.replaceChildren();
    const add = (label, cls, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = label; b.onclick = fn; btns.append(b); return b; };
    let focus;
    if (S.sea < 4) focus = add(t('next'), 'main', () => startSea(S.sea + 1));
    add(t('again'), focus ? '' : 'main', () => startSea(S.sea));
    add(t('map'), '', openMenu);
    $('result').hidden = false; (focus || btns.firstChild).focus();
  }
  function drawStar(g, cx, cy, r, on) {
    g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.closePath();
    g.fillStyle = on ? WAX : 'transparent'; g.fill(); g.lineWidth = 3; g.strokeStyle = on ? '#6e1710' : INK; g.stroke();
  }

  /* ---------------- кадр ---------------- */
  let dirty = true, last = performance.now(), T = 0, fpsAcc = 0, fpsN = 0, slowSec = 0;
  function shipX() { return W * .02 - G.recoil * W * .012; }
  function shipY() { const st = SEAS[S.sea].storm ? 2.2 : 1; return scene.seaY + H * .06 + Math.sin(T * 1.6) * 3 * st; }
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = Math.min(.05, (now - last) / 1000); last = now;
    // контроль скорости: если меньше 40 к/с три секунды подряд, упрощаем картинку
    fpsAcc += dt; fpsN++;
    if (fpsAcc >= 1) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (G.running && !G.paused && fps < 40) { if (++slowSec >= 3 && quality) { quality = 0; resize(); } } else slowSec = 0; }
    if (!G.running) return;
    if (G.paused) { if (dirty) { dirty = false; draw(); } return; }
    if (G.stop > 0) { G.stop -= dt; dt = 0; }
    T += dt;
    update(dt); draw();
  }
  function update(dt) {
    G.recoil = Math.max(0, G.recoil - dt * 4); G.flash = Math.max(0, G.flash - dt); G.shake = Math.max(0, G.shake - dt * 40);
    const tg = G.target;
    tg.arrive = Math.max(0, tg.arrive - dt * 1.6);
    if (tg.sink > 0) { tg.sink = Math.min(1, tg.sink + dt * .8); tg.fogA = Math.max(0, tg.fogA - dt * 3); }
    for (const b of G.balls) {
      if (!b.on) continue;
      if (b.delay > 0) { b.delay -= dt; continue; }
      b.t += dt / b.dur;
      if (quality && b.t < 1 && Math.random() < .6) { const k = b.t, x = b.x0 + (b.x1 - b.x0) * k, y = b.y0 + (b.y1 - b.y0) * k - Math.sin(Math.PI * k) * b.h; emit(x, y, 0, 0, .5, 1.6, 2); }
      if (b.t >= 1) { b.on = false; land(b); }
    }
    for (let i = 0; i < PART; i++) {
      const p = P[i]; if (!p.on) continue;
      p.life -= dt; if (p.life <= 0) { p.on = false; continue; }
      if (p.kind === 4) { // монеты летят к счётчику
        const r = $('gold').getBoundingClientRect(), s = $('stage').getBoundingClientRect(), tx = r.left - s.left + 10, ty = r.top - s.top;
        const k = 1 - p.life / p.max; if (k > .35) { p.x += (tx - p.x) * dt * 7; p.y += (ty - p.y) * dt * 7; } else { p.x += p.vx; p.y += p.vy; p.vy += .3; }
        continue;
      }
      p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.rot += p.vr * dt;
      if (p.kind === 2) { p.vx *= .96; p.vy *= .96; p.vy -= .02; p.r += dt * 10; }
      else { p.vy += dt * 60 * (p.kind === 0 ? .32 : .28); }
    }
    for (const o of TXT) if (o.on) { o.life -= dt; o.y -= dt * 22; if (o.life <= 0) o.on = false; }
  }
  function draw() {
    const g = ctx;
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.clearRect(0, 0, W, H);
    if (G.shake > 0) g.translate((Math.random() - .5) * G.shake, (Math.random() - .5) * G.shake);
    if (scene.bg) g.drawImage(scene.bg, 0, 0, W, H);
    const sy = scene.seaY, tg = G.target, sea = SEAS[S.sea];
    // волны
    const wv = scene.waves; if (wv) { const off = (T * (sea.storm ? 26 : 12)) % wv.P; g.drawImage(wv.c, -off, sy, W + wv.P, H - sy); }
    // линейка дальности
    if (scene.ruler) g.drawImage(scene.ruler, 0, sy, W, scene.ruler.height / DPR);
    // отметки выстрелов на линейке: куда упало ядро и какое число было введено
    const ry = scene.rulerY;
    for (let i = 0; i < G.marks.length; i++) {
      const m = G.marks[i]; g.strokeStyle = m.hit ? WAX : INK; g.lineWidth = 1.4; g.setLineDash([3, 4]);
      g.beginPath(); g.moveTo(m.x, sy + 4); g.lineTo(m.x, ry - 10); g.stroke(); g.setLineDash([]);
      g.lineWidth = 2.4; g.beginPath();
      if (m.hit) { g.moveTo(m.x, ry - 4); g.lineTo(m.x - 7, ry - 16); g.lineTo(m.x + 7, ry - 16); g.closePath(); g.fillStyle = WAX; g.fill(); }
      else { g.moveTo(m.x - 5, ry - 17); g.lineTo(m.x + 5, ry - 7); g.moveTo(m.x + 5, ry - 17); g.lineTo(m.x - 5, ry - 7); g.stroke(); }
      let lift = 0; for (let j = 0; j < i; j++) if (Math.abs(G.marks[j].x - m.x) < H * .09) lift += H * .055;
      g.font = '600 ' + Math.round(H * .06) + 'px Caveat,cursive'; g.textAlign = 'center'; g.fillStyle = m.hit ? WAX : INK; g.fillText(m.label, m.x, ry - 22 - lift);
    }
    // цель
    if (G.running || tg.sink) {
      const arriveOff = tg.arrive * tg.arrive * W * .5;
      const bob = Math.sin(T * 1.3 + 1) * 3 * (sea.storm ? 2 : 1);
      if (tg.kraken) drawKraken(g, tg.x + arriveOff, sy, bob);
      else {
        const e = scene.enemy, sk = tg.sink;
        g.save(); g.translate(tg.x + arriveOff, sy + H * .05 + bob + sk * sk * H * .25); g.rotate(-sk * .45 + Math.sin(T) * .02); g.globalAlpha = Math.max(0, 1 - sk * 1.1);
        g.scale(-1, 1); g.drawImage(e.c, -e.w / 2, -e.h + H * .04); g.restore();
      }
      // туман поверх цели
      if (tg.fogA > 0 && scene.fog) {
        const f = scene.fog, slack = Math.max(0, f.w - f.sw * 1.2); g.globalAlpha = tg.fogA * .97;
        for (let i = 0; i < 4; i++) g.drawImage(f.c, v2x(tg.fogV[i]) + tg.fogJ[i] * slack + arriveOff - f.w / 2 + Math.sin(T * .4 + i * 1.7) * 6, sy - f.h * .8, f.w, f.h);
        g.globalAlpha = 1;
      }
    }
    // свой корабль
    const pl = scene.player; if (pl) { g.save(); g.translate(shipX(), shipY()); g.rotate(Math.sin(T * 1.6 + .5) * .015 - G.recoil * .03); g.drawImage(pl.c, 0, -pl.h); g.restore(); }
    // пена у корпусов
    g.strokeStyle = INK2; g.lineWidth = 1.2;
    // ядра: сплющивание по скорости
    for (const b of G.balls) {
      if (!b.on || b.delay > 0) continue;
      const k = Math.min(1, b.t), x = b.x0 + (b.x1 - b.x0) * k, y = b.y0 + (b.y1 - b.y0) * k - Math.sin(Math.PI * k) * b.h;
      const vx = (b.x1 - b.x0), vy = (b.y1 - b.y0) - Math.cos(Math.PI * k) * Math.PI * b.h, a = Math.atan2(vy, vx), r = Math.max(4, H * .018);
      g.save(); g.translate(x, y); g.rotate(a); g.scale(1.35, .8); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = INK; g.fill(); g.restore();
    }
    // частицы
    for (let i = 0; i < PART; i++) {
      const p = P[i]; if (!p.on) continue; const k = p.life / p.max;
      if (p.kind === 0) { g.fillStyle = SEA + (.7 * k + .2) + ')'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      else if (p.kind === 1) { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = INK; g.fillRect(-p.r, -1, p.r * 2, 2.2); g.restore(); }
      else if (p.kind === 2) { g.globalAlpha = k * .55; g.strokeStyle = INK2; g.lineWidth = 1; g.fillStyle = 'rgba(234,220,184,.8)'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); g.stroke(); g.globalAlpha = 1; }
      else if (p.kind === 3) { g.strokeStyle = k > .5 ? WAX : INK; g.lineWidth = 2; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 2, p.y - p.vy * 2); g.stroke(); }
      else if (p.kind === 4) { g.fillStyle = '#c99a2e'; g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.ellipse(p.x, p.y, p.r, p.r * Math.abs(Math.cos(p.life * 9)) + 1, 0, 0, 7); g.fill(); g.stroke(); }
    }
    // надписи
    for (const o of TXT) if (o.on && o.s) {
      const k = 1 - o.life / o.max, sc = k < .15 ? 1.6 - k / .15 * .6 : 1;
      g.save(); g.translate(o.x, o.y); g.scale(sc, sc); g.rotate(-.05); g.globalAlpha = Math.min(1, o.life * 2);
      g.font = o.font; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = 'rgba(244,234,208,.9)'; g.strokeText(o.s, 0, 0); g.fillStyle = o.color; g.fillText(o.s, 0, 0); g.restore();
    }
    if (G.flash > 0) { g.fillStyle = 'rgba(255,248,226,' + G.flash * 2 + ')'; g.fillRect(-20, -20, W + 40, H + 40); }
  }
  function drawKraken(g, x, sy, bob) {
    const s = H * .3, hp = G.kHp / 8, sk = G.target.sink;
    g.save(); g.translate(x, sy + bob + sk * s * .3); g.lineCap = 'round';
    // щупальца
    const n = Math.max(2, Math.round(2 + 4 * hp));
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1, base = side * s * (.25 + (i >> 1) * .22), ph = T * 1.7 + i;
      const tipX = base + side * s * (.35 + .1 * Math.sin(ph)), tipY = -s * (.75 + .25 * Math.sin(ph * .8)) * (1 - sk);
      g.beginPath(); g.moveTo(base - side * s * .08, 4); g.bezierCurveTo(base + side * s * .1, -s * .3, tipX - side * s * .3, tipY + s * .2, tipX, tipY);
      g.bezierCurveTo(tipX - side * s * .18, tipY + s * .28, base + side * s * .2, -s * .2, base + side * s * .08, 4); g.closePath();
      g.fillStyle = '#8a5a3c'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.6; g.stroke();
      g.fillStyle = PAPER_HI; for (let k = 1; k < 5; k++) { const f = k / 5; g.beginPath(); g.arc(base + (tipX - base) * f * .9, tipY * f * .9 + 2, s * .018 * (1.2 - f), 0, 7); g.fill(); g.stroke(); }
    }
    // голова
    g.beginPath(); g.ellipse(0, -s * .18, s * .3, s * .3, 0, Math.PI, 0); g.lineTo(s * .3, 4); g.lineTo(-s * .3, 4); g.closePath(); g.fillStyle = '#9b6a48'; g.fill();
    g.save(); g.clip(); g.strokeStyle = INK2; g.lineWidth = 1; for (let k = -s * .3; k < s * .3; k += 5) { g.beginPath(); g.moveTo(k, 4); g.lineTo(k + s * .1, -s * .5); g.stroke(); } g.restore();
    g.strokeStyle = INK; g.lineWidth = 2; g.stroke();
    [-1, 1].forEach(sd => { g.beginPath(); g.ellipse(sd * s * .12, -s * .2, s * .06, s * .045, 0, 0, 7); g.fillStyle = PAPER_HI; g.fill(); g.stroke(); g.beginPath(); g.arc(sd * s * .12 + Math.sin(T) * 2, -s * .2, s * .022, 0, 7); g.fillStyle = INK; g.fill(); });
    g.restore();
  }

  /* ---------------- меню-карта ---------------- */
  const mapCv = $('map'), mg = mapCv.getContext('2d');
  const ISL = [[.13, .72], [.33, .36], [.53, .7], [.72, .32], [.88, .66]];
  let mapSel = 0;
  function drawMap() {
    const r = mapCv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.max(200, r.width), h = Math.max(160, r.height);
    mapCv.width = w * d; mapCv.height = h * d; const g = mg; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    const rnd = mulberry(5), R = Math.min(w, h) * .085;
    // вода: горизонтальная штриховка с разрывами
    g.strokeStyle = 'rgba(47,93,98,.28)'; g.lineWidth = 1;
    for (let y = 8; y < h; y += 9) { let x = rnd() * 30; while (x < w) { const L = 20 + rnd() * 70; g.beginPath(); g.moveTo(x, y); g.lineTo(Math.min(w, x + L), y); g.stroke(); x += L + 8 + rnd() * 30; } }
    // маршрут
    g.strokeStyle = WAX; g.lineWidth = 2.5; g.setLineDash([9, 7]);
    g.beginPath(); ISL.forEach(([x, y], i) => { const X = x * w, Y = y * h; if (!i) g.moveTo(X, Y); else { const [px, py] = ISL[i - 1]; g.quadraticCurveTo((px + x) / 2 * w, Math.min(py, y) * h - h * .12, X, Y); } }); g.stroke(); g.setLineDash([]);
    const p = prog();
    ISL.forEach(([x, y], i) => {
      const X = x * w, Y = y * h, open = unlocked(i), isl = mulberry(31 + i * 7);
      g.globalAlpha = open ? 1 : .45;
      // берег: неровный многоугольник и кольца прибоя
      const pts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, rr = R * (.75 + isl() * .45); pts.push([X + Math.cos(a) * rr * 1.25, Y + Math.sin(a) * rr * .8]); }
      for (let ring = 2; ring >= 1; ring--) { g.strokeStyle = 'rgba(47,93,98,' + (.5 / ring) + ')'; g.lineWidth = 1; g.beginPath(); pts.forEach(([px, py], k) => { const ex = X + (px - X) * (1 + ring * .22), ey = Y + (py - Y) * (1 + ring * .3); k ? g.lineTo(ex, ey) : g.moveTo(ex, ey); }); g.closePath(); g.stroke(); }
      const ip = new Path2D(); pts.forEach(([px, py], k) => k ? ip.lineTo(px, py) : ip.moveTo(px, py)); ip.closePath(); g.fillStyle = i === 4 ? '#cdb685' : PAPER_LO; g.fill(ip);
      g.save(); g.clip(ip); g.strokeStyle = INK3; g.lineWidth = 1; hatch(g, X - R * 1.5, Y - R, R * 3, R * 2, 5, .7, isl); g.restore();
      g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke(ip);
      // горка
      g.beginPath(); g.moveTo(X - R * .5, Y + R * .1); g.lineTo(X - R * .1, Y - R * .45); g.lineTo(X + R * .3, Y + R * .1); g.stroke();
      if (i === 4) { g.strokeStyle = WAX; g.lineWidth = 4; g.beginPath(); g.moveTo(X + R * .3, Y - R * .35); g.lineTo(X + R * .8, Y + R * .15); g.moveTo(X + R * .8, Y - R * .35); g.lineTo(X + R * .3, Y + R * .15); g.stroke(); }
      // название и звёзды
      g.fillStyle = INK; g.textAlign = 'center'; g.font = '700 ' + Math.round(Math.max(18, R * .52)) + 'px "Amatic SC",serif';
      g.fillText(TX[lang].seas[i], X, Y + R * 1.25);
      for (let k = 0; k < 3; k++) drawStar(g, X - R * .5 + k * R * .5, Y + R * 1.62, R * .17, k < p.stars[i]);
      g.globalAlpha = 1;
      if (i === mapSel) { g.strokeStyle = WAX; g.lineWidth = 2.5; g.beginPath(); g.ellipse(X, Y, R * 1.75, R * 1.15, -.08, 0, Math.PI * 2); g.stroke(); }
    });
    // наш кораблик у выбранного острова
    const ship = drawShip(R * 1.3, { seed: 5, sail: S.sail, flag: WAX }), [sx, sy] = ISL[mapSel];
    g.drawImage(ship.c, Math.max(4, sx * w - R * 1.6 - ship.w * .5), sy * h - R * .5 - ship.h, ship.w, ship.h);
    // картуш с названием
    g.font = '700 ' + Math.round(R * .7) + 'px "Amatic SC",serif'; g.textAlign = 'left'; g.fillStyle = INK;
    g.fillText(t('mapLabel'), 14, R * .9);
    mapCv.setAttribute('aria-label', t('mapLabel'));
  }
  mapCv.addEventListener('click', e => {
    const r = mapCv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    let best = -1, bd = 1e9; ISL.forEach(([ix, iy], i) => { const dd = Math.hypot((ix - x) * r.width, (iy - y) * r.height); if (dd < bd) { bd = dd; best = i; } });
    if (best >= 0 && bd < Math.min(r.width, r.height) * .2) { if (unlocked(best)) { mapSel = best; drawMap(); renderGoNote(); } else { $('goNote').textContent = t('locked'); } }
  });

  function renderMenu() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-t]').forEach(e => { const v = t(e.dataset.t); if (typeof v === 'string') e.textContent = v; });
    document.querySelectorAll('[data-t-title]').forEach(e => e.title = t(e.dataset.tTitle));
    $('menuTitle').innerHTML = t('titleHtml');
    const ex = { 'times-table': '7 · 8', add: '47 + 38', sub: '83 − 47', mul: '23 · 4', div: '96 : 6', mixed: '5 + 3 · 4', fractions: '1/2 + 1/4', percent: '25% от 80', equations: '3x + 5 = 20' };
    const exEn = { mul: '23 × 4', 'times-table': '7 × 8', div: '96 ÷ 6', mixed: '5 + 3 × 4', percent: '25% of 80' };
    const tp = $('topics'); tp.replaceChildren();
    PM.TOPICS.forEach(id => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'topic'; b.setAttribute('aria-pressed', id === S.topic);
      const n = document.createElement('span'); n.textContent = TX[lang].topics[id]; const s = document.createElement('small'); s.textContent = lang === 'en' && exEn[id] || ex[id];
      b.append(n, s); b.onclick = () => { S.topic = id; store.set('topic', id); mapSel = nextSea(); renderMenu(); }; tp.append(b);
    });
    const rk = $('ranks'); rk.replaceChildren();
    TX[lang].ranks.forEach(([a, b2], i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'rank'; b.setAttribute('aria-pressed', i === S.level); b.innerHTML = '<span></span><small></small>'; b.firstChild.textContent = a; b.lastChild.textContent = b2; b.onclick = () => { S.level = i; store.set('level', i); mapSel = nextSea(); renderMenu(); }; rk.append(b); });
    const sl = $('sails'); sl.replaceChildren();
    const sw = { plain: PAPER_HI, stripes: 'repeating-linear-gradient(90deg,#f4ead0 0 4px,#a8261b 4px 7px)', patches: 'linear-gradient(135deg,#f4ead0 55%,#d6c294 55%)', scarlet: '#b8432f', black: '#3a2e24' };
    SAILS.forEach((s, i) => {
      const own = S.sails.includes(s.id), b = document.createElement('button'); b.type = 'button'; b.className = 'sail'; b.setAttribute('aria-pressed', S.sail === s.id);
      const ic = document.createElement('i'); ic.style.background = sw[s.id]; const lb = document.createElement('span'); lb.textContent = own ? TX[lang].sailNames[i] : TX[lang].sailNames[i] + ', ' + t('sailCost')(s.cost);
      b.append(ic, lb); b.disabled = !own && S.gold < s.cost;
      b.onclick = () => { if (!own) { if (S.gold < s.cost) return; S.gold -= s.cost; S.sails.push(s.id); store.set('sails', S.sails); store.set('gold', S.gold); } S.sail = s.id; store.set('sail', s.id); renderMenu(); };
      sl.append(b);
    });
    document.querySelectorAll('.langs button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.lang === lang); b.onclick = () => { lang = b.dataset.lang; store.set('lang', lang); renderMenu(); }; });
    renderGoNote(); drawMap();
    $('btnSound').textContent = S.sound ? t('soundOn') : t('soundOff');
  }
  function renderGoNote() { const st = prog().stars.reduce((a, b) => a + b, 0); $('goNote').textContent = t('goNote')(TX[lang].seas[mapSel], st); }
  function hideSheets() { ['menu', 'pause', 'result', 'loading'].forEach(id => $(id).hidden = true); }
  function openMenu() { G.running = false; G.paused = true; hideSheets(); $('menu').hidden = false; $('app').setAttribute('aria-hidden', 'true'); mapSel = nextSea(); renderMenu(); $('btnGo').focus(); }
  function pause(on) {
    if (!G.running) return; G.paused = on; $('pause').hidden = !on;
    if (on) { const j = $('journal'); j.replaceChildren(); G.log.forEach(e => { const d = document.createElement('div'); const a = document.createElement('span'), b = document.createElement('span'); a.textContent = e.q + (e.q.includes('=') ? ', x = ' : ' = ') + e.a; b.textContent = e.in; if (!e.ok) b.className = 'x'; d.append(a, b); j.append(d); }); $('btnResume').focus(); }
  }

  /* ---------------- ввод ---------------- */
  $('btnGo').onclick = () => { audio(); startSea(unlocked(mapSel) ? mapSel : 0); };
  $('btnPause').onclick = () => pause(true);
  $('btnResume').onclick = () => pause(false);
  $('btnMap').onclick = openMenu;
  $('btnHint').onclick = () => { if (!G.running) return; note(task.hint, ''); $('btnHint').disabled = true; };
  $('btnSound').onclick = () => { S.sound = !S.sound; store.set('sound', S.sound); $('btnSound').textContent = S.sound ? t('soundOn') : t('soundOff'); if (S.sound) tone(660, .1, 'triangle', .15); };
  addEventListener('keydown', e => {
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P' || e.key === 'з' || e.key === 'З') { if (G.running) { pause(!G.paused); e.preventDefault(); } return; }
    if (!G.running || G.paused) return;
    if (/^[0-9]$/.test(e.key)) { press(e.key); flashKey(e.key); }
    else if (e.key === '/' || e.key === '.') { press('/'); flashKey('/'); }
    else if (e.key === 'Backspace') { press('del'); flashKey('del'); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { if (document.activeElement && document.activeElement.tagName === 'BUTTON' && e.key === ' ') return; press('fire'); e.preventDefault(); }
    else if (e.key === 'h' || e.key === 'р') $('btnHint').click();
  });
  function flashKey(k) { const b = document.querySelector('.k[data-k="' + CSS.escape(k) + '"]'); if (b) { b.classList.add('press'); setTimeout(() => b.classList.remove('press'), 110); } }
  addEventListener('blur', () => { if (G.running && !G.paused) pause(true); });
  let rT = 0; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (G.running) { resize(); G.target.x = v2x(G.target.v); } if (!$('menu').hidden) drawMap(); }, 120); });

  /* ---------------- загрузка ---------------- */
  const need = [
    new Promise(res => { const i = new Image(); i.onload = i.onerror = res; i.src = 'img/paper.webp'; }),
    ...['700 20px "Amatic SC"', '800 20px Podkova', '500 20px Podkova', '600 20px Caveat'].map(f => document.fonts && document.fonts.load ? document.fonts.load(f, 'Аa1').catch(() => 0) : Promise.resolve())
  ];
  let done = 0; need.forEach(p => p.then(() => { done++; $('loadBar').style.width = (done / need.length * 100) + '%'; }));
  $('loading').querySelector('[data-t="loading"]').textContent = t('loading');
  Promise.race([Promise.all(need), new Promise(r => setTimeout(r, 4000))]).then(() => {
    requestAnimationFrame(frame);
    if (skipMenu) { renderMenu(); startSea(nextSea()); } else openMenu();
  });
  // для автотестов
  window.__pm = { G, S, get task() { return task; }, startSea, seaDone };
})();
