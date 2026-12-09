(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  const header = document.getElementById("site-header");
  const toggleButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");

  if (!header || !toggleButton || !nav) {
    return;
  }

  const mobileQuery = window.matchMedia("(max-width: 767px)");

  function setMenuState(isOpen) {
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    toggleButton.setAttribute(
      "aria-label",
      isOpen ? "メニューを閉じる" : "メニューを開く"
    );
    nav.classList.toggle("is-open", isOpen);
  }

  function closeMenu(returnFocus) {
    if (toggleButton.getAttribute("aria-expanded") !== "true") {
      return;
    }
    setMenuState(false);
    if (returnFocus) {
      toggleButton.focus();
    }
  }

  toggleButton.addEventListener("click", () => {
    const isCurrentlyOpen = toggleButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isCurrentlyOpen);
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
    if (!mobileQuery.matches) {
      return;
    }
    if (!header.contains(event.target)) {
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
})();
