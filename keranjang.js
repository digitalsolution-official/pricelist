/* Keranjang order Digital Solution — pilih beberapa paket, checkout jadi satu pesan WhatsApp */
(function () {
  if (typeof APPS === 'undefined' || typeof STORE === 'undefined') return;
  var KEY = 'dsCart';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];

  function rupiah(n) { return n == null ? 'Tanya Admin' : 'Rp ' + n.toLocaleString('id-ID'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function count() { return cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  var PROMO_DISKON = 0.2; // Promo Nataru 20% tanpa minimum belanja
  var PROMO_END = new Date('2026-12-25T19:58:00+07:00').getTime(); // berakhir 10 jam sejak 09.58 WIB
  function promoAktif() { return Date.now() < PROMO_END; }
  function subtotal() {
    return cart.reduce(function (n, i) { return n + (i.p == null ? 0 : i.p * i.qty); }, 0);
  }
  function diskon() { return promoAktif() ? Math.round(subtotal() * PROMO_DISKON) : 0; }
  function total() { return subtotal() - diskon(); }
  function adaTanyaAdmin() { return cart.some(function (i) { return i.p == null; }); }

  /* ---------- UI ---------- */
  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'cart-fab';
  fab.setAttribute('aria-label', 'Buka keranjang');
  fab.innerHTML = '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M3 4h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.2L21 8H6"/><circle cx="10" cy="21" r="1.4" fill="currentColor"/><circle cx="18" cy="21" r="1.4" fill="currentColor"/></svg>' +
    '<span>Keranjang</span><span class="cart-badge" id="cartBadge">0</span>';
  document.body.appendChild(fab);

  var overlay = document.createElement('div');
  overlay.className = 'cart-overlay';
  overlay.innerHTML =
    '<div class="cart-drawer" role="dialog" aria-label="Keranjang order">' +
      '<div class="cart-head"><h3>Keranjang Order</h3>' +
      '<button type="button" class="cart-close" aria-label="Tutup keranjang">×</button></div>' +
      '<div class="cart-items" id="cartItems"></div>' +
      '<div class="cart-foot">' +
        '<div class="cart-row"><span>Subtotal</span><span id="cartSubtotal">Rp 0</span></div>' +
        '<div class="cart-row disc"><span>Diskon Nataru 20%</span><span id="cartDiskon">-Rp 0</span></div>' +
        '<div class="cart-total"><span>Total</span><b id="cartTotal">Rp 0</b></div>' +
        '<p class="cart-note" id="cartNote"></p>' +
        '<a class="btn btn-wa cart-checkout" id="cartCheckout" target="_blank" rel="noopener" href="#">Order via WhatsApp</a>' +
        '<button type="button" class="cart-clear" id="cartClear">Kosongkan keranjang</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  var badge = fab.querySelector('#cartBadge');
  var itemsEl = overlay.querySelector('#cartItems');
  var totalEl = overlay.querySelector('#cartTotal');
  var noteEl = overlay.querySelector('#cartNote');
  var checkoutEl = overlay.querySelector('#cartCheckout');

  function waText() {
    var lines = cart.map(function (i, idx) {
      return (idx + 1) + '. ' + i.app + ' — ' + i.group + ' — ' + i.d +
        (i.f ? ' (' + i.f + ')' : '') + ' ×' + i.qty + ' = ' +
        (i.p == null ? 'Tanya Admin' : rupiah(i.p * i.qty));
    });
    var text = STORE.waGreeting + '\n\n' + lines.join('\n') +
      '\n\nSubtotal: ' + rupiah(subtotal()) +
      '\nDiskon Nataru 20%: -' + rupiah(diskon()) +
      '\nTotal: ' + rupiah(total()) + (adaTanyaAdmin() ? ' + item tanya admin' : '') +
      '\n\nTerima kasih!';
    return 'https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function render() {
    badge.textContent = count();
    fab.classList.toggle('show', count() > 0);
    if (!cart.length) {
      itemsEl.innerHTML = '<p class="cart-empty">Keranjang masih kosong.<br>Buka aplikasi, lalu klik <b>+ Keranjang</b> di paket yang kamu mau.</p>';
    } else {
      itemsEl.innerHTML = cart.map(function (i, idx) {
        return '<div class="cart-item">' +
          '<div class="cart-item-info"><b>' + esc(i.app) + '</b>' +
          '<small>' + esc(i.group) + ' · ' + esc(i.d) + (i.f ? ' (' + esc(i.f) + ')' : '') + '</small>' +
          '<span class="cart-item-price">' + rupiah(i.p) + (i.p == null ? '' : ' / item') + '</span></div>' +
          '<div class="cart-qty">' +
            '<button type="button" data-dec="' + idx + '" aria-label="Kurangi">−</button>' +
            '<span>' + i.qty + '</span>' +
            '<button type="button" data-inc="' + idx + '" aria-label="Tambah">+</button>' +
          '</div>' +
          '<button type="button" class="cart-del" data-del="' + idx + '" aria-label="Hapus item">×</button>' +
        '</div>';
      }).join('');
    }
    overlay.querySelector('#cartSubtotal').textContent = rupiah(subtotal());
    overlay.querySelector('#cartDiskon').textContent = '-' + rupiah(diskon());
    totalEl.textContent = rupiah(total());
    noteEl.textContent = adaTanyaAdmin()
      ? 'Ada item harga tanya admin, total akhir dikonfirmasi admin di WhatsApp.'
      : (cart.length ? 'Total di atas belum termasuk biaya lain bila ada, dikonfirmasi admin.' : '');
    checkoutEl.href = cart.length ? waText() : '#';
    checkoutEl.classList.toggle('disabled', !cart.length);
    save();
  }

  function open() { overlay.classList.add('open'); document.body.classList.add('lock'); }
  function close() { overlay.classList.remove('open'); document.body.classList.remove('lock'); }
  fab.addEventListener('click', open);
  overlay.querySelector('.cart-close').addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  itemsEl.addEventListener('click', function (e) {
    var inc = e.target.closest('[data-inc]');
    var dec = e.target.closest('[data-dec]');
    var del = e.target.closest('[data-del]');
    if (inc) cart[+inc.dataset.inc].qty++;
    else if (dec) {
      var i = +dec.dataset.dec;
      cart[i].qty--;
      if (cart[i].qty < 1) cart.splice(i, 1);
    } else if (del) cart.splice(+del.dataset.del, 1);
    else return;
    render();
  });

  overlay.querySelector('#cartClear').addEventListener('click', function () {
    if (cart.length && confirm('Kosongkan keranjang?')) { cart = []; render(); }
  });
  checkoutEl.addEventListener('click', function (e) { if (!cart.length) e.preventDefault(); });

  /* Tombol + Keranjang di modal paket (dibuat app.js) */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-cart-add]');
    if (!btn) return;
    var app = APPS.find(function (a) { return a.id === btn.dataset.appId; });
    if (!app) return;
    var g = app.plans[+btn.dataset.groupIdx];
    var i = g && g.items[+btn.dataset.itemIdx];
    if (!i) return;
    var key = app.id + '|' + g.group + '|' + i.d;
    var found = cart.find(function (c) { return c.key === key; });
    if (found) found.qty++;
    else cart.push({ key: key, app: app.name, group: g.group, d: i.d, f: i.f || '', p: i.p, qty: 1 });
    render();
    var old = btn.textContent;
    btn.textContent = '✓ Masuk';
    btn.disabled = true;
    setTimeout(function () { btn.textContent = old; btn.disabled = false; }, 900);
  });

  /* Hitung mundur promo di banner */
  var cdEl = document.getElementById('promoCountdown');
  var bannerEl = document.querySelector('.promo-banner');
  function tickPromo() {
    var sisa = PROMO_END - Date.now();
    if (sisa <= 0) {
      if (bannerEl) bannerEl.style.display = 'none';
      var row = overlay.querySelector('.cart-row.disc');
      if (row) row.style.display = 'none';
      render();
      return;
    }
    if (cdEl) {
      var d = Math.floor(sisa / 1000);
      var j = String(Math.floor(d / 3600)).padStart(2, '0');
      var m = String(Math.floor(d % 3600 / 60)).padStart(2, '0');
      var dt = String(d % 60).padStart(2, '0');
      cdEl.textContent = j + ':' + m + ':' + dt;
    }
    setTimeout(tickPromo, 1000);
  }
  tickPromo();

  render();
})();
