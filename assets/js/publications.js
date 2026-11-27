(function () {
  var list = document.getElementById('pub-list');
  if (!list) return;
  var cards = Array.prototype.slice.call(list.querySelectorAll('.pub-card'));
  var q = document.getElementById('pub-q');
  var sortSel = document.getElementById('pub-sort');
  var filters = Array.prototype.slice.call(document.querySelectorAll('.pub-filter'));
  var countEl = document.getElementById('pub-count');
  var emptyEl = document.getElementById('pub-empty');
  var toast = document.getElementById('pub-toast');
  var current = 'all';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Quartile / preprint badges from the venue text */
  cards.forEach(function (c) {
    var b = c.querySelector('.pub-badge--rank');
    var v = b.getAttribute('data-venue') || '';
    var m = v.match(/Q([1-4])/);
    if (m) { b.textContent = 'Q' + m[1]; b.className += ' pub-badge--q' + m[1]; b.hidden = false; }
    else if (/preprint/i.test(v)) { b.textContent = 'Preprint'; b.className += ' pub-badge--pre'; b.hidden = false; }
    /* highlight the site owner's name in the author line */
    var a = c.querySelector('.pub-card__authors');
    if (a) {
      var txt = a.textContent;
      var title = (c.querySelector('.pub-card__title').textContent || '').trim().toLowerCase().slice(0, 24);
      var cut = title ? txt.toLowerCase().indexOf(title) : -1;
      if (cut > 0) txt = txt.slice(0, cut);
      txt = txt.replace(/[\s,]+$/, '');
      a.textContent = txt;
      a.innerHTML = a.innerHTML.replace(/(Sajeeb Kumar Ray|S\.\s?K\.\s?Ray|SK Ray)/g, '<mark>$1</mark>');
    }
    c.setAttribute('data-text', c.textContent.toLowerCase().replace(/\s+/g, ' '));
  });

  function render() {
    var term = (q.value || '').trim().toLowerCase();
    var dir = sortSel.value === 'old' ? 1 : -1;
    var shown = cards.filter(function (c) {
      var okType = current === 'all' || c.getAttribute('data-type') === current;
      var okText = !term || c.getAttribute('data-text').indexOf(term) !== -1;
      c.hidden = !(okType && okText);
      return okType && okText;
    }).sort(function (a, b) {
      return dir * (+a.getAttribute('data-date') - +b.getAttribute('data-date'));
    });

    /* rebuild year dividers */
    Array.prototype.slice.call(list.querySelectorAll('.pub-year')).forEach(function (y) { y.remove(); });
    var lastYear = null;
    shown.forEach(function (c) {
      var y = c.getAttribute('data-year');
      if (y !== lastYear) {
        var h = document.createElement('div');
        h.className = 'pub-year';
        h.innerHTML = '<span>' + y + '</span>';
        list.appendChild(h);
        lastYear = y;
      }
      list.appendChild(c);
    });
    cards.forEach(function (c) { if (c.hidden) list.appendChild(c); });

    countEl.textContent = 'Showing ' + shown.length + ' of ' + cards.length + ' publications';
    emptyEl.hidden = shown.length !== 0;
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      current = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      render();
    });
  });
  q.addEventListener('input', render);
  sortSel.addEventListener('change', render);
  document.getElementById('pub-reset').addEventListener('click', function () {
    q.value = ''; filters[0].click();
  });

  /* Copy citation */
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 1800);
  }
  list.addEventListener('click', function (e) {
    var btn = e.target.closest('.pub-cite');
    if (!btn) return;
    var text = btn.getAttribute('data-cite');
    var done = function () {
      var s = btn.querySelector('span');
      s.textContent = 'Copied';
      btn.classList.add('is-done');
      setTimeout(function () { s.textContent = 'Cite'; btn.classList.remove('is-done'); }, 1600);
      showToast('Citation copied to clipboard');
    };
    var legacy = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { done(); } else { window.prompt('Copy citation:', text); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, legacy);
    } else {
      legacy();
    }
  });

  /* Count-up stats */
  if (!reduce) {
    document.querySelectorAll('.pub-stats b[data-count]').forEach(function (el) {
      var end = +el.getAttribute('data-count'), t0 = null;
      el.textContent = '0';
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / 900, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* Reveal cards as they scroll into view */
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -40px 0px' });
    cards.forEach(function (c) { c.classList.add('will-reveal'); io.observe(c); });
  }

  render();
})();
