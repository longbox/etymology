/* Etymon — daily etymology trainer */
(function () {
  'use strict';

  var DAY = 86400000;
  var KEY = 'etym.v2';
  var MORPHS = [].concat(window.PREFIXES, window.SUFFIXES, window.ROOTS);
  var BYID = {}; MORPHS.forEach(function (m) { BYID[m.id] = m; });
  var WORDS = window.WORDS;
  var WBY = {}; WORDS.forEach(function (w) { WBY[w.w] = w; });

  /* ---------------- state ---------------- */
  function fresh() {
    return { v: 3, items: {}, days: {}, settings: { newPerDay: 5, len: 24 }, session: null, total: 0 };
  }
  var S = load();
  function load() {
    try {
      var raw = localStorage.getItem(KEY); if (!raw) return fresh();
      var o = JSON.parse(raw); if (!o || typeof o !== 'object') return fresh();
      o.items = o.items || {}; o.days = o.days || {};
      var st = o.settings || {};
      o.settings = { newPerDay: st.newPerDay || 5, len: st.len || 24 };
      if (!o.v || o.v < 3) { o.v = 3; o.settings.newPerDay = Math.max(o.settings.newPerDay, 5); }
      return o;
    } catch (e) { return fresh(); }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function it(id) {
    var x = S.items[id];
    if (!x) x = S.items[id] = { intro: 0, n: 0, ok: 0, bad: 0, st: 0, e: 2.2, i: 0, due: 0, last: 0 };
    return x;
  }
  function intr(id) { var x = S.items[id]; return !!(x && x.intro); }
  function trouble(x) {
    if (!x) return 0;
    if (!x.n) return x.intro ? 0.35 : 0;
    return (x.bad * 2.2 + (x.st === 0 ? 2 : 0)) / (x.n + 1);
  }
  function accuracy(x) { return x && x.n ? x.ok / x.n : 0; }

  function grade(id, ok) {
    var x = it(id); x.n++; x.last = Date.now();
    if (ok) {
      x.ok++; x.st++;
      x.e = Math.min(2.9, x.e + 0.06);
      x.i = x.i < 0.5 ? 0.7 : Math.min(240, x.i * x.e);
    } else {
      x.bad++; x.st = 0;
      x.e = Math.max(1.3, x.e - 0.18);
      x.i = 0.22;
    }
    x.due = Date.now() + x.i * DAY;
    S.total = (S.total || 0) + 1;
    save();
  }

  /* ---------------- dates ---------------- */
  function key(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function streak() {
    var n = 0, d = new Date(), guard = 0;
    while (guard++ < 400) {
      var k = key(d), rec = S.days[k];
      if (rec && rec.c > 0) { n++; d.setDate(d.getDate() - 1); }
      else if (n === 0 && k === key()) { d.setDate(d.getDate() - 1); }
      else break;
    }
    return n;
  }
  function daysPracticed() { return Object.keys(S.days).filter(function (k) { return S.days[k].c > 0; }).length; }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function $(s) { return document.querySelector(s); }
  function el(id) { return document.getElementById(id); }

  /* ---------------- card factories ---------------- */
  function mc(m) {
    var cand = MORPHS.filter(function (o) { return o.id !== m.id && o.g !== m.g; });
    var same = cand.filter(function (o) { return o.t === m.t; });
    if (same.length < 4) same = cand;
    var picks = shuffle(same.slice()).slice(0, 6);
    var seen = {}, opts = [{ t: m.g, c: 1 }];
    seen[m.g] = 1;
    picks.forEach(function (o) { if (!seen[o.g] && opts.length < 4) { seen[o.g] = 1; opts.push({ t: o.g, c: 0 }); } });
    return { k: 'mc', id: m.id, opts: shuffle(opts) };
  }
  function rev(m) {
    var cand = MORPHS.filter(function (o) { return o.id !== m.id && o.f !== m.f; });
    var same = cand.filter(function (o) { return o.t === m.t; });
    if (same.length < 4) same = cand;
    var picks = shuffle(same.slice()).slice(0, 6);
    var seen = {}, opts = [{ t: m.f, c: 1 }];
    seen[m.f] = 1;
    picks.forEach(function (o) { if (!seen[o.f] && opts.length < 4) { seen[o.f] = 1; opts.push({ t: o.f, c: 0 }); } });
    return { k: 'rev', id: m.id, opts: shuffle(opts) };
  }
  function find(m) {
    var right = WORDS.filter(function (w) { return w.seg.some(function (s) { return s[2] === m.id; }); });
    if (!right.length) return null;
    var wrong = WORDS.filter(function (w) { return !w.seg.some(function (s) { return s[2] === m.id; }); });
    if (wrong.length < 3) return null;
    var r = right[Math.floor(Math.random() * right.length)];
    var opts = [{ t: r.w, c: 1 }];
    shuffle(wrong.slice()).slice(0, 3).forEach(function (w) { opts.push({ t: w.w, c: 0 }); });
    return { k: 'find', id: m.id, opts: shuffle(opts) };
  }
  function drill(m) {
    var x = S.items[m.id];
    var first = !x || !x.n;
    if (first) return mc(m);
    var roll = Math.random();
    if (roll < 0.44) return mc(m);
    if (roll < 0.78) return rev(m);
    return find(m) || mc(m);
  }
  function wcard(w) {
    var opts = [{ t: w.g, c: 1 }];
    w.x.forEach(function (t) { opts.push({ t: t, c: 0 }); });
    return { k: 'word', id: 'w:' + w.w, w: w.w, opts: shuffle(opts) };
  }

  function knownCount(w, extra) {
    var c = 0;
    w.seg.forEach(function (s) {
      if (!s[2] || !BYID[s[2]]) return;
      if (intr(s[2]) || (extra && extra.indexOf(s[2]) >= 0)) c++;
    });
    return c;
  }

  /* ---------------- curriculum order ---------------- */
  // Hand-ordered head so the first two weeks build dense word clusters
  // (bio + -logy makes biology on day one). Everything else follows in bank order.
  var ORDER_HEAD = [
    'bio', 'logy', 'geo', 'tele', 'phon',
    'photo', 'graph', 'micro', 'scop', 'cata',
    'stroph', 'klysm', 'ton', 'kathar', 'stasis',
    'ic', 'syn', 'thesis', 'hypo', 'hyper',
    'therm', 'metr', 'dia', 'log', 'peri',
    'auto', 'morph', 'demo', 'cracy', 'anti',
    'onym', 'pseud', 'pan', 'path', 'pathy',
    'a', 'anthrop', 'phil', 'miso', 'chron',
    'dox', 'para', 'top', 'dys', 'eu',
    'polis', 'ism', 'ist', 'ity', 'holo',
    'mega', 'macro', 'neo', 'lith', 'necr',
    'cosm', 'kin', 'hem', 'nom', 'astro',
    'typ', 'naut', 'apo', 'homeo', 'the',
    'biblio', 'cyclo', 'idio', 'iso', 'proto',
    'paleo', 'psych', 'tom', 'bol', 'soph',
    'itis', 'osis', 'ectomy', 'tomy', 'philia',
    'escent', 'con', 'dict', 'contra', 'pre',
    'spect', 'ex', 'tract', 'inter', 'port',
    'trans', 'sub', 'ject', 're', 'rupt',
    'pro', 'duct', 'dis', 'scrib', 'mit',
    'fer', 'circum', 'vers', 'vid', 'voc',
    'ten', 'pos', 'cap', 'cred', 'fac',
    'fract', 'tang', 'viv', 'grad', 'sequ',
    'reg', 'spir', 'loqu', 'man', 'bene',
    'mal', 'vol', 'ver', 'fort', 'mort',
    'ced', 'leg', 'aud', 'terr', 'grat',
    'ab', 'ob', 'per', 'retro', 'semi',
    'ultra', 'uni', 'bi', 'extra', 'intra',
    'ag', 'ann', 'aqu', 'cad', 'cis',
    'clam', 'clar', 'clud', 'corp', 'cresc',
    'curr', 'dur', 'equ', 'fid', 'fin',
    'flu', 'form', 'fund', 'gen', 'hab',
    'junct', 'loc', 'luc', 'magn', 'mot',
    'nat', 'nov', 'pend', 'plic', 'puls',
    'punct', 'quir', 'sci', 'sect', 'sens',
    'solv', 'son', 'struct', 'sum', 'tend',
    'test', 'tort', 'urb', 'vac', 'val',
    'verb', 'via', 'vict', 'volv', 'able',
    'ance', 'ary', 'ate', 'ive', 'ment',
    'ous', 'tion', 'tude', 'oid', 'cide',
    'phobia', 'graphy'
  ];
  var ORDER = ORDER_HEAD.filter(function (id) { return BYID[id]; })
    .concat(MORPHS.filter(function (m) { return ORDER_HEAD.indexOf(m.id) < 0; }).map(function (m) { return m.id; }));

  /* ---------------- session builder ---------------- */
  // a piece you have barely met may show up three times in a session; after that, twice.
  function cap(id) { var x = S.items[id]; return (x && x.n >= 2) ? 2 : 3; }

  function buildSession() {
    var cfg = S.settings, now = Date.now();
    var appear = {};

    // new pieces: next unseen in curriculum order
    var newOnes = [];
    for (var oi = 0; oi < ORDER.length && newOnes.length < cfg.newPerDay; oi++) {
      var mm = BYID[ORDER[oi]];
      if (mm && !intr(mm.id)) newOnes.push(mm);
    }

    // review candidates, hardest first
    var known = MORPHS.filter(function (m) { return intr(m.id); });
    var due = known.filter(function (m) { return S.items[m.id].due <= now; })
      .sort(function (a, b) {
        return trouble(S.items[b.id]) - trouble(S.items[a.id]) || S.items[a.id].due - S.items[b.id].due;
      });
    var dueIds = due.map(function (m) { return m.id; });
    var maintN = Math.max(3, Math.round(cfg.len * 0.2));
    var maint = known.filter(function (m) { var x = S.items[m.id]; return dueIds.indexOf(m.id) < 0 && x.st >= 2 && x.i >= 2; })
      .sort(function (a, b) { return S.items[a.id].due - S.items[b.id].due; })
      .slice(0, maintN);
    var rest = known.filter(function (m) {
      return dueIds.indexOf(m.id) < 0 && maint.map(function (z) { return z.id; }).indexOf(m.id) < 0;
    }).sort(function (a, b) {
      return trouble(S.items[b.id]) - trouble(S.items[a.id]) || S.items[a.id].due - S.items[b.id].due;
    });

    var pool = due.concat(maint).concat(rest).concat(newOnes);
    var cyc = [];
    if (pool.length) { while (cyc.length < cfg.len * 3) cyc = cyc.concat(pool); }

    // words: pieces mostly known (daily new pieces count, they are shown in this same session)
    var newIds = newOnes.map(function (m) { return m.id; });
    var needK = function (w) { return Math.min(2, w.seg.length); };
    var wc = WORDS.filter(function (w) { return knownCount(w, newIds) >= needK(w); });
    if (wc.length < 4) wc = WORDS.filter(function (w) { return knownCount(w, newIds) >= 1; });
    wc.sort(function (a, b) {
      var da = a.seg.filter(function (s) { return s[2] && dueIds.indexOf(s[2]) >= 0; }).length;
      var db = b.seg.filter(function (s) { return s[2] && dueIds.indexOf(s[2]) >= 0; }).length;
      if (db !== da) return db - da;
      var ka = knownCount(a, newIds), kb = knownCount(b, newIds);
      if (kb !== ka) return kb - ka;
      var ta = trouble(S.items['w:' + b.w]) - trouble(S.items['w:' + a.w]);
      if (ta) return ta;
      var xa = S.items['w:' + a.w], xb = S.items['w:' + b.w];
      return (xa ? xa.last : 0) - (xb ? xb.last : 0);   // least recently seen first
    });
    wc = shuffle(wc.slice(0, 24));

    // Slots: the whole study block first (one card per new piece), then testing.
    // A word card only appears once at least five words are fully derivable.
    var n = cfg.len, slots = [], i;
    var learnN = Math.min(newOnes.length, Math.floor(n * 0.4));
    var readyWords = WORDS.filter(function (w) {
      return w.seg.every(function (s) {
        return !s[2] || !BYID[s[2]] || intr(s[2]) || newIds.indexOf(s[2]) >= 0;
      });
    });
    var allowW = readyWords.length >= 5;
    for (i = 0; i < n; i++) {
      slots.push({ type: (allowW && i >= learnN && (i - learnN) % 3 === 2) ? 'W' : 'D' });
    }
    for (i = 0; i < learnN; i++) slots[i] = { type: 'L', m: newOnes[i], ln: i + 1, lt: learnN };

    var cards = [], taught = {}, ci = 0;
    for (i = 0; i < slots.length; i++) {
      var s = slots[i], card = null;

      if (s.type === 'L' && s.m) {
        card = { k: 'learn', id: s.m.id, ln: s.ln, lt: s.lt };
        appear[s.m.id] = Math.max(appear[s.m.id] || 0, 1);
        taught[s.m.id] = 1;
      } else if (s.type === 'W') {
        for (var k = 0; k < wc.length; k++) {
          var wcand = wc[k];
          var isReady = wcand.seg.every(function (sg) {
            if (!sg[2] || !BYID[sg[2]]) return true;
            return intr(sg[2]) || taught[sg[2]];
          });
          if (isReady) { card = wcard(wc.splice(k, 1)[0]); break; }
        }
      }

      if (!card) {
        var cand = null;
        {
          var guard = 0;
          while (guard++ < cyc.length * 2) {
            var c2 = cyc[ci % cyc.length]; ci++;
            if (!intr(c2.id) && !taught[c2.id]) continue;
            if ((appear[c2.id] || 0) >= cap(c2.id)) continue;
            if (cards[i - 1] && cards[i - 1].id === c2.id) continue;
            if (cards[i - 2] && cards[i - 2].id === c2.id) continue;
            if (cards[cards.length - 1] && cards[cards.length - 1].id === c2.id && cards.length === i) continue;
            cand = c2; break;
          }
        }
        if (cand) {
          card = drill(cand);
          appear[cand.id] = (appear[cand.id] || 0) + 1;
        }
      }
      if (card) cards.push(card);
    }

    S.session = { cards: cards, i: 0, right: 0, wrong: 0, started: Date.now(), done: false, day: key() };
    save();
    return S.session;
  }

  function cur() { var s = S.session; return s && s.cards[s.i]; }

  /* ---------------- quiz rendering ---------------- */
  function openQuiz() {
    el('quiz').classList.add('on');
    document.body.style.overflow = 'hidden';
    renderCard();
  }
  function closeQuiz() {
    el('quiz').classList.remove('on');
    document.body.style.overflow = '';
    renderToday();
  }

  function pieceLabel(s) {
    var t = s[0], m = s[2] ? BYID[s[2]] : null;
    if (!m || t.charAt(0) === '-' || t.charAt(t.length - 1) === '-') return t;
    if (m.t === 'suffix') return '-' + t;
    if (m.t === 'prefix') return t + '-';
    return t;
  }

  function piecesHtml(w, reveal) {
    return '<div class="pieces">' + w.seg.map(function (s, i) {
      return (i ? '<span class="pc plus">+</span>' : '') +
        '<span class="pc"><b>' + esc(pieceLabel(s)) + '</b>' + (reveal ? '<span>' + esc(s[1]) + '</span>' : '') + '</span>';
    }).join('') + '</div>';
  }

  function optHtml(o, idx, state, pick) {
    var cls = 'opt';
    if (state === 'done') {
      if (o.c) cls += ' correct';
      else if (pick && pick.t === o.t) cls += ' wrong';
      else cls += ' dim';
    }
    var badge = 'ABCD'[idx];
    if (state === 'done') badge = o.c ? '\u2713' : (pick && pick.t === o.t ? '\u2717' : badge);
    return '<button class="' + cls + '" data-i="' + idx + '">' +
      '<span class="k">' + badge + '</span><span>' + esc(o.t) + '</span></button>';
  }

  function cardBody(c) {
    var s = S.session;
    if (c.k === 'learn') {
      var m = BYID[c.id];
      return '<div class="eyebrow">New ' + esc(m.t) + ' · ' + esc(m.l) + '</div>' +
        '<div class="word">' + esc(m.f) + '</div>' +
        '<div class="gloss">' + esc(m.g) + '</div>' +
        '<p class="story">' + esc(m.s) + '</p>' +
        (m.kin.length ? '<div class="kin"><b>Same family:</b> ' + esc(m.kin.join(' · ')) + '</div>' : '') +
        '<div class="kin"><b>You will see it in:</b> ' + esc(m.ex.join(' · ')) + '</div>';
    }
    if (c.k === 'mc') {
      var mm = BYID[c.id];
      return '<div class="eyebrow">Meaning recall</div>' +
        '<div class="word">' + esc(mm.f) + '</div>' +
        '<div class="muted" style="font-size:15px">What does this piece mean?</div>' +
        '<div class="opts">' + c.opts.map(function (o, i) { return optHtml(o, i, c.answered ? 'done' : '', c.pick); }).join('') + '</div>' +
        (c.answered ? fbHtml(c) : '');
    }
    if (c.k === 'rev') {
      var rm = BYID[c.id];
      return '<div class="eyebrow">Recall the form</div>' +
        '<div class="gloss" style="font-size:22px;line-height:1.3;margin-top:6px">' + esc(rm.g) + '</div>' +
        '<div class="muted" style="font-size:15px;margin-top:6px">Which piece carries this meaning?</div>' +
        '<div class="opts">' + c.opts.map(function (o, i) { return optHtml(o, i, c.answered ? 'done' : '', c.pick); }).join('') + '</div>' +
        (c.answered ? fbHtml(c) : '');
    }
    if (c.k === 'find') {
      var fm = BYID[c.id];
      return '<div class="eyebrow">Spot it in the wild</div>' +
        '<div class="gloss" style="font-size:21px;line-height:1.35;margin-top:6px">' +
        '<span style="font-family:var(--serif)">' + esc(fm.f) + '</span> — ' + esc(fm.g) + '</div>' +
        '<div class="muted" style="font-size:15px;margin-top:8px">Which of these words is built on it?</div>' +
        '<div class="opts">' + c.opts.map(function (o, i) { return optHtml(o, i, c.answered ? 'done' : '', c.pick); }).join('') + '</div>' +
        (c.answered ? fbHtml(c) : '');
    }
    if (c.k === 'word') {
      var w = WBY[c.w];
      var knownP = w.seg.filter(function (s) { return s[2] && BYID[s[2]] && intr(s[2]); }).length;
      var prompt = knownP >= w.seg.length
        ? 'You know every piece. What does the word mean?'
        : knownP + ' of ' + w.seg.length + ' pieces are new to you — reason from the ones you know.';
      return '<div class="eyebrow">Word discovery</div>' +
        '<div class="word">' + esc(w.w) + '</div>' +
        piecesHtml(w, false) +
        '<div class="muted" style="font-size:15px;margin-top:12px">' + prompt + '</div>' +
        '<div class="opts">' + c.opts.map(function (o, i) { return optHtml(o, i, c.answered ? 'done' : '', c.pick); }).join('') + '</div>' +
        (c.answered ? fbHtml(c) : '');
    }
    return '';
  }

  function fbHtml(c) {
    var ok = c.pick && c.pick.c;
    var head, body = '';
    if (c.k === 'mc' || c.k === 'rev') {
      var m = BYID[c.id];
      head = ok ? 'Correct' : 'Not quite';
      body = '<div style="font-family:var(--serif);font-size:19px">' + esc(m.f) + ' — ' + esc(m.g) + '</div>' +
        (m.kin.length ? '<div class="kin" style="margin-top:6px">Also: ' + esc(m.kin.join(' · ')) + '</div>' : '') +
        '<div class="tiny muted" style="margin-top:8px">Tap the form in the Library to read the full story.</div>';
    } else if (c.k === 'find') {
      var m2 = BYID[c.id];
      head = ok ? 'Correct' : 'Not quite';
      var right = c.opts.filter(function (o) { return o.c; })[0];
      var w2 = WBY[right.t];
      body = '<div style="font-family:var(--serif);font-size:19px;margin-bottom:2px">' + esc(w2.w) + ' = ' + esc(w2.g) + '</div>' +
        piecesHtml(w2, true) +
        (w2.n ? '<div class="tiny muted" style="margin-top:8px">' + esc(w2.n) + '</div>' : '');
    } else if (c.k === 'word') {
      var ww = WBY[c.w];
      head = ok ? 'Yes — that is the build' : 'Not quite — here is the build';
      body = '<div style="font-family:var(--serif);font-size:19px;margin-bottom:8px">' + esc(ww.w) + ' — ' + esc(ww.g) + '</div>' +
        piecesHtml(ww, true) +
        (ww.n ? '<div class="tiny" style="margin-top:9px;color:#b9c0c9">' + esc(ww.n) + '</div>' : '');
    }
    return '<div class="fb ' + (ok ? 'good' : 'bad') + '" id="fb"><h4>' + head + '</h4>' + body + '</div>';
  }

  function renderCard() {
    var s = S.session;
    if (!s) { closeQuiz(); return; }
    var c = cur();
    if (!c) { return finish(); }
    el('qcount').textContent = (c.k === 'learn' && c.lt > 1)
      ? 'study ' + c.ln + '/' + c.lt
      : (s.i + 1) + '/' + s.cards.length;
    el('qprog').style.width = Math.round((s.i / s.cards.length) * 100) + '%';

    if (c.k === 'learn') { var x = it(c.id); if (!x.intro) { x.intro = 1; x.due = Date.now(); save(); } }

    el('qbody').innerHTML = cardBody(c);
    el('qbody').scrollTop = 0;

    if (!c.answered) {
      el('qfoot').innerHTML = '';
      var btns = el('qbody').querySelectorAll('.opt');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', onPick);
      }
      if (c.k === 'learn') {
        var last = !c.lt || c.ln >= c.lt;
        el('qfoot').innerHTML = '<button class="btn" id="got">' +
          (last ? 'Got it — start the quiz' : 'Got it — next piece') + '</button>';
        el('got').addEventListener('click', function () { next(); });
      }
    } else {
      el('qfoot').innerHTML = '<button class="btn" id="nxt">' + (s.i + 1 >= s.cards.length ? 'Finish' : 'Next') + '</button>';
      el('nxt').addEventListener('click', function () { next(); });
      var fb = el('fb');
      if (fb) setTimeout(function () { fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 60);
    }
  }

  function onPick(e) {
    var c = cur(); if (!c || c.answered) return;
    var idx = +e.currentTarget.getAttribute('data-i');
    var o = c.opts[idx]; if (!o) return;
    c.answered = true; c.pick = o;
    var ok = !!o.c;
    if (ok) S.session.right++; else S.session.wrong++;
    grade(c.id, ok);
    var k = key(); var d = S.days[k] || (S.days[k] = { c: 0, ok: 0, bad: 0 });
    d.c++; if (ok) d.ok++; else d.bad++;
    if (!ok) requeue(c);
    save();
    renderCard();
  }

  function requeue(c) {
    var s = S.session;
    c.tries = (c.tries || 0) + 1;
    if (c.tries > 1) return;
    if (s.cards.length > S.settings.len + 6) return;
    var copy = JSON.parse(JSON.stringify(c));
    copy.answered = false; copy.pick = null;
    var at = Math.min(s.cards.length, s.i + 4);
    s.cards.splice(at, 0, copy);
  }

  function next() {
    var s = S.session;
    s.i++; save();
    if (s.i >= s.cards.length) return finish();
    renderCard();
  }

  function finish() {
    var s = S.session, tot = s.right + s.wrong;
    s.done = true; s.ended = Date.now(); save();
    var pct = tot ? Math.round((s.right / tot) * 100) : 0;
    var nextDue = MORPHS.filter(function (m) { return intr(m.id); })
      .map(function (m) { return S.items[m.id].due; }).sort(function (a, b) { return a - b; })[0];
    el('qprog').style.width = '100%';
    el('qcount').textContent = 'done';
    el('qbody').innerHTML =
      '<div class="eyebrow">Session complete</div>' +
      '<div class="word" style="font-size:38px">' + pct + '%</div>' +
      '<div class="gloss">' + s.right + ' of ' + tot + ' right</div>' +
      '<p class="story">' + (pct >= 80 ? 'Strong session. The cards you missed are queued to come back tomorrow.' :
        pct >= 55 ? 'Solid. Missed items drop to a short interval, so you will see them again soon.' :
          'A hard one — and still useful. Everything you missed is now on a short leash.') + '</p>' +
      '<div class="kin"><b>Cards answered today:</b> ' + (S.days[key()] ? S.days[key()].c : 0) + '</div>' +
      '<div class="kin"><b>Day streak:</b> ' + streak() + '</div>';
    el('qfoot').innerHTML = '<button class="btn" id="bk">Back to today</button>';
    el('bk').addEventListener('click', function () { closeQuiz(); switchTab('today'); });
  }

  /* ---------------- today view ---------------- */
  function estimateCards() {
    var s = S.session;
    if (s && !s.done && s.i < s.cards.length) return s.cards.length;
    var bak = S.session, n = 0;
    try { n = buildSession().cards.length; } catch (e) { n = 0; }
    S.session = bak; save();
    return n;
  }

  function renderToday() {
    var s = S.session, now = Date.now();
    var known = MORPHS.filter(function (m) { return intr(m.id); });
    var dueN = known.filter(function (m) { return S.items[m.id].due <= now; }).length;
    var mastered = known.filter(function (m) { return S.items[m.id].st >= 4; }).length;
    var doneToday = S.days[key()] && S.days[key()].c > 0;
    var total = MORPHS.length;
    var pctKnown = Math.round((known.length / total) * 100);

    var unseen = total - known.length;
    var hero;
    if (s && !s.done && s.i > 0 && s.i < s.cards.length) {
      hero = '<div class="hero"><div class="eyebrow">Session in progress</div>' +
        '<div class="big">' + (s.i) + ' <small>of ' + s.cards.length + ' done</small></div>' +
        '<button class="btn" id="go" style="margin-top:14px">Continue</button></div>';
    } else if (doneToday) {
      hero = '<div class="hero"><div class="eyebrow">Today</div>' +
        '<div class="big">Done <small>&nbsp;· ' + (S.days[key()].c) + ' cards</small></div>' +
        '<div class="tiny muted" style="margin-bottom:14px">Come back tomorrow — the spacing is doing the work.</div>' +
        '<button class="btn ghost" id="go">Extra session</button></div>';
    } else {
      var est = estimateCards();
      hero = '<div class="hero"><div class="eyebrow">Today</div>' +
        '<div class="big">' + Math.min(S.settings.newPerDay, unseen) + ' <small>new pieces</small></div>' +
        '<div class="tiny muted" style="margin-bottom:14px">about ' + est + ' cards · ' +
        Math.max(2, Math.round(est * 0.18)) + ' minutes' +
        (unseen ? '' : ' · review only, the whole bank is in play') + '</div>' +
        '<button class="btn" id="go">' +
        (s && !s.done && s.i < s.cards.length ? 'Continue' : 'Start session') + '</button></div>';
    }

    var weak = MORPHS.concat(WORDS.map(function (w) { return { id: 'w:' + w.w, f: w.w, g: w.g, t: 'word', w: w }; }))
      .filter(function (m) { var x = S.items[m.id]; return x && x.n >= 2 && trouble(x) > 0.9; })
      .sort(function (a, b) { return trouble(S.items[b.id]) - trouble(S.items[a.id]); })
      .slice(0, 4);

    var weakHtml = weak.length ? weak.map(function (m) {
      var x = S.items[m.id];
      return '<button class="trow" data-open="' + esc(m.id) + '"><span class="n">' + esc(m.f) +
        '<i>' + esc(m.g) + '</i></span><span class="pct">' + Math.round(accuracy(x) * 100) + '%</span></button>';
    }).join('') : '<div class="empty">Nothing has tripped you twice yet.<br>What you miss comes back within a day or two.</div>';

    el('streakPill').textContent = streak() ? streak() + (streak() === 1 ? ' day' : ' days') + ' in a row' : 'no streak yet';

    el('v-today').innerHTML =
      hero +
      '<div class="stats">' +
      '<div class="stat"><b>' + dueN + '</b><span>due today</span></div>' +
      '<div class="stat"><b>' + known.length + '</b><span>' + (known.length === 1 ? 'piece' : 'pieces') + ' learned</span></div>' +
      '<div class="stat"><b>' + mastered + '</b><span>mastered</span></div>' +
      '</div>' +
      '<div class="sect"><h2>Giving you trouble</h2></div>' +
      '<div class="card" style="padding:4px 16px">' + weakHtml + '</div>' +
      '<div class="sect"><h2>The bank</h2></div>' +
      '<div class="card"><div class="tiny muted">' +
      MORPHS.filter(function (m) { return m.t === 'prefix'; }).length + ' prefixes · ' +
      MORPHS.filter(function (m) { return m.t === 'suffix'; }).length + ' suffixes · ' +
      MORPHS.filter(function (m) { return m.t === 'root'; }).length + ' roots — with ' + WORDS.length + ' words built from them</div>' +
      '<div class="tiny muted" style="margin-top:6px">' + known.length + ' of ' + total + ' pieces introduced (' + pctKnown + '%). ' +
      (total - known.length) + ' to go, ' + S.settings.newPerDay + ' a day.</div></div>';

    var go = el('go'); if (go) go.addEventListener('click', function () {
      if (!S.session || S.session.done || S.session.i >= S.session.cards.length) buildSession();
      openQuiz();
    });
    bindOpen('v-today');
  }

  /* ---------------- library ---------------- */
  var libFilter = 'all', libQ = '';

  function renderLib() {
    var list = MORPHS.slice();
    if (libFilter === 'prefix' || libFilter === 'suffix' || libFilter === 'root') list = list.filter(function (m) { return m.t === libFilter; });
    else if (libFilter === 'greek') list = list.filter(function (m) { return m.l === 'Greek'; });
    else if (libFilter === 'latin') list = list.filter(function (m) { return m.l === 'Latin'; });
    else if (libFilter === 'weak') list = list.filter(function (m) { var x = S.items[m.id]; return x && x.n >= 2 && trouble(x) > 0.9; });
    if (libQ) {
      var q = libQ.toLowerCase();
      list = list.filter(function (m) {
        return (m.f + ' ' + m.g + ' ' + m.s + ' ' + m.ex.join(' ')).toLowerCase().indexOf(q) >= 0;
      });
    }

    var chips = [['all', 'All'], ['prefix', 'Prefixes'], ['suffix', 'Suffixes'], ['root', 'Roots'], ['greek', 'Greek'], ['latin', 'Latin'], ['weak', 'Trouble']];
    el('v-lib').innerHTML =
      '<div class="search"><input id="q" placeholder="Search prefix, root, meaning…" value="' + esc(libQ) + '" autocapitalize="off" spellcheck="false"></div>' +
      '<div class="chips">' + chips.map(function (c) {
        return '<button class="chip' + (libFilter === c[0] ? ' on' : '') + '" data-f="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="card" style="padding:4px 16px">' +
      (list.length ? list.map(function (m) {
        var x = S.items[m.id];
        var lvl = !x || !x.intro ? 0 : (x.st >= 4 ? 3 : x.st >= 2 ? 2 : 1);
        var cls = lvl === 3 ? '' : lvl === 2 ? 'mid' : 'low';
        var w = lvl === 1 ? 34 : lvl === 2 ? 67 : 100;
        var mark = lvl === 0
          ? '<span class="tiny muted" style="flex:0 0 auto;letter-spacing:.06em">new</span>'
          : '<span class="meter ' + cls + '"><i style="width:' + w + '%"></i></span>';
        return '<button class="mrow" data-open="' + esc(m.id) + '"><span class="f">' + esc(m.f) +
          '<i>' + esc(m.g) + ' · ' + esc(m.l) + '</i></span>' + mark + '</button>';
      }).join('') : '<div class="empty">Nothing here yet.</div>') +
      '</div>';

    var q = el('q');
    q.addEventListener('input', function () { libQ = q.value; renderLib(); setTimeout(function () { var n = el('q'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 0); });
    var cs = el('v-lib').querySelectorAll('.chip');
    for (var i = 0; i < cs.length; i++) cs[i].addEventListener('click', function (e) {
      libFilter = e.currentTarget.getAttribute('data-f'); renderLib();
    });
    bindOpen('v-lib');
  }

  /* ---------------- stats ---------------- */
  function renderStats() {
    var known = MORPHS.filter(function (m) { return intr(m.id); });
    var totCards = S.total || 0, ok = 0, nn = 0;
    Object.keys(S.items).forEach(function (k) { ok += S.items[k].ok; nn += S.items[k].n; });
    var ret = nn ? Math.round((ok / nn) * 100) : 0;

    var days = [], max = 1, d = new Date();
    for (var i = 13; i >= 0; i--) {
      var dd = new Date(d.getTime() - i * DAY), kk = key(dd);
      var c = S.days[kk] ? S.days[kk].c : 0;
      max = Math.max(max, c);
      days.push({ k: dd.getDate(), c: c });
    }
    var bars = days.map(function (x) {
      var h = Math.max(2, Math.round((x.c / max) * 70));
      return '<div class="' + (x.c ? 'has' : '') + '" style="height:' + h + 'px" title="' + x.c + ' cards"></div>';
    }).join('');

    var weak = MORPHS.concat(WORDS.map(function (w) { return { id: 'w:' + w.w, f: w.w, g: w.g, w: w }; }))
      .map(function (m) { return { m: m, x: S.items[m.id], t: trouble(S.items[m.id]) }; })
      .filter(function (o) { return o.x && o.x.n > 0; })
      .sort(function (a, b) { return b.t - a.t; })
      .slice(0, 8);

    var weakHtml = weak.length ? weak.map(function (o) {
      return '<button class="trow" data-open="' + esc(o.m.id) + '"><span class="n">' + esc(o.m.f) +
        '<i>' + esc(o.m.g) + ' · seen ' + o.x.n + '×</i></span><span class="pct">' + Math.round(accuracy(o.x) * 100) + '%</span></button>';
    }).join('') : '<div class="empty">Answer some cards first.</div>';

    el('v-stats').innerHTML =
      '<div class="stats" style="margin-top:6px">' +
      '<div class="stat"><b>' + streak() + '</b><span>day streak</span></div>' +
      '<div class="stat"><b>' + daysPracticed() + '</b><span>days studied</span></div>' +
      '<div class="stat"><b>' + ret + '%</b><span>accuracy</span></div>' +
      '</div>' +
      '<div class="card"><div class="eyebrow">Last 14 days</div><div class="bars">' + bars + '</div>' +
      '<div class="tiny muted" style="margin-top:8px">' + totCards + ' answers all time · ' + known.length + ' of ' + MORPHS.length + ' pieces introduced</div></div>' +
      '<div class="sect"><h2>Weakest</h2></div>' +
      '<div class="card" style="padding:4px 16px">' + weakHtml + '</div>' +
      '<div class="sect"><h2>Settings</h2></div>' +
      '<div class="card">' +
      '<div class="tiny muted" style="margin-bottom:7px">New pieces per day</div>' +
      '<div class="seg" id="segN">' + [3, 4, 5, 6].map(function (v) {
        return '<button data-v="' + v + '" class="' + (S.settings.newPerDay === v ? 'on' : '') + '">' + v + '</button>';
      }).join('') + '</div>' +
      '<div class="tiny muted" style="margin:14px 0 7px">Cards per session</div>' +
      '<div class="seg" id="segL">' + [12, 18, 24, 30].map(function (v) {
        return '<button data-v="' + v + '" class="' + (S.settings.len === v ? 'on' : '') + '">' + v + '</button>';
      }).join('') + '</div>' +
      '<button class="btn ghost slim" id="reset" style="margin-top:16px">Reset all progress</button>' +
      '</div>';

    var sn = el('segN').querySelectorAll('button');
    for (var a = 0; a < sn.length; a++) sn[a].addEventListener('click', function (e) {
      S.settings.newPerDay = +e.currentTarget.getAttribute('data-v'); S.session = null; save(); renderStats();
    });
    var sl = el('segL').querySelectorAll('button');
    for (var b = 0; b < sl.length; b++) sl[b].addEventListener('click', function (e) {
      S.settings.len = +e.currentTarget.getAttribute('data-v'); S.session = null; save(); renderStats();
    });
    el('reset').addEventListener('click', function () {
      S = fresh(); save(); renderStats(); renderToday(); renderLib(); switchTab('today');
    });
    bindOpen('v-stats');
  }

  /* ---------------- sheet ---------------- */
  function bindOpen(scope) {
    var els = el(scope).querySelectorAll('[data-open]');
    for (var i = 0; i < els.length; i++) els[i].addEventListener('click', function (e) {
      openSheet(e.currentTarget.getAttribute('data-open'));
    });
  }

  function openSheet(id) {
    var isWord = id.indexOf('w:') === 0;
    var x = S.items[id];
    var html = '<div class="grab"></div>';
    if (isWord) {
      var w = WBY[id.slice(2)];
      html += '<div class="eyebrow">Word · ' + esc(w.seg.length) + ' pieces</div>' +
        '<div class="word">' + esc(w.w) + '</div>' +
        '<div class="gloss">' + esc(w.g) + '</div>' +
        piecesHtml(w, true) +
        (w.n ? '<p class="story">' + esc(w.n) + '</p>' : '') +
        (x ? '<div class="kin" style="margin-top:12px"><b>Your record:</b> ' + x.ok + ' right / ' + x.bad + ' wrong' +
          (x.n && x.bad ? ' · back in ' + (x.i < 1 ? Math.round(x.i * 24) + ' hours' : Math.round(x.i) + ' days') : '') + '</div>' : '');
    } else {
      var m = BYID[id]; if (!m) return;
      html += '<div class="eyebrow">' + esc(m.t) + ' · ' + esc(m.l) + '</div>' +
        '<div class="word">' + esc(m.f) + '</div>' +
        '<div class="gloss">' + esc(m.g) + '</div>' +
        '<p class="story">' + esc(m.s) + '</p>' +
        (m.kin.length ? '<div class="kin"><b>Same family:</b> ' + esc(m.kin.join(' · ')) + '</div>' : '') +
        '<div class="kin"><b>Words:</b> ' + esc(m.ex.join(' · ')) + '</div>' +
        '<div class="sect" style="margin:18px 0 6px"><h2>Built from it</h2></div>' +
        '<div class="tiny">' + WORDS.filter(function (w) {
          return w.seg.some(function (s) { return s[2] === m.id; });
        }).slice(0, 8).map(function (w) {
          return '<button data-open="w:' + esc(w.w) + '" style="display:block;text-align:left;padding:5px 0;color:#c8cdd4;font-size:14.5px">' +
            esc(w.w) + ' <span class="muted">— ' + esc(w.g) + '</span></button>';
        }).join('') + '</div>' +
        (x && x.n ? '<div class="kin" style="margin-top:12px"><b>Your record:</b> seen ' + x.n + '× · ' + Math.round(accuracy(x) * 100) + '% right</div>' : '');
    }
    el('sheetBody').innerHTML = html;
    el('sheet').classList.add('on');
    var kids = el('sheetBody').querySelectorAll('[data-open]');
    for (var i = 0; i < kids.length; i++) kids[i].addEventListener('click', function (e) {
      openSheet(e.currentTarget.getAttribute('data-open'));
    });
  }
  el('shade').addEventListener('click', function () { el('sheet').classList.remove('on'); });

  /* ---------------- tabs ---------------- */
  function switchTab(t) {
    var all = document.querySelectorAll('.view');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('on');
    el('v-' + t).classList.add('on');
    var bs = document.querySelectorAll('#tabs button');
    for (var j = 0; j < bs.length; j++) bs[j].classList.toggle('on', bs[j].getAttribute('data-tab') === t);
    if (t === 'lib') renderLib();
    if (t === 'stats') renderStats();
    if (t === 'today') renderToday();
    window.scrollTo(0, 0);
  }
  var tb = document.querySelectorAll('#tabs button');
  for (var i = 0; i < tb.length; i++) tb[i].addEventListener('click', function (e) {
    switchTab(e.currentTarget.getAttribute('data-tab'));
  });

  el('qclose').addEventListener('click', closeQuiz);
  document.addEventListener('keydown', function (e) {
    if (!el('quiz').classList.contains('on')) return;
    var c = cur(); if (!c) return;
    if (!c.answered && e.key >= '1' && e.key <= '4') {
      var b = el('qbody').querySelectorAll('.opt')[+e.key - 1];
      if (b) b.click();
    } else if (c.answered && (e.key === 'Enter' || e.key === ' ')) {
      var n = el('nxt'); if (n) { e.preventDefault(); n.click(); }
    } else if (!c.answered && c.k === 'learn' && e.key === 'Enter') {
      var g = el('got'); if (g) g.click();
    }
  });

  /* ---------------- boot ---------------- */
  window.__ety = {
    state: function () { return S; },
    build: buildSession,
    card: cur,
    morphs: MORPHS,
    words: WORDS,
    order: ORDER,
    setState: function (s) { S = s; save(); }
  };
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
  renderToday();
  renderLib();
  renderStats();
  switchTab('today');
})();
