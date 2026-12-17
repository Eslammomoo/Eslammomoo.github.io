/* Eslam Mostafa · portfolio behaviour
   Scroll reveals and the footer year. No dependencies.
   Without JavaScript the page is complete and readable. */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.dataset.delay || 0);
        window.setTimeout(function () { el.classList.add('is-in'); }, delay);
        observer.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });

    items.forEach(function (el) {
      // gentle stagger for items that share a parent block
      if (!el.dataset.delay && el.parentElement) {
        var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList && c.classList.contains('reveal');
        });
        var idx = sibs.indexOf(el);
        if (sibs.length > 1 && idx > 0) el.dataset.delay = String(Math.min(idx, 4) * 70);
      }
      observer.observe(el);
    });
  }

  /* if reveals never fired at all, show everything rather than a blank page */
  window.setTimeout(function () {
    if (document.querySelectorAll('.reveal.is-in').length === 0) {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
        el.classList.add('is-in');
      });
    }
  }, 2500);

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
