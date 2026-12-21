// qarooni.com — small progressive enhancements. The page works without this file.
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Portrait fallback: show the monogram if the photo file is missing.
  var fig = document.querySelector('.portrait');
  var img = fig && fig.querySelector('img');
  if (img) {
    var fail = function () { fig.classList.add('no-photo'); };
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  }

  // Reveal sections as they enter the viewport.
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach(function (el) { io.observe(el); });

  // Safety net: never leave content hidden if the observer does not fire.
  setTimeout(function () {
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) el.classList.add('in');
    });
  }, 1500);
})();
