(function () {
  'use strict';

  // 滚动渐显
  var rvs = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }
  // 兜底：无论观察器是否触发，1.2 秒后全部显示，避免内容被隐藏
  setTimeout(function () {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }, 1200);

  // 栏目筛选
  var fbox = document.querySelector('.filters');
  if (fbox) {
    var cards = document.querySelectorAll('[data-tag]');
    fbox.addEventListener('click', function (ev) {
      var btn = ev.target.closest('button');
      if (!btn) return;
      fbox.querySelectorAll('button').forEach(function (b) { b.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.getAttribute('data-f');
      cards.forEach(function (c) {
        var show = (f === 'all' || c.getAttribute('data-tag') === f);
        c.style.display = show ? '' : 'none';
      });
    });
  }

  // 回到顶部
  var top = document.querySelector('.totop');
  if (top) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) { top.classList.add('show'); } else { top.classList.remove('show'); }
    }, { passive: true });
    top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();