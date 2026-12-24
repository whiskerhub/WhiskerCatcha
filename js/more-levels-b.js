/* Bölüm 34–42: kural, kandırmaca, refleks ve bulmaca */
(function () {
  var WC = window.WC, U = WC.util, h = U.h, A = WC.art, M = WC.more;
  var verifyBtn = M.verifyBtn, actions = M.actions;

  /* ---------- 34: Upright Cat ---------- */
  WC.levels[34] = {
    title: 'Upright Cat',
    mount: function (root, api) {
      var R = api.rand, round = 0, ang = 0, seed = 1;
      api.setPrompt('Rotate the cat until it stands <span class="hl">upright</span>', 'Resmi sürükleyerek ya da düğmelerle döndür. 5 kedi var.');
      var img = h('img', { class: 'mx-rotimg', alt: 'Kedi', draggable: 'false' });
      var stage = h('div', { class: 'mx-rotstage' }, img);
      var label = h('div', { class: 'mx-readout small', text: '' });
      function paint() { img.style.transform = 'rotate(' + ang + 'deg)'; }
      function next() {
        seed = Math.floor(R.next() * 1e6) + 1;
        img.src = A.toURL(A.catFull(seed, null, R.chance(0.5)));
        ang = R.pick([-1, 1]) * R.int(45, 160);
        label.textContent = 'Kedi ' + (round + 1) + ' / 5';
        paint();
      }
      var start = null;
      function angleOf(e) { var r = stage.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; }
      stage.addEventListener('pointerdown', function (e) { try { stage.setPointerCapture(e.pointerId); } catch (x) { /* yoksay */ } start = { a: angleOf(e), base: ang }; });
      stage.addEventListener('pointermove', function (e) { if (!start) return; ang = start.base + (angleOf(e) - start.a); paint(); });
      var end = function () { start = null; };
      stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
      var row = h('div', { class: 'mx-row' });
      [['−45°', -45], ['−5°', -5], ['+5°', 5], ['+45°', 45]].forEach(function (b) {
        var bt = h('button', { class: 'btn small', type: 'button', text: b[0] });
        bt.addEventListener('click', function () { ang += b[1]; paint(); WC.sound.click(); });
        row.appendChild(bt);
      });
      var verify = verifyBtn();
      verify.addEventListener('click', function () {
        var a = ((ang % 360) + 540) % 360 - 180;
        if (Math.abs(a) <= 4) { round++; if (round >= 5) api.success(); else { api.toast('Doğru! Sıradaki…', 'good'); next(); } }
        else api.mistake('Kedi hâlâ eğik (' + Math.round(a) + '°).');
      });
      root.appendChild(label); root.appendChild(stage); root.appendChild(row); root.appendChild(actions('', verify));
      next();
    }
  };

  /* ---------- 35: Fake Close Buttons ---------- */
  WC.levels[35] = {
    title: 'Fake Close Buttons',
    mount: function (root, api) {
      api.setPrompt('Close <span class="hl">all</span> the pop-ups', 'Kırmızı ve yeşil düğmeler tuzak. Gerçek kapatma tuşu küçük ve gri.');
      var R = api.rand, desk = h('div', { class: 'mx-desk' });
      var titles = ['YOU WON AN IPHONE!', 'HOT CATS NEAR YOU', 'Your litter box is infected!', 'Free tuna (limited)', 'Download more whiskers', 'Congratulations, 1,000,000th visitor', 'Speed up your cat 300%', 'Singles in your area: mice'];
      var open = 0, spawned = 0, MAXS = 24;
      var verify = verifyBtn(); verify.disabled = true;
      function spawn() {
        if (spawned >= MAXS) return;
        spawned++; open++;
        var p = h('div', { class: 'mx-pop', style: { left: R.range(0, 42) + '%', top: R.range(0, 150) + 'px', zIndex: String(10 + spawned) } });
        var fake1 = h('button', { class: 'mx-popx', type: 'button', text: '✕' });
        var fake2 = h('button', { class: 'mx-popok', type: 'button', text: 'CLAIM NOW' });
        var real = h('button', { class: 'mx-real', type: 'button', text: '×', title: 'close' });
        [fake1, fake2].forEach(function (f) { f.addEventListener('click', function () { WC.sound.fail(); api.toast('Tuzak! Yeni pencere açıldı.', 'bad'); spawn(); }); });
        real.addEventListener('click', function () { WC.sound.pop(); p.remove(); open--; if (open <= 0) { verify.disabled = false; api.toast('Hepsi kapandı!', 'good'); } });
        p.appendChild(h('div', { class: 'mx-poptitle', text: titles[spawned % titles.length] }));
        p.appendChild(h('div', { class: 'mx-popbody', text: R.pick(['FREE', '%90', 'WIN', 'HOT', '1000000']) }));
        p.appendChild(fake1); p.appendChild(fake2); p.appendChild(real);
        desk.appendChild(p);
      }
      for (var i = 0; i < 9; i++) spawn();
      verify.addEventListener('click', function () { api.success(); });
      root.appendChild(desk); root.appendChild(actions('Tüm pencereler kapanınca Verify açılır.', verify));
    }
  };

  /* ---------- 36: Password Rules ---------- */
  WC.levels[36] = {
    title: 'Password Rules',
    mount: function (root, api) {
      api.setPrompt('Create a <span class="hl">password</span>', 'Kurallar sırayla açılır. Hepsi aynı anda sağlanmalı.');
      function prime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
      var rules = [
        ['At least 10 characters', function (p) { return p.length >= 10; }],
        ['Contains an uppercase letter', function (p) { return /[A-Z]/.test(p); }],
        ['Contains a number', function (p) { return /\d/.test(p); }],
        ['Contains the word "meow"', function (p) { return /meow/i.test(p); }],
        ['Contains the current hour (0-23)', function (p) { return p.indexOf(String(new Date().getHours())) >= 0; }],
        ['Contains a month in English', function (p) { return /january|february|march|april|may|june|july|august|september|october|november|december/i.test(p); }],
        ['Contains a Roman numeral X', function (p) { return /X/.test(p); }],
        ['All digits must add up to 25', function (p) { var s = 0; (p.match(/\d/g) || []).forEach(function (d) { s += +d; }); return s === 25; }],
        ['Must end with "!"', function (p) { return /!$/.test(p); }],
        ['Must not contain the letter "q"', function (p) { return !/q/i.test(p); }],
        ['Length must be a prime number', function (p) { return prime(Array.from(p).length); }]
      ];
      var input = h('input', { class: 'text-input plain', type: 'text', autocomplete: 'off', spellcheck: 'false', placeholder: 'password' });
      var list = h('ul', { class: 'mx-rules' });
      var verify = verifyBtn();
      function update() {
        var p = input.value, shown = 0, all = true;
        list.innerHTML = '';
        for (var i = 0; i < rules.length; i++) {
          var ok = rules[i][1](p);
          list.appendChild(h('li', { class: ok ? 'ok' : 'bad', text: (ok ? '✓ ' : '✗ ') + rules[i][0] }));
          if (!ok) { all = false; break; }
          shown++;
        }
        list.dataset.all = all ? '1' : '0';
      }
      input.addEventListener('input', update);
      verify.addEventListener('click', function () {
        update(); if (list.dataset.all === '1') api.success(); else api.mistake('Bütün kurallar sağlanmıyor.');
      });
      root.appendChild(input); root.appendChild(list); root.appendChild(actions('', verify));
      update();
    }
  };

  /* ---------- 37: Wait for Green ---------- */
  WC.levels[37] = {
    title: 'Wait for Green',
    mount: function (root, api) {
      var R = api.rand, done = 0, state = 'idle', t0 = 0, timer = null;
      api.setPrompt('Click only when the light turns <span class="hl">green</span>', 'Mavi, sarı ve turuncu tuzak. Yeşilde 0,5 saniyen var. 5 tur.');
      var light = h('button', { class: 'mx-light', type: 'button', text: 'START' });
      var info = h('div', { class: 'mx-readout small', text: '0 / 5' });
      function setC(c, txt) { light.style.background = c; light.textContent = txt || ''; }
      function arm() {
        state = 'wait'; setC('#e5484d', 'WAIT');
        var steps = R.int(1, 3), t = 0;
        function seq(i) {
          if (i >= steps) { var d = R.range(1200, 3600); timer = api.scope.timeout(function () { state = 'go'; t0 = performance.now(); setC('#2e9e5b', 'CLICK!'); timer = api.scope.timeout(function () { if (state === 'go') { state = 'idle'; setC('#9aa0b4', 'TOO SLOW'); api.mistake('Çok yavaş! Baştan.'); done = 0; info.textContent = '0 / 5'; } }, 550); }, d); return; }
          timer = api.scope.timeout(function () { state = 'decoy'; setC(R.pick(['#4aa3e0', '#e3b341', '#f08a3c']), '…'); timer = api.scope.timeout(function () { state = 'wait'; setC('#e5484d', 'WAIT'); seq(i + 1); }, R.range(350, 800)); }, R.range(700, 1600));
        }
        seq(0);
      }
      light.addEventListener('click', function () {
        if (state === 'idle') { arm(); return; }
        if (state === 'go') {
          state = 'idle'; done++; info.textContent = done + ' / 5'; WC.sound.pop();
          if (done >= 5) { setC('#2e9e5b', '✓'); api.success(); } else { setC('#9aa0b4', 'NEXT'); }
        } else if (state === 'wait' || state === 'decoy') {
          state = 'idle'; done = 0; info.textContent = '0 / 5'; setC('#9aa0b4', 'TOO EARLY'); api.mistake('Çok erken! Baştan başla.');
        }
      });
      setC('#9aa0b4', 'START');
      root.appendChild(h('div', { class: 'mx-center' }, light, info));
    }
  };

  /* ---------- 38: Exactly 17 Clicks ---------- */
  WC.levels[38] = {
    title: 'Exactly 34 Clicks',
    mount: function (root, api) {
      api.setPrompt('Click the cat <span class="hl">exactly 34 times</span>', 'Sayaç yok. Sonunda Done\'a bas. Yanlış sayıda tıkladıysan kaç olduğunu söylerim.');
      var R = api.rand, n = 0, area = h('div', { class: 'mx-runarea short' });
      var cat = h('button', { class: 'mx-clickcat', type: 'button' }, h('img', { src: A.toURL(A.catHead(5)), alt: 'Kedi', draggable: 'false' }));
      cat.addEventListener('click', function () {
        n++; WC.sound.click();
        var w = Math.max(10, area.clientWidth - 70), hh = Math.max(10, area.clientHeight - 70);
        cat.style.left = R.range(0, w) + 'px'; cat.style.top = R.range(0, hh) + 'px';
      });
      var done = verifyBtn('Done');
      done.addEventListener('click', function () {
        if (n === 34) api.success();
        else { var c = n; n = 0; api.mistake('Sen ' + c + ' kez tıkladın. Sayaç sıfırlandı.'); }
      });
      area.appendChild(cat); cat.style.left = '40%'; cat.style.top = '40%';
      root.appendChild(area); root.appendChild(actions('', done));
    }
  };

  /* ---------- 39: Mouse Maze ---------- */
  WC.levels[39] = {
    title: 'Mouse Maze',
    mount: function (root, api) {
      api.setPrompt('Guide the cat to the <span class="hl">red square</span>', 'Parmağını / farenin tuşunu basılı tutarak yürü. Duvara değersen baştan başlarsın.');
      var R = api.rand, N = 21, g = [], i, j;
      for (i = 0; i < N * N; i++) g.push(1);
      function carve(x, y) {
        g[y * N + x] = 0;
        R.shuffle([[2, 0], [-2, 0], [0, 2], [0, -2]]).forEach(function (d) {
          var nx = x + d[0], ny = y + d[1];
          if (nx > 0 && ny > 0 && nx < N - 1 && ny < N - 1 && g[ny * N + nx] === 1) { g[y * N + x + (d[0] / 2) + (d[1] / 2) * N] = 0; carve(nx, ny); }
        });
      }
      carve(1, 1);
      var grid = h('div', { class: 'mx-maze', style: { gridTemplateColumns: 'repeat(' + N + ',1fr)' } }), cells = [];
      for (i = 0; i < N * N; i++) { var c = h('div', { class: g[i] ? 'w' : 'p' }); cells.push(c); grid.appendChild(c); }
      var S = 1 * N + 1, E = (N - 2) * N + (N - 2);
      cells[S].appendChild(h('img', { src: A.toURL(A.catHead(5)), alt: '', draggable: 'false' })); cells[S].classList.add('start'); cells[E].classList.add('goal');
      var active = false, at = S;
      function reset(msg) { active = false; cells.forEach(function (c) { c.classList.remove('trail'); }); if (msg) api.mistake(msg); }
      function cellAt(e) {
        var el = document.elementFromPoint(e.clientX, e.clientY);
        if (el && el.tagName === 'IMG') el = el.parentNode;
        return el && el.parentNode === grid ? cells.indexOf(el) : -1;
      }
      grid.addEventListener('pointerdown', function (e) {
        e.preventDefault(); try { grid.setPointerCapture(e.pointerId); } catch (x) { /* yoksay */ }
        var k = cellAt(e);
        if (k === S) { active = true; at = S; cells[S].classList.add('trail'); } else api.toast('Kediyi başlangıçtan tut.', 'bad');
      });
      grid.addEventListener('pointermove', function (e) {
        if (!active) return;
        var k = cellAt(e);
        if (k < 0) { reset('Labirentten çıktın! Baştan.'); return; }
        if (k === at) return;
        if (Math.abs(k % N - at % N) + Math.abs(Math.floor(k / N) - Math.floor(at / N)) !== 1) { reset('Kare atladın! Yavaş ilerle.'); return; }
        at = k;
        if (g[k] === 1) { reset('Duvara değdin! Baştan.'); return; }
        cells[k].classList.add('trail');
        if (k === E) { active = false; api.success(); }
      });
      var stop = function () { if (active) reset(); };
      grid.addEventListener('pointerup', stop); grid.addEventListener('pointercancel', stop);
      root.appendChild(grid); root.appendChild(actions('Bırakırsan da baştan.', h('span')));
    }
  };

  /* ---------- 40: Spot the Differences ---------- */
  WC.levels[40] = {
    title: 'Spot the Differences',
    mount: function (root, api) {
      api.setPrompt('Find the <span class="hl">5 differences</span>', 'Alttaki resimde farklı olan 5 kareye tıkla. Yanlış tıklamalar hata sayılır.');
      var R = api.rand, pairs = [['O', '0'], ['I', 'l'], ['B', '8'], ['S', '5'], ['Z', '2'], ['rn', 'm'], ['cl', 'd'], ['vv', 'w'], ['G', '6']];
      var fill = ['K', 'R', 'A', 'T', 'E', 'H', 'N', 'P', 'X', 'F', 'Y', 'U'];
      var COLS = 8, ROWS = 7, N = COLS * ROWS, diffIdx = R.shuffle(Array.from({ length: N }, function (_, i) { return i; })).slice(0, 5);
      var dp = R.shuffle(pairs).slice(0, 5), top = [], bot = [];
      for (var i = 0; i < N; i++) { var e = R.pick(fill); top.push(e); bot.push(e); }
      diffIdx.forEach(function (idx, k) { top[idx] = dp[k][0]; bot[idx] = dp[k][1]; });
      var found = 0, info = h('div', { class: 'mx-readout small', text: 'Bulunan: 0 / 5' });
      function mk(arr, click) {
        var gr = h('div', { class: 'mx-spot', style: { gridTemplateColumns: 'repeat(' + COLS + ',1fr)' } });
        arr.forEach(function (e, idx) { var c = h('button', { class: 'c', type: 'button', text: e }); if (click) c.addEventListener('click', function () { click(idx, c); }); else c.tabIndex = -1; gr.appendChild(c); });
        return gr;
      }
      var lower = mk(bot, function (idx, c) {
        if (c.classList.contains('hit')) return;
        if (diffIdx.indexOf(idx) >= 0) { c.classList.add('hit'); found++; info.textContent = 'Bulunan: ' + found + ' / 5'; WC.sound.pop(); if (found >= 5) api.success(); }
        else { c.classList.add('miss'); api.mistake('Burada fark yok.'); api.scope.timeout(function () { c.classList.remove('miss'); }, 500); }
      });
      root.appendChild(info); root.appendChild(mk(top)); root.appendChild(h('div', { class: 'mx-sep' })); root.appendChild(lower);
    }
  };

  /* ---------- 41: Cat Simon ---------- */
  WC.levels[41] = {
    title: 'Cat Simon',
    mount: function (root, api) {
      var R = api.rand, GOAL = 9, seq = [], pos = 0, accept = false, busy = false;
      api.setPrompt('Repeat the <span class="hl">cat sequence</span>', GOAL + ' adıma kadar sırayı tekrar et. Her turda yeni adım eklenir.');
      var info = h('div', { class: 'mx-readout small', text: 'Başlamak için Start' });
      var pads = [], cols = ['#e5484d', '#2e9e5b', '#4a90e2', '#e3b341', '#f08a3c', '#2bb3b3', '#8a5a30', '#d6548a', '#666666'];
      var grid = h('div', { class: 'mx-simon nine' });
      cols.forEach(function (col, i) {
        var b = h('button', { class: 'pad', type: 'button', 'aria-label': 'Renk ' + (i + 1), style: { background: col } });
        b.addEventListener('click', function () { if (accept) press(i); });
        pads.push(b); grid.appendChild(b);
      });
      function flash(i, ms) { pads[i].classList.add('lit'); WC.sound.pop(); api.scope.timeout(function () { pads[i].classList.remove('lit'); }, ms || 350); }
      function play() {
        busy = true; accept = false; info.textContent = 'Dikkatle izle… (' + seq.length + ')';
        seq.forEach(function (s, k) { api.scope.timeout(function () { flash(s, 400); }, 700 + k * 650); });
        api.scope.timeout(function () { accept = true; busy = false; pos = 0; info.textContent = 'Sıra sende!'; }, 700 + seq.length * 650);
      }
      function press(i) {
        flash(i, 200);
        if (i !== seq[pos]) { accept = false; api.fail('Yanlış sıra!'); return; }
        pos++;
        if (pos === seq.length) {
          accept = false;
          if (seq.length >= GOAL) { api.success(); return; }
          seq.push(R.int(0, 8)); api.scope.timeout(play, 700);
        }
      }
      var start = h('button', { class: 'btn primary', type: 'button', text: 'Start' });
      start.addEventListener('click', function () { if (busy || seq.length) return; seq.push(R.int(0, 8), R.int(0, 8), R.int(0, 8)); play(); start.disabled = true; });
      root.appendChild(info); root.appendChild(grid); root.appendChild(actions('', start));
    }
  };

  /* ---------- 42: Sliding Cat Puzzle ---------- */
  WC.levels[42] = {
    title: 'Sliding Cat Puzzle',
    mount: function (root, api) {
      api.setPrompt('Put the picture back <span class="hl">together</span>', 'Boşluğun yanındaki kareye tıkla, kayar. ');
      var R = api.rand, N = 3, sc = A.bigCatScene(Math.floor(R.next() * 1e6) + 1);
      var url = A.toURL(sc.svg), order = [], i;
      for (i = 0; i < N * N; i++) order.push(i);
      var empty = N * N - 1;
      function neighbors(e) { var r = Math.floor(e / N), c = e % N, o = []; if (r > 0) o.push(e - N); if (r < N - 1) o.push(e + N); if (c > 0) o.push(e - 1); if (c < N - 1) o.push(e + 1); return o; }
      var last = -1;
      for (i = 0; i < 160; i++) {
        var nb = neighbors(empty).filter(function (x) { return x !== last; }), m = R.pick(nb);
        order[empty] = order[m]; order[m] = N * N - 1; last = empty; empty = m;
      }
      var grid = h('div', { class: 'mx-slide' }), tiles = [];
      function solved() { return order.every(function (v, k) { return v === k; }); }
      function render() {
        grid.innerHTML = '';
        order.forEach(function (v, k) {
          if (v === N * N - 1) { grid.appendChild(h('div', { class: 'e' })); return; }
          var t = h('button', { class: 't', type: 'button', style: { backgroundImage: 'url("' + url + '")', backgroundSize: (N * 100) + '% ' + (N * 100) + '%', backgroundPosition: (v % N) * 100 / (N - 1) + '% ' + Math.floor(v / N) * 100 / (N - 1) + '%' } }, null);
          t.addEventListener('click', function () {
            var e = order.indexOf(N * N - 1);
            if (neighbors(e).indexOf(k) < 0) return;
            order[e] = order[k]; order[k] = N * N - 1; WC.sound.click(); render();
            if (solved()) { grid.classList.add('done'); api.success(); }
          });
          grid.appendChild(t);
        });
      }
      render();
      root.appendChild(grid); root.appendChild(actions('', h('span')));
    }
  };
})();
