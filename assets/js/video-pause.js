/* Видео на сайтах Авиаполис-Тура: ролик ставится на паузу, когда ушёл с экрана,
   и продолжает играть, когда снова виден. Так страница не тратит силы на невидимые ролики
   и меньше подлагивает при прокрутке. Ролики без autoplay только ставятся на паузу:
   их запуском занимаются скрипты блоков. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (v.autoplay && v.paused && (v.currentSrc || v.src)) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, { rootMargin: '100px 0px' });
  function watch(v) {
    if (seen) { if (seen.has(v)) return; seen.add(v); }
    else { if (v.__avtw) return; v.__avtw = 1; }
    io.observe(v);
  }
  function scan(root) {
    if (root.tagName === 'VIDEO') watch(root);
    if (root.querySelectorAll) root.querySelectorAll('video').forEach(watch);
  }
  function start() {
    scan(document);
    if ('MutationObserver' in window) {
      new MutationObserver(function (ms) {
        ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  /* вкладка свёрнута — все ролики на паузу, вернулись — видимые продолжают */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) document.querySelectorAll('video').forEach(function (v) { if (!v.paused) { v.pause(); v.__avth = 1; } });
    else document.querySelectorAll('video').forEach(function (v) {
      if (!v.__avth) return; v.__avth = 0;
      var r = v.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    });
  });
})();
