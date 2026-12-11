// Highlights the nav link for the section currently on screen (home page).
// Sets aria-current on the active link; css/style.css styles [aria-current].
//
// Which link is active:
// - At the top: Home, as long as the intro (the name) is still visible below
//   the top bar.
// - Otherwise: the last section whose top has scrolled above a line about a
//   third of the way down the viewport.
// - At the very bottom of the page: the last section. Short final sections
//   (Contact) can never scroll up to that line, so they'd never activate.
// - After clicking a nav link (or arriving via index.html#section): that link,
//   even if the page can't scroll far enough to bring the section to the top.
//   This lock lasts until the visitor scrolls themselves (wheel, touch or a
//   scrolling key).
(function () {
  "use strict";

  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  function stripIndex(path) {
    return path.replace(/index\.html$/, "");
  }

  function isThisPage(url) {
    return url.origin === location.origin &&
      stripIndex(url.pathname) === stripIndex(location.pathname);
  }

  var home = null;
  var items = [];

  Array.prototype.forEach.call(nav.querySelectorAll("a[href]"), function (link) {
    var url = new URL(link.href, location.href);
    if (!isThisPage(url)) return;
    // Home: either a plain link to this page or a link to #top
    if (!url.hash || url.hash === "#top") {
      home = link;
      return;
    }
    var section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (section) items.push({ link: link, section: section });
  });

  if (!items.length) return; // not the home page: nothing to track

  var links = items.map(function (item) { return item.link; });
  if (home) links.push(home);

  var current = null;
  var locked = false;
  var ticking = false;

  function setActive(link) {
    if (link === current) return;
    links.forEach(function (a) { a.removeAttribute("aria-current"); });
    if (link) link.setAttribute("aria-current", link === home ? "page" : "location");
    current = link;
  }

  var header = document.querySelector(".site-header");
  var intro = document.querySelector("main > .intro");

  function pick() {
    var doc = document.documentElement;
    // A few px of slack: mobile browsers can stop a fraction short of the end
    var atBottom = Math.ceil(window.innerHeight + window.scrollY) >= doc.scrollHeight - 4;
    if (atBottom) return items[items.length - 1].link;

    // Home while the intro (the name) is still visible below the top bar
    if (home && intro && header &&
        intro.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom) {
      return home;
    }

    var line = Math.max(120, window.innerHeight * 0.35);
    var active = home;
    items.forEach(function (item) {
      if (item.section.getBoundingClientRect().top <= line) active = item.link;
    });
    return active;
  }

  function update() {
    ticking = false;
    if (!locked) setActive(pick());
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function unlock() {
    if (locked) {
      locked = false;
      onScroll();
    }
  }

  items.forEach(function (item) {
    item.link.addEventListener("click", function () {
      locked = true;
      setActive(item.link);
    });
  });

  if (home) {
    home.addEventListener("click", function () {
      locked = true;
      setActive(home);
    });
  }

  // Scrolling by hand releases the lock: wheel, touch, or a scrolling key.
  // (Tab and Enter don't scroll, so they leave a clicked link highlighted.)
  var SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
  ["wheel", "touchstart"].forEach(function (type) {
    window.addEventListener(type, unlock, { passive: true });
  });
  window.addEventListener("keydown", function (event) {
    if (SCROLL_KEYS.indexOf(event.key) !== -1) unlock();
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  var fromHash = null;
  items.forEach(function (item) {
    if ("#" + item.section.id === location.hash) fromHash = item;
  });
  if (fromHash) {
    locked = true;
    setActive(fromHash.link);
  } else {
    update();
  }

  // Arrived with an address like /portfolio-site/#projects (e.g. from a
  // project page's "All projects" link): once the browser has scrolled there,
  // drop the "#projects" so the address stays clean. Waiting for "load" keeps
  // the browser's own jump to the section from being cancelled.
  function cleanHash() {
    if (location.hash) {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
  }
  if (document.readyState === "complete") {
    cleanHash();
  } else {
    window.addEventListener("load", cleanHash);
  }
})();
