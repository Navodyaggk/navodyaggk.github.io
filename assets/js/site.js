// phone menu
document.querySelectorAll('.menubtn').forEach(function (b) {
  var l = document.getElementById('menu');
  function set(o) { l.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }
  b.addEventListener('click', function (e) { e.stopPropagation(); set(!l.classList.contains('open')); });
  document.addEventListener('click', function () { set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
});
// 3D pictures that open and close
document.querySelectorAll('.viewer').forEach(function (v) {
  var b = v.querySelector('.toggle');
  b.addEventListener('click', function () { b.textContent = v.classList.toggle('shut') ? v.dataset.open : v.dataset.close; });
});
// picture slides on the first featured project
document.querySelectorAll('.slides').forEach(function (box) {
  var im = box.querySelectorAll('.slide'); if (im.length < 2) return;
  var d = document.createElement('div'); d.className = 'dots';
  im.forEach(function (x, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show picture ' + (i + 1) + ': ' + x.alt); b.appendChild(document.createElement('span'));
    b.addEventListener('click', function () { show(i); }); d.appendChild(b);
  });
  function show(n) { im.forEach(function (x, i) { x.classList.toggle('on', i === n); x.setAttribute('aria-hidden', i !== n); d.children[i].setAttribute('aria-pressed', i === n); }); }
  box.appendChild(d); show(0);
});
// project cards: categories, pages of six, show all
(function () {
  var sec = document.getElementById('all'); if (!sec) return;
  var track = sec.querySelector('.track'), cards = Array.prototype.slice.call(sec.querySelectorAll('.card')), cats = sec.querySelector('.cats'), btns = cats.querySelectorAll('button'),
    more = document.getElementById('showall'), prev = sec.querySelector('.prev'), next = sec.querySelector('.next'), count = sec.querySelector('.count'), cat = '', at = 0, full = false, pages = [];
  function build() {
    var list = cards.filter(function (c) { return !cat || c.dataset.cat === cat; }), size = full ? 999 : 6; track.textContent = ''; pages = []; at = 0;
    for (var i = 0; i < list.length; i += size) { var p = document.createElement('div'); p.className = 'page'; list.slice(i, i + size).forEach(function (c) { p.appendChild(c); }); track.appendChild(p); pages.push(p); }
    btns.forEach(function (b) { var on = b.dataset.c === cat; b.className = 'btn ' + (on ? 'dark' : 'light'); b.setAttribute('aria-pressed', on); });
    more.firstElementChild.textContent = full ? 'Show fewer' : 'Show all ' + cards.length; more.hidden = cards.length <= 6; go(0);
  }
  function go(n) {
    at = n; track.style.transform = 'translateX(' + -100 * n + '%)'; prev.hidden = next.hidden = count.hidden = pages.length < 2; prev.disabled = !n; next.disabled = n >= pages.length - 1; count.textContent = (n + 1) + ' / ' + pages.length;
    pages.forEach(function (p, i) { p.querySelectorAll('a').forEach(function (a) { a.tabIndex = i === n ? 0 : -1; }); });
  }
  cats.hidden = btns.length < 3;
  btns.forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.c; build(); }); });
  more.addEventListener('click', function () { full = !full; cat = ''; build(); });
  prev.addEventListener('click', function () { go(at - 1); }); next.addEventListener('click', function () { go(at + 1); });
  build();
})();
