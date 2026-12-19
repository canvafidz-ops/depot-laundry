(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* navigasi mobile */
  var burger = $('#burger'), nav = $('#nav');
  function closeNav() { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', o ? 'true' : 'false');
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeNav); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* kalkulator estimasi biaya */
  var cfg = { wa: '', min: 3 };
  try { cfg = JSON.parse($('#cfg').textContent); } catch (e) {}
  var svc = $('#svc'), kg = $('#kg'), total = $('#total'), warn = $('#warn'), cwa = $('#calcwa');
  function rp(n) { return 'Rp ' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function calc() {
    var price = parseInt(svc.value, 10), name = svc.options[svc.selectedIndex].getAttribute('data-n');
    var w = parseFloat(String(kg.value).replace(',', '.'));
    if (isNaN(w) || w <= 0) w = cfg.min;
    var low = w < cfg.min; if (low) w = cfg.min;
    warn.hidden = !low;
    var sum = price * w;
    total.textContent = rp(sum);
    var wtxt = String(w).replace('.', ',');
    var msg = 'Halo Depot Laundry, saya ingin pakai layanan ' + name + ' sekitar ' + wtxt + ' kg (estimasi ' + rp(sum) + ').';
    cwa.setAttribute('href', 'https://wa.me/' + cfg.wa + '?text=' + encodeURIComponent(msg));
  }
  function step(d) {
    var w = parseFloat(String(kg.value).replace(',', '.')); if (isNaN(w)) w = cfg.min;
    kg.value = Math.max(cfg.min, w + d); calc();
  }
  if (svc && kg) {
    svc.addEventListener('change', calc);
    kg.addEventListener('input', calc);
    $('#dec').addEventListener('click', function () { step(-1); });
    $('#inc').addEventListener('click', function () { step(1); });
    calc();
  }

  /* lightbox foto daftar harga */
  var lb = $('#lb'), lbi = $('#lbi'), board = $('#board');
  if (lb && lbi && board) {
    board.addEventListener('click', function () {
      lbi.src = board.getAttribute('data-full');
      lbi.alt = 'Daftar harga laundry di gerai Depot Laundry';
      if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    });
    $('#lbx').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }
})();
