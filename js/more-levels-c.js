/* Bölüm 43–50: gerçekten sinir bozucu olanlar ve final */
(function () {
  var WC = window.WC, U = WC.util, h = U.h, A = WC.art, M = WC.more;
  var verifyBtn = M.verifyBtn, actions = M.actions;

  /* ---------- 43: Odd Colour Out ---------- */
  WC.levels[43] = {
    title: 'Odd Colour Out',
    mount: function (root, api) {
      var R = api.rand, rounds = [[5, 10], [6, 7], [6, 5], [7, 4], [8, 3]], ri = 0;
      var host = h('div'); root.appendChild(host);
      function build() {
        host.innerHTML = '';
        var n = rounds[ri][0], d = rounds[ri][1], odd = R.int(0, n * n - 1), hue = R.int(0, 360);
        api.setPrompt('Click the square with the <span class="hl">different colour</span>', 'Tur ' + (ri + 1) + ' / ' + rounds.length + '. Yanlış tıklarsan en baştan.');
        var grid = h('div', { class: 'mx-colors', style: { gridTemplateColumns: 'repeat(' + n + ',1fr)' } });
        for (var i = 0; i < n * n; i++) {
          (function (i) {
            var b = h('button', { class: 'c', type: 'button', style: { background: 'hsl(' + hue + ',62%,' + (i === odd ? 52 + d : 52) + '%)' } });
            b.addEventListener('click', function () {
              if (i === odd) { ri++; WC.sound.pop(); if (ri >= rounds.length) api.success(); else build(); }
              else api.fail('Yanlış kare. Renk testi baştan.');
            });
            grid.appendChild(b);
          })(i);
        }
        host.appendChild(grid);
        host.appendChild(actions('', h('span')));
      }
      build();
    }
  };

  /* ---------- 44: Strict Typing ---------- */
  WC.levels[44] = {
    title: 'Strict Typing',
    mount: function (root, api) {
      var R = api.rand;
      var text = R.pick(['i am a very real human being and i have never chased a laser pointer in my life', 'no paws claws or whiskers were used while typing this extremely long sentence', 'my keyboard has no fur on it because i am definitely not sleeping on top of it']);
      api.setPrompt('Type the sentence <span class="hl">without a single typo</span>', 'Tek yanlış harfte her şey silinir. Yapıştırma kapalı.');
      var shown = h('div', { class: 'mx-phrase', text: text });
      var input = h('input', { class: 'text-input plain', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: 'type here…' });
      var prog = h('div', { class: 'mx-bar' }, h('i'));
      input.addEventListener('paste', function (e) { e.preventDefault(); api.toast('Yapıştırma yasak!', 'bad'); });
      input.addEventListener('input', function () {
        var v = input.value.toLowerCase();
        if (text.indexOf(v) !== 0) { input.value = ''; prog.firstChild.style.width = '0%'; api.mistake('Yazım hatası! Baştan.'); return; }
        prog.firstChild.style.width = (v.length / text.length * 100) + '%';
        if (v.length === text.length) api.success();
      });
      root.appendChild(shown); root.appendChild(h('div', { class: 'stack' }, input)); root.appendChild(h('div', { class: 'stack' }, prog));
      root.appendChild(actions('Boşluklar dahil, küçük harfle.', h('span')));
      api.scope.timeout(function () { try { input.focus(); } catch (e) { /* yoksay */ } }, 100);
    }
  };

  /* ---------- 45: Cat or Not: Swipe ---------- */
  WC.levels[45] = {
    title: 'Cat or Not: Swipe',
    mount: function (root, api) {
      var R = api.rand, NEED = 20, streak = 0, LIMIT = 1800, cur = null, started = 0, locked = false;
      api.setPrompt('Swipe: <span class="hl">cat</span> → right, <span class="hl">no cat</span> ← left', 'Arka arkaya ' + NEED + ' doğru. Süre dolarsa ya da yanlış yaparsan seri sıfırlanır. Tuşlar: ← →');
      var card = h('div', { class: 'mx-card' }), img = h('img', { alt: '', draggable: 'false' }); card.appendChild(img);
      var info = h('div', { class: 'mx-readout small', text: '0 / ' + NEED });
      var bar = h('div', { class: 'mx-bar' }, h('i'));
      var no = h('button', { class: 'btn big', type: 'button', text: 'No cat' }), yes = h('button', { class: 'btn primary big', type: 'button', text: 'Cat' });
      function next() {
        var isCat = R.chance(0.5), kind = isCat ? R.pick(['cat', 'cat', 'edge']) : 'none';
        cur = { cat: isCat }; started = performance.now(); locked = false;
        card.style.transition = 'none'; card.style.transform = ''; card.style.opacity = '1';
        img.src = A.tileURL(Math.floor(R.next() * 1e9), kind);
      }
      function answer(sayCat) {
        if (locked) return; locked = true;
        var ok = sayCat === cur.cat;
        card.style.transition = 'transform .2s, opacity .2s'; card.style.transform = 'translateX(' + (sayCat ? 260 : -260) + 'px) rotate(' + (sayCat ? 18 : -18) + 'deg)'; card.style.opacity = '0';
        if (ok) { streak++; WC.sound.pop(); } else { streak = 0; api.mistake('Yanlış! Seri sıfırlandı.'); }
        info.textContent = streak + ' / ' + NEED;
        if (streak >= NEED) { api.success(); return; }
        api.scope.timeout(next, 220);
      }
      yes.addEventListener('click', function () { answer(true); }); no.addEventListener('click', function () { answer(false); });
      api.scope.on(window, 'keydown', function (e) { if (e.key === 'ArrowRight') answer(true); else if (e.key === 'ArrowLeft') answer(false); });
      var sx = null;
      card.addEventListener('pointerdown', function (e) { sx = e.clientX; try { card.setPointerCapture(e.pointerId); } catch (x) { /* yoksay */ } });
      card.addEventListener('pointermove', function (e) { if (sx != null && !locked) { card.style.transition = 'none'; card.style.transform = 'translateX(' + (e.clientX - sx) + 'px) rotate(' + ((e.clientX - sx) / 12) + 'deg)'; } });
      card.addEventListener('pointerup', function (e) { if (sx == null) return; var d = e.clientX - sx; sx = null; if (Math.abs(d) > 70) answer(d > 0); else { card.style.transition = 'transform .15s'; card.style.transform = ''; } });
      api.scope.raf(function (now) {
        var p = (now - started) / LIMIT; bar.firstChild.style.width = Math.max(0, 100 - p * 100) + '%';
        if (!locked && p >= 1) { locked = true; streak = 0; info.textContent = '0 / ' + NEED; api.mistake('Süre doldu! Seri sıfırlandı.'); api.scope.timeout(next, 400); }
      });
      root.appendChild(info); root.appendChild(h('div', { class: 'mx-center' }, card)); root.appendChild(h('div', { class: 'stack' }, bar));
      root.appendChild(h('div', { class: 'mx-row' }, no, yes));
      next();
    }
  };

  /* ---------- 46: CAPTCHA Inception ---------- */
  WC.levels[46] = {
    title: 'CAPTCHA Inception',
    mount: function (root, api) {
      api.setPrompt('Verify you are <span class="hl">not a robot</span>', 'CAPTCHA\'nın içinde CAPTCHA var. Gerçek olan en içteki.');
      var labels = ["I'm not a robot", 'I\'m not a robot (really)', 'No seriously', 'Last check, promise', 'Okay this one counts', "I'm not a cat"];
      function build(depth) {
        var last = depth === labels.length - 1;
        var box = h('button', { class: 'cb-box' + (depth > 1 ? ' small' : ''), type: 'button', role: 'checkbox', 'aria-checked': 'false' }, h('span', { class: 'cb-mark', text: '✓' }));
        var row = h('div', { class: 'mx-nestrow' }, box, h('span', { class: 'mx-nestlabel', text: labels[depth] }));
        var wrap = h('div', { class: 'mx-nest d' + (depth % 3) }, row);
        box.addEventListener('click', function () {
          if (last) { box.classList.add('checked'); WC.sound.pop(); api.scope.timeout(function () { api.success(); }, 300); }
          else api.mistake('Bu dıştaki CAPTCHA. Daha içte bir tane var.');
        });
        if (!last) wrap.appendChild(build(depth + 1));
        return wrap;
      }
      root.appendChild(build(0));
    }
  };

  /* ---------- 47: Falling Letters ---------- */
  WC.levels[47] = {
    title: 'Falling Letters',
    mount: function (root, api) {
      var R = api.rand, word = 'DEFINITELYNOTACAT', idx = 0, items = [];
      api.setPrompt('Catch the letters in order: <span class="hl">DEFINITELY NOT A CAT</span>', 'Düşen harflere sırayla tıkla. Yanlış harf serini sıfırlar.');
      var area = h('div', { class: 'mx-fall' }), prog = h('div', { class: 'mx-readout', text: '' });
      function paintProg() { prog.textContent = word.split('').map(function (c, i) { return i < idx ? c : '_'; }).join(' '); }
      paintProg();
      function spawn() {
        var need = R.chance(0.4), ch = need ? word[idx] : R.pick('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
        var w = Math.max(40, area.clientWidth - 44);
        var el = h('button', { class: 'ltr', type: 'button', text: ch, style: { left: R.range(0, w) + 'px' } });
        var o = { el: el, y: -40, v: R.range(70, 120) + idx * 14, ch: ch };
        el.addEventListener('pointerdown', function (e) {
          e.preventDefault(); if (api.scope.disposed) return;
          if (o.ch === word[idx]) { idx++; WC.sound.pop(); el.remove(); items.splice(items.indexOf(o), 1); paintProg(); if (idx >= word.length) api.success(); }
          else { idx = 0; paintProg(); el.classList.add('wrong'); api.mistake('Yanlış harf! Baştan.'); }
        });
        items.push(o); area.appendChild(el);
      }
      var last = performance.now(), acc = 0;
      api.scope.raf(function (now) {
        var dt = Math.min(0.05, (now - last) / 1000); last = now; acc += dt;
        if (acc > 0.5) { acc = 0; spawn(); }
        var H = area.clientHeight;
        items = items.filter(function (o) { o.y += o.v * dt; o.el.style.transform = 'translateY(' + o.y + 'px)'; if (o.y > H) { o.el.remove(); return false; } return true; });
      });
      root.appendChild(prog); root.appendChild(area); root.appendChild(actions('', h('span')));
    }
  };

  /* ---------- 48: Flappy Cat ---------- */
  WC.levels[48] = {
    title: 'Flappy Cat',
    mount: function (root, api) {
      var GOAL = 15, W = 360, H = 480, R = api.rand;
      api.setPrompt('Fly through <span class="hl">' + GOAL + ' pipes</span>', 'Dokun / tıkla / Boşluk ile zıpla. Çarparsan baştan.');
      var cv = h('canvas', { class: 'mx-flappy', 'aria-label': 'Flappy Cat' });
      var g = U.setupCanvas(cv, W, H);
      var sprite = new Image(); sprite.src = A.toURL(A.catHead(5));
      var y = H / 2, vy = 0, started = false, pipes = [], score = 0, t = 0, over = false;
      function flap() { if (over) return; started = true; vy = -310; WC.sound.click(); }
      cv.addEventListener('pointerdown', function (e) { e.preventDefault(); flap(); });
      api.scope.on(window, 'keydown', function (e) { if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); flap(); } });
      var last = performance.now(), spawnT = 0;
      function addPipe() { pipes.push({ x: W + 20, gap: R.range(140, H - 140), passed: false }); }
      function draw() {
        g.fillStyle = '#dfe6f5'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#c3cbe0'; for (var i = 0; i < 4; i++) g.fillRect((i * 110 - (t * 20) % 110), H - 40, 70, 40);
        pipes.forEach(function (p) {
          g.fillStyle = '#4a90e2'; g.fillRect(p.x, 0, 56, p.gap - 78); g.fillRect(p.x, p.gap + 78, 56, H - p.gap - 78);
          g.fillStyle = '#2f6fbf'; g.fillRect(p.x - 4, p.gap - 98, 64, 20); g.fillRect(p.x - 4, p.gap + 78, 64, 20);
        });
        g.textAlign = 'center'; g.textBaseline = 'middle';
        g.save(); g.translate(90, y); g.rotate(U.clamp(vy / 600, -0.5, 0.8)); g.drawImage(sprite, -24, -17, 48, 34); g.restore();
        g.fillStyle = '#333333'; g.font = '800 34px sans-serif'; g.fillText(score + ' / ' + GOAL, W / 2, 36);
        if (!started) { g.font = '700 18px sans-serif'; g.fillText('Başlamak için dokun', W / 2, H / 2 + 70); }
      }
      api.scope.raf(function (now) {
        var dt = Math.min(0.033, (now - last) / 1000); last = now;
        if (!over && started) {
          t += dt; vy += 900 * dt; y += vy * dt; spawnT += dt;
          if (spawnT > 1.55) { spawnT = 0; addPipe(); }
          pipes.forEach(function (p) {
            p.x -= 150 * dt;
            if (!p.passed && p.x + 56 < 70) { p.passed = true; score++; WC.sound.pop(); if (score >= GOAL) { over = true; api.success(); } }
            if (90 + 14 > p.x - 2 && 90 - 14 < p.x + 58 && (y - 14 < p.gap - 78 || y + 14 > p.gap + 78)) { over = true; api.fail('Boruya çarptın!'); }
          });
          pipes = pipes.filter(function (p) { return p.x > -80; });
          if (y > H - 24 || y < -10) { over = true; api.fail(y < 0 ? 'Tavana çarptın!' : 'Yere düştün!'); }
        }
        draw();
      });
      root.appendChild(h('div', { class: 'mx-center' }, cv)); root.appendChild(actions('', h('span')));
    }
  };

  /* ---------- 49: Cat Detector Quiz ---------- */
  WC.levels[49] = {
    title: 'Cat Detector Quiz',
    mount: function (root, api) {
      var R = api.rand;
      var pool = [
        ['Do you have whiskers?', false], ['Can you hold a phone with your thumbs?', true], ['Do you always land on your feet?', false],
        ['Do you have nine lives?', false], ['Can you read this sentence?', true], ['Do you purr when you are happy?', false],
        ['Do you have a tail?', false], ['Do you wear clothes outside?', true], ['Can you open a door with a handle?', true],
        ['Are you a cat?', false]
      ];
      var qs = R.shuffle(pool).slice(0, 7), i = 0;
      var q = h('div', { class: 'mx-question' }), info = h('div', { class: 'mx-readout small' }), row = h('div', { class: 'mx-row big' });
      root.appendChild(info); root.appendChild(q); root.appendChild(row);
      api.setPrompt('Answer <span class="hl">honestly</span>', 'Evet / Hayır düğmelerinin yeri her soruda değişir. 7 soru, tek hata bile yok.');
      function show() {
        q.textContent = qs[i][0]; info.textContent = 'Soru ' + (i + 1) + ' / ' + qs.length; row.innerHTML = '';
        var btns = [['YES', true], ['NO', false]];
        if (R.chance(0.5)) btns.reverse();
        btns.forEach(function (b) {
          var el = h('button', { class: 'btn big ' + (b[1] ? 'primary' : ''), type: 'button', text: b[0] });
          el.style.marginLeft = R.int(0, 30) + 'px';
          el.addEventListener('click', function () {
            if (b[1] === qs[i][1]) { WC.sound.pop(); i++; if (i >= qs.length) api.success(); else show(); }
            else api.fail('Yanlış cevap! Bir kedi gibi konuşuyorsun.');
          });
          row.appendChild(el);
        });
      }
      show();
    }
  };

  /* ---------- 50: Final Final Boss ---------- */
  var UP = -Math.PI / 2, COLORS = ['#4aa3e0', '#7bc47f', '#e3b341', '#e0875a', '#f28b82', '#9aa5b1', '#6dd3c8'];
  function finalBay(cx, bw, R) {
    var by = 40, bh = 110;
    var bay = { x: cx - bw / 2, y: by, w: bw, h: bh, a: UP, tol: 5, lines: [[cx - bw / 2, by, cx - bw / 2, by + bh], [cx + bw / 2, by, cx + bw / 2, by + bh]] };
    var parked = [{ x: cx - bw, y: by + 55, a: UP, color: R.pick(COLORS) }, { x: cx + bw, y: by + 55, a: UP, color: R.pick(COLORS) }];
    var deco = [];
    for (var k = -4; k <= 4; k++) { var lx = cx + (k + 0.5) * bw; if (Math.abs(k + 0.5) < 0.6) continue; deco.push([lx, by, lx, by + bh]); }
    deco.push([cx - bw * 4.5, by + bh, cx + bw * 4.5, by + bh]);
    [-3, -2, 2, 3].forEach(function (k) { if (R.chance(0.7)) parked.push({ x: cx + k * bw, y: by + 55, a: UP, color: R.pick(COLORS) }); });
    return { bay: bay, parked: parked, deco: deco };
  }
  WC.levels[50] = {
    title: 'Final Final Boss',
    wide: true,
    mount: function (root, api) {
      api.setPrompt('<span class="hl">Final Final Boss:</span> two gates, traffic, tiny bay', 'İki dar geçit, trafik ve milimetrik park yeri. Bu gerçekten son.');
      var R = api.rand, v = finalBay(700, 66, R);
      new WC.Drive(root, api, {
        help: '<b>↑ ↓ ← →</b> veya <b>WASD</b> · <b>Boşluk</b> el freni · <b>R</b> başa al. Aynalar dahil hiçbir şey çizgiye değmemeli. Bunu bitirirsen sertifikan hazır.',
        start: { x: 70, y: 500, a: 0 },
        walls: [
          { x: 150, y: 12, w: 24, h: 408, kind: 'barrier' }, { x: 150, y: 508, w: 24, h: 40, kind: 'barrier' },
          { x: 330, y: 12, w: 24, h: 300, kind: 'barrier' }, { x: 330, y: 398, w: 24, h: 150, kind: 'barrier' }
        ],
        bay: v.bay, parked: v.parked, deco: v.deco,
        lanes: [
          { y: 225, dir: -1, speed: 100, count: 3, x0: 384 },
          { y: 285, dir: 1, speed: 105, count: 3, x0: 384 }
        ],
        paint: function (c, W, H) {
          c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(354, 195, W - 354, 120);
          c.strokeStyle = 'rgba(255, 214, 80, .75)'; c.lineWidth = 3; c.setLineDash([26, 22]);
          c.beginPath(); c.moveTo(384, 255); c.lineTo(W, 255); c.stroke(); c.setLineDash([]);
          c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '900 20px "Trebuchet MS", sans-serif'; c.textAlign = 'center';
          c.fillText('GATE 1', 162, 470); c.fillText('GATE 2', 342, 360);
        },
        successText: 'FİNAL TAMAM!'
      });
    }
  };
})();
