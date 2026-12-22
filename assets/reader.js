/* Pembaca seperti buku: panel ikon, mode bahasa, huruf, tema, progres, selesai. */
(function () {
  var body = document.body;
  var store = {
    get: function (k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* Tema */
  if (store.get('pkt-theme', 'light') === 'dark') body.classList.add('dark');
  document.querySelectorAll('[data-action="theme"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      body.classList.toggle('dark');
      store.set('pkt-theme', body.classList.contains('dark') ? 'dark' : 'light');
    });
  });

  /* Ukuran huruf */
  var sizes = [1.02, 1.13, 1.26, 1.4];
  var sizeIdx = Math.max(0, sizes.indexOf(parseFloat(store.get('pkt-reader-size', '1.13'))));
  if (sizeIdx < 0) sizeIdx = 1;
  function applySize() {
    document.documentElement.style.setProperty('--reader-size', sizes[sizeIdx] + 'rem');
    document.documentElement.style.setProperty('--arab-size', (1.7 + sizeIdx * 0.22) + 'rem');
    store.set('pkt-reader-size', String(sizes[sizeIdx]));
    document.querySelectorAll('[data-size-label]').forEach(function (el) {
      el.textContent = ['Kecil', 'Sedang', 'Besar', 'Sangat besar'][sizeIdx];
    });
  }
  document.querySelectorAll('[data-action="font-minus"]').forEach(function (b) {
    b.addEventListener('click', function () { sizeIdx = Math.max(0, sizeIdx - 1); applySize(); });
  });
  document.querySelectorAll('[data-action="font-plus"]').forEach(function (b) {
    b.addEventListener('click', function () { sizeIdx = Math.min(sizes.length - 1, sizeIdx + 1); applySize(); });
  });
  applySize();

  /* Mode bahasa */
  var modeKey = body.getAttribute('data-mode-key');
  function applyMode(mode) {
    body.setAttribute('data-mode', mode);
    if (modeKey) store.set(modeKey, mode);
    document.querySelectorAll('[data-set-mode]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-set-mode') === mode ? 'true' : 'false');
    });
  }
  if (modeKey) applyMode(store.get(modeKey, body.getAttribute('data-mode') || 'id'));
  document.querySelectorAll('[data-set-mode]').forEach(function (b) {
    b.addEventListener('click', function () { applyMode(b.getAttribute('data-set-mode')); });
  });

  /* Panel ikon */
  var backdrop = document.querySelector('.backdrop');
  var openPanel = null, lastTrigger = null;
  function closePanels() {
    document.querySelectorAll('.panel.open').forEach(function (p) { p.classList.remove('open'); });
    document.querySelectorAll('[data-panel-target]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (backdrop) backdrop.classList.remove('show');
    openPanel = null;
    if (lastTrigger) lastTrigger.focus();
  }
  document.querySelectorAll('[data-panel-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = document.getElementById(btn.getAttribute('data-panel-target'));
      if (!panel) return;
      if (openPanel === panel) { closePanels(); return; }
      closePanels();
      lastTrigger = btn;
      openPanel = panel;
      panel.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      if (backdrop) backdrop.classList.add('show');
      var close = panel.querySelector('.close');
      if (close) close.focus();
    });
  });
  document.querySelectorAll('.panel .close').forEach(function (b) { b.addEventListener('click', closePanels); });
  if (backdrop) backdrop.addEventListener('click', closePanels);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openPanel) closePanels(); });

  /* Tandai selesai */
  document.querySelectorAll('[data-done-key]').forEach(function (btn) {
    var key = btn.getAttribute('data-done-key');
    function paint() {
      var done = store.get(key, 'no') === 'yes';
      btn.classList.toggle('done-on', done);
      btn.setAttribute('aria-pressed', done ? 'true' : 'false');
      btn.title = done ? 'Sudah selesai dibaca — ketuk untuk membatalkan' : 'Tandai selesai';
    }
    btn.addEventListener('click', function () {
      store.set(key, store.get(key, 'no') === 'yes' ? 'no' : 'yes');
      paint();
    });
    paint();
  });

  /* Salin teks */
  document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.getAttribute('data-copy-target'));
      if (!el || !navigator.clipboard) return;
      navigator.clipboard.writeText(el.textContent.trim()).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Tersalin ✓';
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });

  /* Garis progres tipis */
  var bar = document.querySelector('.progress');
  if (bar) {
    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
      ticking = false;
    }
    addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }
})();
