// Dihasilkan oleh tools/build.mjs — penghitung kunjungan daftar isi per buku (Abacus).
(function () {
  var slug = document.body.getAttribute('data-book-slug');
  if (!slug || !window.fetch) return;
  var key = 'pkt-book-counted-' + slug;
  try { if (sessionStorage.getItem(key) === '1') return; } catch (e) {}
  var ctrl = ('AbortController' in window) ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
  fetch('https://abacus.jasoncameron.dev/hit/pustaka-klasik-terbuka/buku-' + encodeURIComponent(slug),
        { cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(function () {
      if (timer) clearTimeout(timer);
      try { sessionStorage.setItem(key, '1'); } catch (e) {}
    })
    .catch(function () { if (timer) clearTimeout(timer); });
})();
