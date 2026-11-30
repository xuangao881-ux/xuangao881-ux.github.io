/* ==========================================================================
   Yuewei Gao — CSI205TC portfolio
   Vanilla JavaScript: theme persistence, mobile navigation, smooth scrolling,
   scroll-reveal, header state, and footer year.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-navigation");
  var siteHeader = document.querySelector(".site-header");
  var yearElement = document.getElementById("current-year");

  var THEME_KEY = "yg-theme";
  var darkScheme = window.matchMedia("(prefers-color-scheme: dark)");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mobileNavBreakpoint = window.matchMedia("(max-width: 760px)");

  /* ---------- Theme ---------- */
  function readStoredTheme() {
    try {
      var stored = window.localStorage.getItem(THEME_KEY);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* A blocked storage API should never stop the toggle from working. */
    }
  }

  function effectiveTheme() {
    return root.getAttribute("data-theme") || (darkScheme.matches ? "dark" : "light");
  }

  function syncThemeControls() {
    var theme = effectiveTheme();
    var nextTheme = theme === "dark" ? "light" : "dark";

    if (themeToggle) {
      themeToggle.setAttribute("aria-label", "Switch to " + nextTheme + " theme");
      themeToggle.setAttribute("title", "Switch to " + nextTheme + " theme");
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }

    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#0a1210" : "#f4f1e9");
    }
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      storeTheme(theme);
    }
    syncThemeControls();
  }

  if (themeToggle) {
    syncThemeControls();

    themeToggle.addEventListener("click", function () {
      applyTheme(effectiveTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function handleSystemThemeChange() {
    if (readStoredTheme()) {
      return;
    }

    root.removeAttribute("data-theme");
    syncThemeControls();
  }

  if (typeof darkScheme.addEventListener === "function") {
    darkScheme.addEventListener("change", handleSystemThemeChange);
  } else if (typeof darkScheme.addListener === "function") {
    darkScheme.addListener(handleSystemThemeChange);
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== THEME_KEY) {
      return;
    }

    var stored = readStoredTheme();
    if (stored) {
      root.setAttribute("data-theme", stored);
    } else {
      root.removeAttribute("data-theme");
    }
    syncThemeControls();
  });

  /* ---------- Mobile navigation ---------- */
  function setNavOpen(open) {
    if (!navToggle || !nav) {
      return;
    }

    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.setAttribute("data-open", open ? "true" : "false");
  }

  function navIsOpen() {
    return navToggle ? navToggle.getAttribute("aria-expanded") === "true" : false;
  }

  if (navToggle && nav) {
    setNavOpen(false);

    navToggle.addEventListener("click", function () {
      setNavOpen(!navIsOpen());
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!navIsOpen()) {
        return;
      }

      if (nav.contains(event.target) || navToggle.contains(event.target)) {
        return;
      }

      setNavOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !navIsOpen()) {
        return;
      }

      setNavOpen(false);
      navToggle.focus();
    });

    function closeNavAtDesktop() {
      if (!mobileNavBreakpoint.matches) {
        setNavOpen(false);
      }
    }

    if (typeof mobileNavBreakpoint.addEventListener === "function") {
      mobileNavBreakpoint.addEventListener("change", closeNavAtDesktop);
    } else if (typeof mobileNavBreakpoint.addListener === "function") {
      mobileNavBreakpoint.addListener(closeNavAtDesktop);
    }
  }

  /* ---------- Smooth anchor scrolling ---------- */
  var anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      var target;
      try {
        target = document.querySelector(href);
      } catch (error) {
        return;
      }

      if (!target) {
        return;
      }

      event.preventDefault();
      setNavOpen(false);

      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });

      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });

      if (window.history && typeof window.history.pushState === "function") {
        window.history.pushState(null, "", href);
      }
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  function revealAll() {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  if (!("IntersectionObserver" in window) || reducedMotion.matches) {
    revealAll();
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -6% 0px"
      }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", function (event) {
      if (event.matches) {
        revealAll();
      }
    });
  }

  /* ---------- Header state on scroll ---------- */
  if (siteHeader) {
    var scrollQueued = false;

    function updateHeaderState() {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
      scrollQueued = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (scrollQueued) {
          return;
        }

        scrollQueued = true;
        window.requestAnimationFrame(updateHeaderState);
      },
      { passive: true }
    );

    updateHeaderState();
  }

  /* ---------- Footer year ---------- */
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
})();
