/* ============================================================================
   site.js — the ONLY JavaScript on the whole website (~1 KB).
   Everything else (menus, animations, layout) is plain HTML + CSS.
   This script adds ONE enhancement: "scroll-spy" — as you scroll down a page
   that has a "jump to" bar, the pill for the section you're reading lights up.
   If this script never loads, the site still works fully.
   ============================================================================ */

// Wrap everything in an immediately-run function so our variables stay private
// (they cannot collide with anything else on the page).
(function () {
  // Find every "jump to" navigation bar on the page (marked with data-jumpnav).
  var bars = document.querySelectorAll('[data-jumpnav]');
  // If the page has none, stop immediately — nothing to do.
  if (!bars.length || !('IntersectionObserver' in window)) return;

  // For each jump bar found, wire up the scroll-spy.
  bars.forEach(function (bar) {
    // Collect the pill links inside this bar.
    var links = Array.prototype.slice.call(bar.querySelectorAll('a[href^="#"]'));

    // ------------------------------------------------------------------------
    // FUNCTION: setCurrent
    // PURPOSE : Mark exactly one pill as the "current section".
    // INPUT   : id — the id (without #) of the section now in view.
    // OUTPUT  : the matching link gets aria-current="location" (which CSS styles
    //           in Ember and screen readers announce); all others lose it.
    // ------------------------------------------------------------------------
    function setCurrent(id) {
      // Check each link in turn.
      links.forEach(function (a) {
        // Does this link point at the section that just became current?
        if (a.getAttribute('href') === '#' + id) {
          // Yes: mark it as the current location.
          a.setAttribute('aria-current', 'location');
        } else {
          // No: make sure it is not marked.
          a.removeAttribute('aria-current');
        }
      });
    }

    // Create the observer that watches the sections.
    var observer = new IntersectionObserver(
      // Callback: runs whenever a watched section crosses the "reading line".
      function (entries) {
        // Look at each section that just changed visibility.
        entries.forEach(function (entry) {
          // Only react when it entered the reading band (not when it left).
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      // rootMargin shrinks the viewport to a thin band ~25–45% from the top, so
      // the "current" section is the one at reading height, not just peeking in.
      { rootMargin: '-25% 0px -55% 0px' }
    );

    // Tell the observer to watch the section behind every pill.
    links.forEach(function (a) {
      // Look up the section whose id matches the link's #target.
      var target = document.getElementById(a.getAttribute('href').slice(1));
      // If it exists, start watching it.
      if (target) observer.observe(target);
    });
  });
})();
