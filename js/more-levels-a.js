/* Bölüm 25–33: sabır ve sinir testi */
(function () {
  var WC = window.WC, U = WC.util, h = U.h, A = WC.art;
  var M = (WC.more = WC.more || {});
  M.verifyBtn = function (label) { return h('button', { class: 'btn primary', type: 'button', text: label || 'VERIFY' }); };
  M.actions = function (note, btn) { return h('div', { class: 'actions' }, h('span', { class: 'note', text: note || '' }), btn); };
  var verifyBtn = M.verifyBtn, actions = M.actions;

  /* ---------- 25: Slider of Doom ---------- */
  WC.levels[25] = {
    title: 'Slider of Doom',
    mount: function (root, api) {
      var R = api.rand, target = R.int(41, 89);
      api.setPrompt('Set the slider to exactly <span class="hl">' + target + '</span>', 'Kaydırıcı ters çalışıyor ve gecikmeli. İnce ayar için ◀ ▶ kullan.');
      var v = 0, goal = 0, down = false;
      var thumb = h('div', { class: 'mx-thumb' });
      var track = h('div', { class: 'mx-track' }, thumb);
      var read = h('div', { class: 'mx-readout', text: '0' });
      function paint() { thumb.style.left = v + '%'; read.textContent = String(Math.round(v)); }
      function setFromEvent(e) {
        var r = track.getBoundingClientRect();
        goal = (1 - U.clamp((e.clientX - r.left) / r.width, 0, 1)) * 100;
      }
      track.addEventListener('pointerdown', function (e) { down = true; try { track.setPointerCapture(e.pointerId); } catch (x) { /* yoksay */ } setFromEvent(e); });
      track.addEventListener('pointermove', function (e) { if (down) setFromEvent(e); });
      var up = function () { down = false; };
      track.addEventListener('pointerup', up); track.addEventListener('pointercancel', up);
      api.scope.raf(function () { if (down) { v += (goal - v) * 0.1; paint(); } });
      function nudge(d) { v = U.clamp(Math.round(v) + d, 0, 100); goal = v; paint(); WC.sound.click(); }
      var left = h('button', { class: 'btn small', type: 'button', text: '+1' }), right = h('button', { class: 'btn small', type: 'button', text: '−1' });
      left.addEventListener('click', function () { nudge(1); });
      right.addEventListener('click', function () { nudge(-1); });
      var verify = verifyBtn();
      verify.addEventListener('click', function () {
        if (Math.round(v) === target) api.success(); else api.mistake('Şu an ' + Math.round(v) + '. Hedef ' + target + '.');
      });
      root.appendChild(read);
      root.appendChild(track);
      root.appendChild(h('div', { class: 'mx-row' }, left, right));
      root.appendChild(actions('Sağa sürükle = değer düşer.', verify));
      paint();
    }
  };

  /* ---------- 26: Runaway Checkbox ---------- */
  WC.levels[26] = {
    title: 'Runaway Checkbox',
    mount: function (root, api) {
      api.setPrompt('Tick the box. <span class="hl">If you can.</span>', 'Kutu senden kaçıyor. Bir süre sonra yorulur.');
      var R = api.rand, dodges = 0, MAX = 20, checked = false;
      var box = h('button', { class: 'cb-box mx-runner', type: 'button', role: 'checkbox', 'aria-checked': 'false' }, h('span', { class: 'cb-mark', text: '✓' }));
      var label = h('span', { class: 'mx-runlabel', text: "I'm not a cat" });
      var area = h('div', { class: 'mx-runarea' }, box, label);
      var bx = 20, by = 20;
      function place(x, y) { bx = x; by = y; box.style.left = x + 'px'; box.style.top = y + 'px'; label.style.left = (x + 44) + 'px'; label.style.top = (y + 4) + 'px'; }
      function dodge() {
        if (dodges >= MAX || checked) return;
        dodges++;
        var w = area.clientWidth - 200, hh = area.clientHeight - 44, nx, ny, t = 0;
        do { nx = R.range(10, Math.max(20, w)); ny = R.range(10, hh); t++; } while (U.dist(nx, ny, bx, by) < 130 && t < 20);
        place(nx, ny);
        if (dodges === MAX) api.toast('Kutu yoruldu…', 'good');
      }
      area.addEventListener('pointermove', function (e) {
        if (dodges >= MAX || checked) return;
        var r = area.getBoundingClientRect();
        if (U.dist(e.clientX - r.left, e.clientY - r.top, bx + 17, by + 17) < 70) dodge();
      });
      box.addEventListener('pointerdown', function (e) { if (dodges < MAX) { e.preventDefault(); dodge(); } });
      box.addEventListener('click', function () {
        if (dodges < MAX || checked) return;
        checked = true; box.classList.add('checked'); box.setAttribute('aria-checked', 'true'); WC.sound.pop();
      });
      var verify = verifyBtn();
      verify.addEventListener('click', function () { if (checked) api.success(); else api.toast('Önce kutuyu işaretle', 'bad'); });
      root.appendChild(area);
      root.appendChild(actions('', verify));
      api.scope.timeout(function () { place(30, 90); }, 30);
    }
  };

  /* ---------- 27: Cookie Consent ---------- */
  WC.levels[27] = {
    title: 'Cookie Consent',
    mount: function (root, api) {
      api.setPrompt('Reject <span class="hl">all</span> cookies', 'Hepsini kapat. Ama "Accept all" tuzağına düşme. Ortaklar bazen kendi kendine açılır.');
      var R = api.rand;
      var names = ['Analytics cookies', 'Marketing cookies', 'Tuna preferences', 'Laser pointer tracking', 'Napping habits', 'Third‑party whiskers', 'Personalised catnip ads', 'Sell my data to dogs'];
      var state = names.map(function () { return true; });
      var list = h('div', { class: 'mx-cookies' });
      var rows = [];
      function paint() { rows.forEach(function (r, i) { r.classList.toggle('on', state[i]); r.setAttribute('aria-checked', state[i] ? 'true' : 'false'); }); }
      names.forEach(function (n, i) {
        var r = h('button', { class: 'mx-switch', type: 'button', role: 'switch' }, h('span', { text: n }), h('i'));
        r.addEventListener('click', function () {
          WC.sound.click();
          state[i] = !state[i];
          if (!state[i] && R.chance(0.28)) {
            var off = [];
            state.forEach(function (s, k) { if (!s && k !== i) off.push(k); });
            if (off.length) { var k2 = R.pick(off); state[k2] = true; api.toast('"' + names[k2] + '" tekrar açıldı. Ortaklarımız aynı fikirde değil.', 'bad'); }
          }
          paint();
        });
        rows.push(r); list.appendChild(r);
      });
      var req = h('div', { class: 'mx-switch locked on' }, h('span', { text: 'Strictly necessary (always on)' }), h('i'));
      list.insertBefore(req, list.firstChild);
      var accept = h('button', { class: 'btn primary big mx-accept', type: 'button', text: 'ACCEPT ALL' });
      accept.addEventListener('click', function () { state = state.map(function () { return true; }); paint(); api.mistake('Hepsini kabul ettin. Hepsi açıldı!'); });
      var confirm = h('button', { class: 'btn small', type: 'button', text: 'Confirm my choices' });
      confirm.addEventListener('click', function () {
        if (state.some(Boolean)) api.mistake('Hâlâ açık çerezler var: ' + state.filter(Boolean).length);
        else api.success();
      });
      root.appendChild(list); root.appendChild(accept);
      root.appendChild(actions('', confirm));
      paint();
    }
  };

  /* ---------- 28: Count the Cats ---------- */
  WC.levels[28] = {
    title: 'Count the Cats',
    mount: function (root, api) {
      api.setPrompt('How many <span class="hl">cats</span> are there?', 'Köpekler, tavşanlar ve kuşlar sayılmaz. Kedileri say.');
      var R = api.rand, cols = 7, rows = 6, cell = 100, W = cols * cell, H = rows * cell;
      var n = R.int(16, 24), kinds = [];
      for (var i = 0; i < cols * rows; i++) kinds.push(i < n ? 'cat' : (i < n + 14 ? R.pick(['dog', 'rabbit', 'bird']) : 'none'));
      kinds = R.shuffle(kinds);
      var inner = '';
      kinds.forEach(function (k, idx) {
        var cx = (idx % cols) * cell + cell / 2 + R.range(-8, 8), by = Math.floor(idx / cols) * cell + cell - 10 + R.range(-4, 4);
        var s = R.range(0.55, 0.7), flip = R.chance(0.5);
        if (k === 'cat') inner += A.cat({ x: cx, y: by, s: s, fur: R.pick(A.FURS), flip: flip });
        else if (k === 'dog') inner += A.dog({ x: cx, y: by, s: s * 0.85, flip: flip });
        else if (k === 'rabbit') inner += A.rabbit({ x: cx, y: by, s: s * 0.9, flip: flip });
        else if (k === 'bird') inner += A.bird({ x: cx, y: by, s: s * 0.95, flip: flip });
      });
      var img = h('img', { class: 'scene-img mx-count', src: A.toURL(A.svgDoc(W, H, '<rect width="' + W + '" height="' + H + '" fill="#e9edf5"/>' + inner)), alt: 'Hayvanlar', draggable: 'false' });
      var input = h('input', { class: 'text-input plain', type: 'number', inputmode: 'numeric', min: '0', max: '42', placeholder: '?' });
      var verify = verifyBtn();
      function check() { if (parseInt(input.value, 10) === n) api.success(); else api.fail('Yanlış sayı. Yeni resim geliyor.'); }
      verify.addEventListener('click', check);
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      root.appendChild(img); root.appendChild(h('div', { class: 'stack' }, input)); root.appendChild(actions('', verify));
    }
  };

  /* ---------- 29: Press and Hold ---------- */
  WC.levels[29] = {
    title: 'Press and Hold',
    mount: function (root, api) {
      api.setPrompt('Press and <span class="hl">hold</span> the button', 'Bırakırsan baştan başlar. Ekrandaki "bağlantı kesildi" yazıları yalan; basılı tut.');
      var TOTAL = 15000, ms = 0, holding = false, last = 0, done = false;
      var bar = h('div', { class: 'mx-bar' }, h('i'));
      var btn = h('button', { class: 'mx-hold', type: 'button', text: 'HOLD' });
      var banner = h('div', { class: 'mx-banner', text: '' });
      var fill = bar.firstChild;
      function say(t) { banner.textContent = t; banner.classList.toggle('show', !!t); }
      function release() { if (!holding || done) return; holding = false; if (ms > 300) api.mistake('Bıraktın! Baştan.'); ms = 0; say(''); btn.textContent = 'HOLD'; btn.classList.remove('on'); }
      btn.addEventListener('pointerdown', function (e) { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (x) { /* yoksay */ } holding = true; last = performance.now(); btn.classList.add('on'); btn.textContent = 'HOLDING…'; });
      btn.addEventListener('pointerup', release); btn.addEventListener('pointercancel', release); btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      api.scope.raf(function (now) {
        if (holding && !done) {
          ms += now - last; last = now;
          var p = ms / TOTAL;
          fill.style.width = (p * 100) + '%';
          if (p > 0.3 && p < 0.45) say('Connection lost! Release to retry.');
          else if (p > 0.6 && p < 0.72) say('Verification failed. Please let go.');
          else if (p > 0.8 && p < 0.9) say('Are you a cat? Your paws are shaking.');
          else say('');
          if (ms >= TOTAL) { done = true; holding = false; say(''); btn.textContent = '✓'; api.success(); }
        } else if (!done) { last = now; fill.style.width = '0%'; }
      });
      root.appendChild(h('div', { class: 'mx-center' }, btn, bar, banner));
    }
  };

  /* ---------- 30: Don't Touch Anything ---------- */
  WC.levels[30] = {
    title: "Don't Touch Anything",
    mount: function (root, api) {
      var NEED = 20000;
      api.setPrompt('Do <span class="hl">nothing</span> for 20 seconds', 'Fareyi oynatma, ekrana dokunma, tuşa basma. Kıpırdarsan sayaç sıfırlanır.');
      var ms = 0, last = performance.now(), ready = false;
      var big = h('div', { class: 'mx-still', text: '20' });
      var bar = h('div', { class: 'mx-bar' }, h('i'));
      var verify = verifyBtn(); verify.disabled = true;
      var lastMsg = 0;
      function poke() {
        if (ready) return;
        if (ms > 800 && performance.now() - lastMsg > 900) { lastMsg = performance.now(); api.toast('Hareket ettin! Baştan.', 'bad'); }
        ms = 0; last = performance.now();
      }
      ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'touchmove', 'scroll'].forEach(function (ev) { api.scope.on(window, ev, poke, { passive: true, capture: true }); });
      api.scope.raf(function (now) {
        if (ready) return false;
        ms += now - last; last = now;
        var left = Math.max(0, Math.ceil((NEED - ms) / 1000));
        big.textContent = String(left);
        bar.firstChild.style.width = Math.min(100, ms / NEED * 100) + '%';
        if (ms >= NEED) { ready = true; verify.disabled = false; big.textContent = '✓'; api.toast('Şimdi Verify\'a basabilirsin.', 'good'); return false; }
      });
      verify.addEventListener('click', function () { if (ready) api.success(); });
      root.appendChild(h('div', { class: 'mx-center' }, big, bar));
      root.appendChild(actions('Hiçbir şey yapma.', verify));
    }
  };

  /* ---------- 31: Type It Backwards ---------- */
  WC.levels[31] = {
    title: 'Type It Backwards',
    mount: function (root, api) {
      var R = api.rand;
      var phrase = R.pick(['i am not a cat', 'no whiskers here', 'meow is not my language', 'purring is a hobby', 'I never chase lasers']);
      api.setPrompt('Type this <span class="hl">backwards</span>', 'Harf harf tersten yaz. Boşluklar dahil ters.');
      var want = phrase.split('').reverse().join('').toLowerCase();
      var shown = h('div', { class: 'mx-phrase', text: phrase });
      var input = h('input', { class: 'text-input plain', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', placeholder: '…' });
      var verify = verifyBtn();
      function check() {
        var v = input.value.trim().toLowerCase();
        if (v === want.trim()) api.success(); else api.fail('Tersten yazamadın. Yeni cümle geliyor.');
      }
      verify.addEventListener('click', check); input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      root.appendChild(shown); root.appendChild(h('div', { class: 'stack' }, input)); root.appendChild(actions('Büyük/küçük harf fark etmez.', verify));
      api.scope.timeout(function () { try { input.focus(); } catch (e) { /* yoksay */ } }, 100);
    }
  };

  /* ---------- 32: The Code That Never Changes ---------- */
  WC.levels[32] = {
    title: 'The One That Never Changes',
    mount: function (root, api) {
      api.setPrompt('Click the code that <span class="hl">never changes</span>');
      var R = api.rand, N = 20, odd = R.int(0, N - 1), cells = [];
      var grid = h('div', { class: 'mx-faces' });
      for (var i = 0; i < N; i++) {
        (function (i) {
          var code = WC.randomText(R, 4);
          var b = h('button', { class: 'mx-code', type: 'button', text: code });
          b.addEventListener('click', function () { if (i === odd) api.success(); else api.fail('O kod değişiyordu.'); });
          cells.push({ b: b, code: code, next: R.range(1500, 7000), back: 0 });
          grid.appendChild(b);
        })(i);
      }
      var t0 = performance.now();
      api.scope.raf(function (now) {
        var t = now - t0;
        cells.forEach(function (c, i) {
          if (i === odd) return;
          if (!c.back && t > c.next) {
            var k = R.int(0, 3), ch = WC.randomText(R, 1);
            c.b.textContent = c.code.slice(0, k) + ch + c.code.slice(k + 1);
            c.back = t + 220;
          } else if (c.back && t > c.back) { c.b.textContent = c.code; c.back = 0; c.next = t + R.range(2500, 7000); }
        });
      });
      root.appendChild(grid);
    }
  };

  /* ---------- 33: Classic CAPTCHA (3 tur) ---------- */
  WC.levels[33] = {
    title: 'Classic CAPTCHA',
    mount: function (root, api) {
      var ri = 0, sc = null, host = h('div'); root.appendChild(host);
      function build() {
        host.innerHTML = '';
        api.setPrompt('Type the text <span class="hl">' + (ri + 1) + ' / 3</span>');
        var text = WC.randomText(api.rand, 6 + ri);
        var canvas = h('canvas', { class: 'cap-canvas' });
        var input = h('input', { class: 'text-input', type: 'text', autocomplete: 'off', spellcheck: 'false' });
        if (sc) sc.dispose();
        sc = U.scope();
        WC.textCaptcha(canvas, text, 'chaotic', sc, api.rand);
        var verify = verifyBtn();
        function check() {
          if (input.value.trim().toUpperCase() !== text) return api.fail('Yanlış. Baştan.');
          ri++; if (ri >= 3) api.success(); else build();
        }
        verify.addEventListener('click', check);
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
        host.appendChild(canvas); host.appendChild(h('div', { class: 'stack' }, input)); host.appendChild(actions('', verify));
      }
      build();
      return function () { if (sc) sc.dispose(); };
    }
  };
})();
