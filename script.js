(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  const header = document.getElementById("site-header");
  const toggleButton = document.getElementById("menu-toggle");
  const themeButton = document.getElementById("theme-toggle");
  const nav = document.getElementById("site-nav");
  const mobileQuery = window.matchMedia("(max-width: 767px)");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const THEME_STORAGE_KEY = "portfolio-theme";

  const readStoredTheme = () => {
    try {
      const value = window.localStorage.getItem(THEME_STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const saveStoredTheme = (theme) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in private browsing modes
    }
  };

  const getActiveTheme = () => {
    const attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") {
      return attr;
    }
    return darkQuery.matches ? "dark" : "light";
  };

  const syncThemeButton = (theme) => {
    if (!themeButton) {
      return;
    }
    const isDark = theme === "dark";
    const icon = themeButton.querySelector(".theme-toggle-icon");
    const label = themeButton.querySelector(".theme-toggle-label");
    if (icon) {
      icon.textContent = isDark ? "☀" : "☾";
    }
    if (label) {
      label.textContent = isDark ? "Light" : "Dark";
    }
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute(
      "aria-label",
      isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"
    );
  };

  const applyTheme = (theme, persist) => {
    root.setAttribute("data-theme", theme);
    if (persist) {
      saveStoredTheme(theme);
    }
    syncThemeButton(theme);
  };

  const storedTheme = readStoredTheme();
  if (storedTheme) {
    applyTheme(storedTheme, false);
  } else {
    syncThemeButton(getActiveTheme());
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = getActiveTheme() === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
    });
  }

  const handleSystemThemeChange = (event) => {
    if (!readStoredTheme()) {
      syncThemeButton(event.matches ? "dark" : "light");
    }
  };

  if (typeof darkQuery.addEventListener === "function") {
    darkQuery.addEventListener("change", handleSystemThemeChange);
  } else if (typeof darkQuery.addListener === "function") {
    darkQuery.addListener(handleSystemThemeChange);
  }

  if (header && toggleButton && nav) {
    const setMenuState = (isOpen) => {
      toggleButton.setAttribute("aria-expanded", String(isOpen));
      toggleButton.setAttribute(
        "aria-label",
        isOpen ? "メニューを閉じる" : "メニューを開く"
      );
      nav.classList.toggle("is-open", isOpen);
    };

    const closeMenu = (returnFocus) => {
      if (toggleButton.getAttribute("aria-expanded") !== "true") {
        return;
      }
      setMenuState(false);
      if (returnFocus) {
        toggleButton.focus();
      }
    };

    toggleButton.addEventListener("click", () => {
      const isOpen = toggleButton.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileQuery.matches) {
          closeMenu(false);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    });

    document.addEventListener("click", (event) => {
      if (mobileQuery.matches && !header.contains(event.target)) {
        closeMenu(false);
      }
    });

    const handleViewportChange = (event) => {
      if (!event.matches) {
        setMenuState(false);
      }
    };

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleViewportChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(handleViewportChange);
    }
  }

  const revealTargets = Array.from(document.querySelectorAll(".reveal"));
  if (
    revealTargets.length > 0 &&
    !reducedMotionQuery.matches &&
    "IntersectionObserver" in window
  ) {
    document.body.classList.add("reveal-enabled");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    revealTargets.forEach((section) => revealObserver.observe(section));
  } else {
    revealTargets.forEach((section) => section.classList.add("is-visible"));
  }

  if (nav && "IntersectionObserver" in window) {
    const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const linkMap = new Map();

    navLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      if (id) {
        linkMap.set(id, link);
      }
    });

    const sections = Array.from(linkMap.keys())
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const setActiveLink = (activeId) => {
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    if (sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }
})();
