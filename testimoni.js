/* Testimoni anonim Digital Solution — API Cloudflare Worker + D1 */
(function () {
  var API = 'https://ds-testimoni.specialthings-history.workers.dev/api/testimoni';
  var listEl = document.getElementById('testiList');
  var form = document.getElementById('testiForm');
  var statusEl = document.getElementById('testiStatus');
  if (!listEl || !form) return;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stars(n) {
    n = Math.max(1, Math.min(5, n || 5));
    return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
  }
  function tanggal(s) {
    try {
      var d = new Date(String(s).replace(' ', 'T') + 'Z');
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) { return ''; }
  }

  function render(items) {
    if (!items.length) {
      listEl.innerHTML = '<p class="testi-empty">Belum ada testimoni. Jadi yang pertama ya!</p>';
      return;
    }
    listEl.innerHTML = items.map(function (t) {
      return '<article class="testi-card">' +
        '<div class="testi-stars" aria-label="Rating ' + esc(t.rating) + ' dari 5">' + stars(t.rating) + '</div>' +
        '<p class="testi-msg">' + esc(t.message) + '</p>' +
        '<p class="testi-meta"><strong>' + esc(t.name || 'Anonim') + '</strong> · ' + esc(tanggal(t.created_at)) + '</p>' +
        '</article>';
    }).join('');
  }

  function load() {
    fetch(API).then(function (r) { return r.json(); }).then(function (d) {
      render(d.testimoni || []);
    }).catch(function () {
      listEl.innerHTML = '<p class="testi-empty">Testimoni gagal dimuat. Coba refresh halaman.</p>';
    });
  }
  load();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var data = {
      name: form.elements.namedItem('name').value.trim(),
      message: form.elements.namedItem('message').value.trim(),
      rating: parseInt(form.elements.namedItem('rating').value, 10) || 5,
      website: form.elements.namedItem('website').value
    };
    if (data.message.length < 3) {
      statusEl.textContent = 'Tulis pesan testimoninya dulu ya.';
      return;
    }
    btn.disabled = true;
    statusEl.textContent = 'Mengirim…';
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (!res.ok || !res.d.ok) throw new Error(res.d.error || 'Gagal mengirim');
        form.reset();
        form.elements.namedItem('rating').value = '5';
        statusEl.textContent = 'Makasih! Testimonimu sudah tampil di bawah.';
        load();
      }).catch(function (err) {
        statusEl.textContent = err.message || 'Gagal mengirim, coba lagi ya.';
      }).finally(function () { btn.disabled = false; });
  });
})();
