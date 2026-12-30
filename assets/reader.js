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
    b.addEventListener('click', function () { sizeIdx = Math.max(0, sizeIdx - 1); applySize(); if (repaginateHook) repaginateHook(); });
  });
  document.querySelectorAll('[data-action="font-plus"]').forEach(function (b) {
    b.addEventListener('click', function () { sizeIdx = Math.min(sizes.length - 1, sizeIdx + 1); applySize(); if (repaginateHook) repaginateHook(); });
  });
  applySize();
  var repaginateHook = null;

  /* Halaman matn lama ter-commit sebelum mode Berdampingan: pasangkan
     paragraf matn–Indonesia menjadi .kpara dan sisipkan tombolnya,
     agar semua unit Arab/Persia/Jawi punya Berdampingan tanpa
     mendorong ulang ribuan halaman. Halaman baru sudah ber-.kpara. */
  (function pasangBerdampinganLama() {
    var ars = document.querySelectorAll('.text .matn-arabic:not(.k-ar), .text .hadith-arabic:not(.k-ar)');
    var ids = document.querySelectorAll('.text .matn-translation:not(.k-id), .text .hadith-translation:not(.k-id)');
    if (!ars.length || !ids.length) return;
    var wadah = ars[0].parentElement;
    wadah.classList.add('k-text');
    var n = Math.max(ars.length, ids.length);
    for (var i = 0; i < n; i++) {
      var bungkus = document.createElement('div');
      bungkus.className = 'kpara';
      wadah.insertBefore(bungkus, ars[i] || ids[i]);
      if (ids[i]) { ids[i].classList.add('k-id'); bungkus.appendChild(ids[i]); }
      if (ars[i]) { ars[i].classList.add('k-ar'); bungkus.appendChild(ars[i]); }
    }
    if (!document.querySelector('[data-set-mode="side"]')) {
      var both = document.querySelector('[data-set-mode="both"]');
      if (both) {
        var btn = document.createElement('button');
        btn.className = 'choice'; btn.type = 'button';
        btn.setAttribute('data-set-mode', 'side');
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = 'Berdampingan';
        both.parentElement.insertBefore(btn, both.nextSibling);
      }
    }
  })();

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
    b.addEventListener('click', function () { applyMode(b.getAttribute('data-set-mode')); if (repaginateHook) repaginateHook(); });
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
  document.querySelectorAll('[data-copy-target],[data-copy-selector]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sel = btn.getAttribute('data-copy-selector');
      var text = sel
        ? Array.prototype.map.call(document.querySelectorAll('.k-text ' + sel + ', .quran-text ' + sel), function (el) { return el.textContent.trim(); }).filter(Boolean).join('\n\n')
        : (document.getElementById(btn.getAttribute('data-copy-target')) || {}).textContent;
      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text.trim()).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Tersalin ✓';
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });
  });


  /* Al-Qur'an per halaman mushaf: satu lembar = satu halaman Madinah,
     tidak dipecah lagi. Geser ke kanan = lembar berikutnya, ke kiri =
     sebelumnya; indikator "42 dari 604"; posisi terakhir tersimpan. */
  var mushafPage = parseInt(body.getAttribute('data-mushaf-page') || '0', 10);
  var mushafTotal = parseInt(body.getAttribute('data-mushaf-total') || '604', 10);
  if (mushafPage > 0) {
    store.set('pkt-quran-last-page', String(mushafPage));
    var mBook = document.querySelector('.book');
    var mPager = document.createElement('nav');
    mPager.className = 'pager';
    mPager.setAttribute('aria-label', 'Navigasi halaman mushaf');
    var mFile = function (n) { return 'al-quran-halaman-' + ('00' + n).slice(-3) + '.html'; };
    mPager.innerHTML = '<button type="button" class="pager-btn" data-mushaf-prev aria-label="Halaman mushaf sebelumnya">‹</button>' +
      '<span class="pager-info" aria-live="polite">' + mushafPage + ' dari ' + mushafTotal + '</span>' +
      '<button type="button" class="pager-btn" data-mushaf-next aria-label="Halaman mushaf berikutnya">›</button>';
    mBook.parentNode.insertBefore(mPager, mBook.nextSibling);
    var mPrev = mPager.querySelector('[data-mushaf-prev]');
    var mNext = mPager.querySelector('[data-mushaf-next]');
    mPrev.disabled = mushafPage <= 1;
    mNext.disabled = mushafPage >= mushafTotal;
    function mushafGo(delta) {
      var n = mushafPage + delta;
      if (n < 1 || n > mushafTotal) return;
      location.href = mFile(n);
    }
    mPrev.addEventListener('click', function () { mushafGo(-1); });
    mNext.addEventListener('click', function () { mushafGo(1); });
    var mBar = document.querySelector('.progress');
    if (mBar) mBar.style.width = (mushafPage / mushafTotal * 100) + '%';
    var mTouchX = null, mTouchY = null;
    mBook.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1 || openPanel) { mTouchX = null; return; }
      mTouchX = e.touches[0].clientX; mTouchY = e.touches[0].clientY;
    }, { passive: true });
    mBook.addEventListener('touchend', function (e) {
      if (mTouchX === null || openPanel) return;
      var dx = e.changedTouches[0].clientX - mTouchX;
      var dy = e.changedTouches[0].clientY - mTouchY;
      mTouchX = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) mushafGo(dx > 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (openPanel || e.altKey || e.ctrlKey || e.metaKey) return;
      var tag = (e.target && e.target.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); mushafGo(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); mushafGo(-1); }
    });
  }

  /* Daftar isi mushaf: lanjutkan lembar terakhir + lompat ke ayat "2:255" */
  var resumeLink = document.querySelector('[data-quran-resume]');
  if (resumeLink) {
    var lastPage = parseInt(store.get('pkt-quran-last-page', '0'), 10);
    if (lastPage > 1 && lastPage <= 604) {
      resumeLink.href = 'al-quran-halaman-' + ('00' + lastPage).slice(-3) + '.html';
      resumeLink.textContent = 'Lanjutkan halaman ' + lastPage + ' dari 604';
    }
  }
  var ayatInput = document.querySelector('[data-ayat-search]');
  var pageStartsEl = document.getElementById('quran-page-starts');
  if (ayatInput && pageStartsEl) {
    var pageStarts = [];
    try { pageStarts = JSON.parse(pageStartsEl.textContent); } catch (e) {}
    var ayatMeta = document.querySelector('[data-ayat-meta]');
    ayatInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var m = ayatInput.value.trim().match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
      if (!m) { if (ayatMeta) ayatMeta.textContent = 'Tulis surah:ayat, mis. 2:255'; return; }
      var sNum = Number(m[1]), aNum = Number(m[2]), pg = 0;
      pageStarts.forEach(function (st, i) {
        if (st[0] < sNum || (st[0] === sNum && st[1] <= aNum)) pg = i + 1;
      });
      if (!pg || sNum < 1 || sNum > 114) { if (ayatMeta) ayatMeta.textContent = 'Ayat tidak ditemukan'; return; }
      location.href = 'al-quran-halaman-' + ('00' + pg).slice(-3) + '.html#ayat-' + sNum + '-' + aNum;
    });
  }

  /* Mode halaman geser: teks dibagi halaman nyaman mata; geser ke kanan =
     halaman berikutnya (kiri-ke-kanan sesuai cara baca Indonesia),
     geser ke kiri = sebelumnya. Pinch zoom tidak diblokir. */
  var textEl = mushafPage > 0 ? null : document.querySelector('.book .text');
  var pagerState = null;
  if (textEl) {
    var blocks = [];
    Array.prototype.forEach.call(textEl.children, function (child) {
      if (child.classList && child.classList.contains('text-label')) return;
      if (child.tagName === 'DIV' && child.children.length && !child.classList.contains('kpara')) {
        Array.prototype.forEach.call(child.children, function (c) { blocks.push(c); });
      } else { blocks.push(child); }
    });
    if (blocks.length > 1) {
      var bookEl = document.querySelector('.book');
      var headerEls = bookEl.querySelectorAll('.kicker,.chapter-title,.ornament');
      var endEls = bookEl.querySelectorAll('.endmark,.chapter-nav');
      var pageKey = 'pkt-page-' + location.pathname.split('/').pop();
      var pager = document.createElement('nav');
      pager.className = 'pager';
      pager.setAttribute('aria-label', 'Navigasi halaman baca');
      pager.innerHTML = '<button type="button" class="pager-btn" data-page-prev aria-label="Halaman sebelumnya">‹</button>' +
        '<span class="pager-info" aria-live="polite"></span>' +
        '<button type="button" class="pager-btn" data-page-next aria-label="Halaman berikutnya">›</button>';
      bookEl.parentNode.insertBefore(pager, bookEl.nextSibling);
      var infoEl = pager.querySelector('.pager-info');
      var prevBtn = pager.querySelector('[data-page-prev]');
      var nextBtn = pager.querySelector('[data-page-next]');

      function blockWords(el) {
        var idSpan = el.querySelector('.t-id,.k-id');
        var txt = (idSpan ? idSpan.textContent : el.textContent) || '';
        var n = txt.trim().split(/\s+/).filter(Boolean).length;
        if (/arabic/.test(el.className)) n = Math.round(n * 1.7); /* huruf Arab besar */
        if (el.classList && el.classList.contains('kpara') && body.getAttribute('data-mode') === 'arab') n = Math.round(n * 1.7);
        return Math.max(n, 1);
      }
      function targetWords() {
        var landscape = innerWidth > innerHeight;
        var base = Math.round(240 * Math.min(1.5, Math.max(0.65, innerHeight / 760)) * (1.13 / sizes[sizeIdx])); /* huruf lebih besar = lebih sedikit kata per halaman */
        if (landscape) base = Math.round(base * 1.15); /* kolom lebih lebar */
        if (body.getAttribute('data-mode') === 'side') base = Math.round(base * 0.62);
        if (body.getAttribute('data-mode') === 'both') base = Math.round(base * 0.8);
        return Math.max(110, base);
      }
      function paginate() {
        var target = targetWords(), pages = [], cur = [], sum = 0;
        blocks.forEach(function (el, i) {
          var w = blockWords(el);
          if (cur.length && (sum + w > target || cur.length >= 8)) { pages.push(cur); cur = []; sum = 0; }
          cur.push(i); sum += w;
        });
        if (cur.length) pages.push(cur);
        return pages;
      }
      var pages = paginate();
      var startBlock = parseInt(store.get(pageKey, '0'), 10) || 0;
      var page = 0;
      pages.forEach(function (pg, i) { if (pg.indexOf(startBlock) >= 0) page = i; });

      function render(animateDir) {
        var inPage = {};
        pages[page].forEach(function (i) { inPage[i] = true; });
        blocks.forEach(function (el, i) {
          if (inPage[i]) { el.removeAttribute('hidden'); el.removeAttribute('aria-hidden'); }
          else { el.setAttribute('hidden', ''); el.setAttribute('aria-hidden', 'true'); }
        });
        headerEls.forEach(function (el) { el.classList.toggle('page-hidden', page !== 0); });
        endEls.forEach(function (el) { el.classList.toggle('page-hidden', page !== pages.length - 1); });
        infoEl.textContent = (page + 1) + ' dari ' + pages.length;
        prevBtn.disabled = page === 0;
        nextBtn.disabled = page === pages.length - 1;
        store.set(pageKey, String(pages[page][0]));
        var barEl = document.querySelector('.progress');
        if (barEl) barEl.style.width = ((page + 1) / pages.length * 100) + '%';
        if (animateDir) {
          textEl.classList.remove('slide-next', 'slide-prev');
          void textEl.offsetWidth;
          textEl.classList.add(animateDir > 0 ? 'slide-next' : 'slide-prev');
        }
        pagerState = { page: page, total: pages.length };
      }
      function go(delta, focusText) {
        var next = Math.min(pages.length - 1, Math.max(0, page + delta));
        if (next === page) return;
        page = next; render(delta);
        window.scrollTo(0, 0);
        if (focusText) { var first = blocks[pages[page][0]]; first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: true }); }
      }
      prevBtn.addEventListener('click', function () { go(-1, false); });
      nextBtn.addEventListener('click', function () { go(1, false); });

      /* Geser: kanan = berikutnya, kiri = sebelumnya (permintaan Rino).
         touch-action pan-y pinch-zoom di CSS menjaga zoom cubit tetap jalan. */
      var touchX = null, touchY = null;
      bookEl.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1 || openPanel) { touchX = null; return; }
        touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
      }, { passive: true });
      bookEl.addEventListener('touchend', function (e) {
        if (touchX === null || openPanel) return;
        var dx = e.changedTouches[0].clientX - touchX;
        var dy = e.changedTouches[0].clientY - touchY;
        touchX = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx > 0 ? 1 : -1, false);
      }, { passive: true });
      /* Seret tetikus di desktop */
      var mouseX = null;
      bookEl.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || openPanel) return;
        mouseX = e.clientX;
      });
      bookEl.addEventListener('pointerup', function (e) {
        if (mouseX === null || e.pointerType !== 'mouse') return;
        var dx = e.clientX - mouseX; mouseX = null;
        if (Math.abs(dx) > 70 && !String(window.getSelection())) go(dx > 0 ? 1 : -1, false);
      });
      document.addEventListener('keydown', function (e) {
        if (openPanel || e.altKey || e.ctrlKey || e.metaKey) return;
        var tag = (e.target && e.target.tagName) || '';
        if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
        if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(1, true); }
        else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(-1, true); }
        else if (e.key === 'Home') { e.preventDefault(); page = 0; render(-1); window.scrollTo(0, 0); }
        else if (e.key === 'End') { e.preventDefault(); page = pages.length - 1; render(1); window.scrollTo(0, 0); }
      });
      /* Repaginasi saat huruf/mode/orientasi berubah, paragraf awal dipertahankan */
      var resizeTimer = null, lastW = innerWidth, lastH = innerHeight;
      repaginateHook = function () {
        var firstBlock = pages[page][0];
        pages = paginate();
        pages.forEach(function (pg, i) { if (pg.indexOf(firstBlock) >= 0) page = i; });
        render(0);
      };
      addEventListener('resize', function () {
        if (Math.abs(innerWidth - lastW) < 40 && Math.abs(innerHeight - lastH) < 40) return;
        lastW = innerWidth; lastH = innerHeight;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () { if (repaginateHook) repaginateHook(); }, 220);
      });
      addEventListener('orientationchange', function () {
        setTimeout(function () { lastW = innerWidth; lastH = innerHeight; if (repaginateHook) repaginateHook(); }, 260);
      });
      render(0);
    }
  }

  /* Garis progres tipis (hanya bila tanpa mode halaman) */
  var bar = document.querySelector('.progress');
  if (bar && !pagerState) {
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

  /* Cari di dalam buku: filter daftar isi saat mengetik */
  var tocInput = document.querySelector('[data-toc-search]');
  if (tocInput) {
    var tocItems = Array.prototype.slice.call(document.querySelectorAll('.toc > li'));
    var tocClear = document.querySelector('[data-toc-clear]');
    var tocMeta = document.querySelector('[data-toc-meta]');
    var tocEmpty = document.querySelector('[data-toc-empty]');
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`]/g, '').replace(/zakah/g,'zakat').replace(/shalah/g,'salat').replace(/shaum/g,'puasa').replace(/jumuah/g,'jumat'); };
    tocItems.forEach(function (li) { li.dataset.search = norm(li.textContent); });
    function tocFilter() {
      var q = norm(tocInput.value.trim());
      var terms = q ? q.split(/\s+/) : [];
      var shown = 0;
      tocItems.forEach(function (li) {
        var ok = terms.every(function (t) { return li.dataset.search.indexOf(t) !== -1; });
        li.hidden = !ok; if (ok) shown++;
      });
      if (tocClear) tocClear.hidden = !q;
      if (tocEmpty) tocEmpty.hidden = shown !== 0;
      if (tocMeta) tocMeta.textContent = q ? shown + ' hasil untuk “' + tocInput.value.trim() + '”' : '';
    }
    tocInput.addEventListener('input', tocFilter);
    if (tocClear) tocClear.addEventListener('click', function () { tocInput.value = ''; tocFilter(); tocInput.focus(); });
  }
})();
