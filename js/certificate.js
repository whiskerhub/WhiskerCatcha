/* "You are NOT a cat" sertifikası: isim gir, canvas'a çiz, PNG olarak indir. */
(function () {
  var WC = (window.WC = window.WC || { levels: {} });
  var W = 1600, H = 1130;
  var certNo = '';

  function $(id) { return document.getElementById(id); }

  function makeNo() {
    var c = 'ABCDEFGHJKLMNPRTUVWXY346789', s = 'WC-';
    for (var i = 0; i < 8; i++) { s += c.charAt(Math.floor(Math.random() * c.length)); if (i === 3) s += '-'; }
    return s;
  }

  function fitText(g, text, maxW, size, weight, family) {
    var s = size;
    do { g.font = weight + ' ' + s + 'px ' + family; s -= 2; } while (g.measureText(text).width > maxW && s > 24);
  }

  function star(g, cx, cy, r1, r2, n) {
    g.beginPath();
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 ? r1 : r2, a = Math.PI * i / n - Math.PI / 2;
      g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.closePath();
  }

  function corner(g, x, y, sx, sy) {
    g.save(); g.translate(x, y); g.scale(sx, sy);
    g.strokeStyle = '#4a90e2'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(0, 90); g.lineTo(0, 0); g.lineTo(90, 0); g.stroke();
    g.strokeStyle = '#4a90e2'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(16, 70); g.lineTo(16, 16); g.lineTo(70, 16); g.stroke();
    g.fillStyle = '#4a90e2'; g.beginPath(); g.arc(34, 34, 7, 0, 6.283); g.fill();
    g.restore();
  }

  function draw(canvas, name, img) {
    canvas.width = W; canvas.height = H;
    var g = canvas.getContext('2d');
    var serif = 'Georgia, "Times New Roman", serif', sans = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';

    // zemin
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#e9ebf1'); bg.addColorStop(1, '#d9dce6');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = '#ffffff';
    g.shadowColor = 'rgba(40,40,80,.25)'; g.shadowBlur = 40; g.shadowOffsetY = 12;
    g.fillRect(60, 60, W - 120, H - 120);
    g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;

    // çerçeve
    g.strokeStyle = '#4a90e2'; g.lineWidth = 8; g.strokeRect(90, 90, W - 180, H - 180);
    g.strokeStyle = '#4a90e2'; g.lineWidth = 2; g.strokeRect(108, 108, W - 216, H - 216);
    corner(g, 90, 90, 1, 1); corner(g, W - 90, 90, -1, 1); corner(g, 90, H - 90, 1, -1); corner(g, W - 90, H - 90, -1, -1);

    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = '#4a90e2'; g.font = '700 30px ' + sans;
    g.fillText('W H I S K E R C A T C H A   ·   O F F I C I A L   V E R I F I C A T I O N', W / 2, 178);

    g.fillStyle = '#333333'; g.font = '700 92px ' + serif;
    g.fillText('Certificate', W / 2, 278);
    g.fillStyle = '#4a90e2'; g.font = 'italic 700 58px ' + serif;
    g.fillText('of Not Being a Cat', W / 2, 346);

    // kedi görseli
    if (img) { g.drawImage(img, W / 2 - 80, 368, 160, 160 * (img.height / img.width || 1)); }
    

    g.fillStyle = '#6b6f85'; g.font = '400 34px ' + sans;
    g.fillText('This is to certify, beyond any reasonable whisker of doubt, that', W / 2, 630);

    // isim
    g.fillStyle = '#333333';
    fitText(g, name, W - 420, 104, 'italic 700', serif);
    g.fillText(name, W / 2, 735);
    g.strokeStyle = '#4a90e2'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(W / 2 - 480, 760); g.lineTo(W / 2 + 480, 760); g.stroke();

    g.fillStyle = '#6b6f85'; g.font = '400 34px ' + sans;
    g.fillText('has completed all 50 levels of verification and is officially', W / 2, 818);
    g.fillStyle = '#4a90e2'; g.font = '800 58px ' + sans;
    g.fillText('NOT A CAT', W / 2, 886);

    // alt bilgiler
    var S = WC.state, rank = S && S.rank ? S.rank() : { name: '' };
    var date = new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    g.textAlign = 'left'; g.fillStyle = '#6b6f85'; g.font = '400 26px ' + sans;
    g.textAlign = 'center'; g.fillText('Rank: ' + rank.name + '   ·   Mistakes: ' + (S ? S.mistakes : 0), W / 2, 934); g.textAlign = 'right'; g.fillText('Date: ' + date, W - 170, 965);
    
    g.textAlign = 'right';
    g.fillText('Certificate No: ' + certNo, W - 170, 1002);
    

    // imza
    g.textAlign = 'center'; g.fillStyle = '#333333'; g.font = 'italic 52px ' + serif;
    g.fillText('Mr. Whiskers', 340, 965);
    g.strokeStyle = '#333333'; g.lineWidth = 2; g.beginPath(); g.moveTo(200, 976); g.lineTo(480, 976); g.stroke();
    g.fillStyle = '#6b6f85'; g.font = '400 22px ' + sans; g.fillText('Head of Cat Detection', 340, 1004);

    // mühür
    var sx = W - 330, sy = 450;
    g.save(); g.translate(sx, sy); g.rotate(-0.2);
    g.fillStyle = '#4a90e2'; star(g, 0, 0, 100, 118, 18); g.fill();
    g.fillStyle = '#4a90e2'; g.beginPath(); g.arc(0, 0, 90, 0, 6.283); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 78, 0, 6.283); g.stroke();
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '800 26px ' + sans; g.fillText('VERIFIED', 0, -28);
    g.font = '800 56px serif'; g.fillText('✓', 0, 22);
    g.font = '800 24px ' + sans; g.fillText('NOT A CAT', 0, 58);
    g.restore();
  }

  function render(name) {
    var canvas = $('cert-canvas');
    var done = false;
    function go(img) { if (done) return; done = true; draw(canvas, name, img); }
    try {
      var im = new Image();
      im.onload = function () { go(im); };
      im.onerror = function () { go(null); };
      im.src = WC.art.toURL(WC.art.catFull(11));
      setTimeout(function () { go(null); }, 1500);
    } catch (e) { go(null); }
  }

  function init() {
    certNo = makeNo();
    var form = $('cert-form'), result = $('cert-result'), input = $('cert-name');
    form.hidden = false; result.hidden = true;
    if (!input.value) { try { input.value = localStorage.getItem('wc_name') || ''; } catch (e) { /* yoksay */ } }

    function make() {
      var name = (input.value || '').replace(/\s+/g, ' ').trim();
      if (!name) { input.focus(); input.style.borderColor = 'var(--bad)'; return; }
      input.style.borderColor = '';
      try { localStorage.setItem('wc_name', name); } catch (e) { /* yoksay */ }
      form.hidden = true; result.hidden = false;
      render(name);
      if (WC.sound) WC.sound.ok();
    }
    $('btn-cert').onclick = make;
    input.onkeydown = function (e) { if (e.key === 'Enter') make(); };
    $('btn-cert-edit').onclick = function () { form.hidden = false; result.hidden = true; input.focus(); };
    $('btn-cert-dl').onclick = function () {
      var c = $('cert-canvas');
      var file = 'you-are-not-a-cat-certificate.png';
      if (c.toBlob) {
        c.toBlob(function (b) {
          var url = URL.createObjectURL(b), a = document.createElement('a');
          a.href = url; a.download = file; document.body.appendChild(a); a.click();
          setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
        }, 'image/png');
      } else {
        var a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = file; a.click();
      }
    };
  }

  WC.certificate = { init: init, draw: draw };
})();
