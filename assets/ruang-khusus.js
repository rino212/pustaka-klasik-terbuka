/* Ruang Khusus terenkripsi: daftar + isi buku hanya ciphertext di
   data/ruang-khusus.json (indeks) + data/ruang-khusus/paket-rk-*.json
   (bagian per buku). Browser memuat semua bagian, menggabungkan unit
   menurut urutan bagian, lalu menurunkan kunci PBKDF2-SHA256 dari
   frasa kunci admin lalu membuka AES-256-GCM dengan WebCrypto.
   Frasa kunci tersimpan hanya selama sesi (sessionStorage). */
(function () {
  'use strict';
  var gate = document.querySelector('[data-rk-gate]');
  var keyBox = document.querySelector('[data-rk-keybox]');
  var listBox = document.querySelector('[data-rk-list]');
  var readerBox = document.querySelector('[data-rk-reader]');
  var statusEl = document.querySelector('[data-rk-status]');
  var paket = null, books = [], passphrase = '', keyCache = {};
  var current = null, unitIdx = 0, mode = 'side';

  function b64(s) {
    var bin = atob(s), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function status(msg) { if (statusEl) statusEl.textContent = msg || ''; }

  function deriveKey(saltB64) {
    if (keyCache[saltB64]) return keyCache[saltB64];
    var enc = new TextEncoder();
    keyCache[saltB64] = crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey'])
      .then(function (base) {
        return crypto.subtle.deriveKey(
          { name: 'PBKDF2', hash: paket.kdf.hash, iterations: paket.kdf.iterations, salt: b64(saltB64) },
          base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      });
    return keyCache[saltB64];
  }
  function decrypt(book, payload) {
    return deriveKey(book.salt).then(function (key) {
      return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(payload.iv) }, key, b64(payload.ciphertext));
    }).then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
  }

  function show(section) {
    [gate, keyBox, listBox, readerBox].forEach(function (s) { if (s) s.hidden = s !== section; });
  }

  function renderList() {
    listBox.textContent = '';
    var head = el('div', 'rk-list-head');
    head.appendChild(el('h3', '', 'Daftar Ruang Khusus'));
    var lock = el('button', 'button rk-lock', 'Kunci kembali');
    lock.type = 'button';
    lock.addEventListener('click', lockAll);
    head.appendChild(lock);
    listBox.appendChild(head);
    if (!books.length) {
      listBox.appendChild(el('p', 'empty', 'Belum ada judul yang ditempatkan di Ruang Khusus.'));
      return;
    }
    var grid = el('div', 'book-grid');
    books.forEach(function (b, i) {
      var card = el('article', 'book-card');
      var cover = el('div', 'cover');
      if (b.meta.color) cover.style.background = b.meta.color;
      cover.appendChild(el('small', '', b.meta.category));
      cover.appendChild(el('strong', '', b.meta.title));
      cover.appendChild(el('span', 'original', b.meta.author + (b.meta.original ? ' — ' + b.meta.original : '')));
      if (b.meta.reason) cover.appendChild(el('span', 'restricted-reason', b.meta.reason));
      var foot = el('div', 'cover-foot');
      var btn = el('button', 'read-button', 'Baca');
      btn.type = 'button';
      btn.addEventListener('click', function () { openBook(i, 0); });
      foot.appendChild(btn); cover.appendChild(foot); card.appendChild(cover); grid.appendChild(card);
    });
    listBox.appendChild(grid);
  }

  function renderUnit(unit) {
    readerBox.textContent = '';
    var meta = current.meta;
    var bar = el('div', 'rk-reader-bar');
    var back = el('button', 'button', '‹ Daftar');
    back.type = 'button';
    back.addEventListener('click', function () { renderList(); show(listBox); });
    bar.appendChild(back);
    [['side', 'Berdampingan'], ['both', 'Atas-bawah'], ['id', 'Indonesia saja'], ['original', unit.original_label || 'Teks asli']]
      .forEach(function (m) {
        var b = el('button', 'button rk-mode' + (mode === m[0] ? ' rk-mode-on' : ''), m[1]);
        b.type = 'button';
        b.setAttribute('aria-pressed', mode === m[0] ? 'true' : 'false');
        b.addEventListener('click', function () { mode = m[0]; renderUnit(unit); });
        bar.appendChild(b);
      });
    var lock = el('button', 'button rk-lock', 'Kunci kembali');
    lock.type = 'button';
    lock.addEventListener('click', lockAll);
    bar.appendChild(lock);
    readerBox.appendChild(bar);

    readerBox.appendChild(el('p', 'eyebrow', meta.category + ' · Ruang Khusus'));
    readerBox.appendChild(el('h2', 'rk-title', meta.title));
    readerBox.appendChild(el('p', 'rk-author', meta.author + (meta.original ? ' — ' + meta.original : '')));
    if (unitIdx === 0 && meta.description) readerBox.appendChild(el('p', 'rk-desc', meta.description));
    readerBox.appendChild(el('h3', 'rk-unit-title', unit.title));

    var text = el('div', 'rk-text rk-mode-' + mode);
    (unit.paragraphs || []).forEach(function (p) {
      var pair = el('div', 'rk-para');
      var id = el('p', 'rk-id', p.indonesian);
      var orig = el('p', 'rk-original', p.original);
      if (unit.original_lang) orig.lang = unit.original_lang;
      orig.dir = unit.original_dir === 'rtl' ? 'rtl' : 'ltr';
      pair.appendChild(id); pair.appendChild(orig);
      text.appendChild(pair);
    });
    readerBox.appendChild(text);
    if (unit.notes) {
      var notes = el('section', 'rk-notes');
      notes.appendChild(el('h4', '', 'Catatan'));
      notes.appendChild(el('p', '', unit.notes));
      readerBox.appendChild(notes);
    }
    var nav = el('nav', 'rk-nav');
    var prev = el('button', 'button', '‹');
    prev.type = 'button'; prev.setAttribute('aria-label', 'Unit sebelumnya');
    prev.disabled = unitIdx <= 0;
    prev.addEventListener('click', function () { openBook(books.indexOf(current), unitIdx - 1); });
    var pos = el('span', 'rk-pos', (unitIdx + 1) + ' dari ' + current.units.length);
    var next = el('button', 'button', '›');
    next.type = 'button'; next.setAttribute('aria-label', 'Unit berikutnya');
    next.disabled = unitIdx >= current.units.length - 1;
    next.addEventListener('click', function () { openBook(books.indexOf(current), unitIdx + 1); });
    nav.appendChild(prev); nav.appendChild(pos); nav.appendChild(next);
    readerBox.appendChild(nav);
    show(readerBox);
    window.scrollTo(0, 0);
  }

  function openBook(i, u) {
    current = books[i]; unitIdx = u;
    status('Membuka…');
    decrypt(current, current.units[u]).then(function (unit) {
      status(''); renderUnit(unit);
    }).catch(function () { status('Gagal membuka unit ini. Kunci mungkin sudah diganti admin.'); });
  }

  function unlock(phrase) {
    passphrase = phrase.trim();
    keyCache = {};
    status('Memeriksa kunci…');
    return Promise.all(paket.books.map(function (b) {
      return decrypt(b, b.meta).then(function (meta) {
        return { id: b.id, salt: b.salt, meta: meta, units: b.units };
      });
    })).then(function (opened) {
      books = opened;
      try { sessionStorage.setItem('pkt-ruang-khusus-kunci', passphrase); } catch (e) {}
      status(''); renderList(); show(listBox);
      return true;
    }).catch(function () {
      passphrase = ''; keyCache = {}; books = [];
      status('Kunci tidak cocok. Minta kunci yang benar kepada admin.');
      return false;
    });
  }

  function lockAll() {
    passphrase = ''; keyCache = {}; books = []; current = null;
    try {
      sessionStorage.removeItem('pkt-ruang-khusus-kunci');
      sessionStorage.removeItem('pkt-ruang-khusus-18');
    } catch (e) {}
    var input = document.querySelector('[data-rk-key-input]');
    if (input) input.value = '';
    status('Ruang Khusus terkunci kembali.');
    show(gate);
  }

  function afterAge() {
    if (!paket.books.length) {
      books = []; renderList(); show(listBox); return;
    }
    var saved = '';
    try { saved = sessionStorage.getItem('pkt-ruang-khusus-kunci') || ''; } catch (e) {}
    if (saved) { unlock(saved).then(function (ok) { if (!ok) show(keyBox); }); }
    else show(keyBox);
  }

  function loadPaket() {
    return fetch('../data/ruang-khusus.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('indeks'); return r.json(); })
      .then(function (index) {
        if (index.version !== 2) return index; // paket lama satu berkas
        return Promise.all((index.books || []).map(function (b) {
          return Promise.all((b.parts || []).map(function (part) {
            return fetch('../data/ruang-khusus/' + part, { cache: 'no-cache' })
              .then(function (r) { if (!r.ok) throw new Error(part); return r.json(); });
          })).then(function (parts) {
            parts.sort(function (a, z) { return a.part - z.part; });
            var units = [];
            parts.forEach(function (pt) {
              if (pt.book !== b.id) throw new Error('bagian tidak cocok');
              units = units.concat(pt.units || []);
            });
            if (b.unit_count != null && units.length !== b.unit_count) throw new Error('unit tidak lengkap');
            return { id: b.id, salt: b.salt, meta: b.meta, units: units };
          });
        })).then(function (books) {
          return { version: index.version, kdf: index.kdf, cipher: index.cipher, books: books };
        });
      });
  }

  loadPaket()
    .then(function (data) {
      paket = data;
      var ageOk = false;
      try { ageOk = sessionStorage.getItem('pkt-ruang-khusus-18') === '1'; } catch (e) {}
      if (ageOk) afterAge(); else show(gate);
    })
    .catch(function () { status('Paket Ruang Khusus gagal dimuat.'); });

  var confirmBtn = document.querySelector('[data-rk-confirm]');
  if (confirmBtn) confirmBtn.addEventListener('click', function () {
    try { sessionStorage.setItem('pkt-ruang-khusus-18', '1'); } catch (e) {}
    afterAge();
  });
  var form = document.querySelector('[data-rk-key-form]');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var input = document.querySelector('[data-rk-key-input]');
    if (input && input.value.trim()) unlock(input.value);
  });
})();
