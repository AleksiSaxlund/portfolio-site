// Shrinks the sticky top bar slightly once the page is scrolled down.
// CSS does the animation (see .site-header.is-scrolled in css/style.css).
//
// Two thresholds (hysteresis): the bar shrinks after SHRINK_AT px and grows
// back only below GROW_AT px. When the bar gets shorter, the content below it
// moves up and the browser may nudge the scroll position; the gap between the
// thresholds keeps that nudge from toggling the bar back and forth.
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  if (!header) return;

  var SHRINK_AT = 48;
  var GROW_AT = 8;
  var scrolled = false;
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY;
    if (!scrolled && y > SHRINK_AT) {
      scrolled = true;
      header.classList.add("is-scrolled");
    } else if (scrolled && y < GROW_AT) {
      scrolled = false;
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  update(); // page may load already scrolled (reload, anchor link)
})();
