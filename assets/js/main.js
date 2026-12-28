(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  $('#year').textContent = new Date().getFullYear();

  /* Scroll progress + nav state */
  var bar = $('#progress'), nav = $('#nav');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', h.scrollTop > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll. After it finishes, the reveal classes are removed so
     they never interfere with hover effects. */
  var items = $$('.reveal');
  function finish(el) {
    setTimeout(function () {
      el.classList.remove('reveal', 'in', 'd1', 'd2', 'd3', 'd4');
    }, 1100);
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); finish(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.remove('reveal'); });
  }

  /* Copy email */
  var copy = $('#copy');
  copy.addEventListener('click', function () {
    var email = 'arun.idevs@gmail.com';
    function done() {
      copy.textContent = 'Copied ✓'; copy.classList.add('done');
      setTimeout(function () { copy.textContent = 'Copy'; copy.classList.remove('done'); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, done);
    } else { done(); }
  });

  /* Stagger cards in the same row */
  $$('.apps .app').forEach(function (el, i) { if (i % 3) el.classList.add('d' + (i % 3) * 2); });

  /* Rotating hero words */
  var swap = $('#swap');
  if (swap && !reduce) {
    var words = ['web apps', 'mobile apps', 'desktop apps'], w = 0;
    setInterval(function () {
      swap.className = 'out';
      setTimeout(function () {
        w = (w + 1) % words.length;
        swap.textContent = words[w];
        swap.className = 'pre';
        void swap.offsetWidth;
        swap.className = '';
      }, 350);
    }, 2400);
  }

  /* Card spotlight follows the pointer */
  $$('.app, .feature').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      el.style.setProperty('--x', (e.clientX - r.left) + 'px');
      el.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });

  /* Timeline fill and active nav link */
  var line = $('.timeline'), links = $$('.nav-links a[href^="#"]:not(.btn)');
  function track() {
    var mid = window.innerHeight * 0.7;
    if (line) {
      var r = line.getBoundingClientRect();
      line.style.setProperty('--fill', reduce ? 1 : Math.max(0, Math.min(1, (mid - r.top) / r.height)));
    }
    links.forEach(function (a) {
      var s = $(a.getAttribute('href')).getBoundingClientRect();
      a.classList.toggle('on', s.top <= mid / 2 && s.bottom > mid / 2);
    });
  }
  window.addEventListener('scroll', track, { passive: true });
  track();
})();
