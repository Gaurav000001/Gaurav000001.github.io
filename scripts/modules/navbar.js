import { site } from "../data/site.js";

/** Resume button animation, navbar compacting and the mobile menu. */
export function initNavbar() {
  initResumeButton();
  initCompactNavbar();
  initMobileMenu();
}

function initResumeButton() {
  const resumeButton = document.querySelector(".resume-button");
  if (!resumeButton) return;

  const downloadIcon = document.createElement("i");
  downloadIcon.className = "fa-regular fa-circle-down";
  downloadIcon.setAttribute("aria-hidden", "true");

  resumeButton.addEventListener("mouseenter", () => {
    resumeButton.replaceChildren(downloadIcon);
  });

  resumeButton.addEventListener("mouseleave", () => {
    resumeButton.textContent = "Resume";
  });

  resumeButton.addEventListener("click", () => {
    window.open(site.resume.downloadUrl, "_blank", "noopener");
  });
}

function initCompactNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const collapse = navbar.querySelector(".navbar-collapse");
  const toggler = navbar.querySelector(".navbar-toggler");

  const EXPAND_TOP = 100;
  const COMPACT_AFTER = 180;
  const TRAVEL_TRIGGER = 40;
  const TRANSITION_MS = 360;
  const HOLD_DISTANCE = 28;

  let lastY = Math.max(window.scrollY || 0, 0);
  let travel = 0;
  let holdUntil = 0;
  let lockedUntil = 0;
  let compact = false;

  const menuIsOpen = () => Boolean(collapse && collapse.classList.contains("show"));
  const now = () => (window.performance ? performance.now() : Date.now());

  function apply(next) {
    if (compact === next) return;

    compact = next;
    navbar.classList.toggle("is-compact", next);
    travel = 0;
    // Play one direction to completion before considering the opposite one.
    lockedUntil = now() + TRANSITION_MS;
  }

  function update() {
    const y = Math.max(window.scrollY || 0, 0);
    const delta = y - lastY;
    lastY = y;

    if (menuIsOpen()) {
      apply(false);
      return;
    }

    if (y <= EXPAND_TOP) {
      holdUntil = 0;
      apply(false);
      return;
    }

    // A tap expanded the bar; keep it open until the page actually moves.
    if (holdUntil && Math.abs(y - holdUntil) < HOLD_DISTANCE) return;
    holdUntil = 0;

    if (now() < lockedUntil) return;

    // Accumulate in the current direction only, so trackpad jitter cannot
    // start and cancel an animation halfway through.
    if (delta > 0) {
      travel = Math.max(travel, 0) + delta;
    } else if (delta < 0) {
      travel = Math.min(travel, 0) + delta;
    }

    if (!compact && y > COMPACT_AFTER && travel >= TRAVEL_TRIGGER) {
      apply(true);
    } else if (compact && travel <= -TRAVEL_TRIGGER) {
      apply(false);
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });

  // Tapping the compact bar restores its full size without moving the page.
  navbar.addEventListener("click", (event) => {
    if (!compact) return;
    if (event.target.closest(".navbar-toggler")) return;

    apply(false);
    holdUntil = Math.max(window.scrollY || 0, 1);
  });

  toggler?.addEventListener("click", () => apply(false));

  update();
}

function initMobileMenu() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const collapse = navbar.querySelector(".navbar-collapse");
  const toggler = navbar.querySelector(".navbar-toggler");
  if (!collapse || !toggler) return;

  const isOpen = () => collapse.classList.contains("show");

  function setMenu(open) {
    const Collapse = window.bootstrap && window.bootstrap.Collapse;

    if (Collapse) {
      Collapse.getOrCreateInstance(collapse)[open ? "show" : "hide"]();
      return;
    }

    collapse.classList.toggle("show", open);
    toggler.setAttribute("aria-expanded", String(open));
    toggler.classList.toggle("collapsed", !open);
  }

  // Bootstrap's collapse data-api owns the open/close toggle. Only add a
  // fallback when Bootstrap is unavailable (offline, blocked CDN).
  if (!window.bootstrap || !window.bootstrap.Collapse) {
    toggler.addEventListener("click", (event) => {
      event.preventDefault();
      setMenu(!isOpen());
    });
  }

  // Choosing a destination (or Resume) closes the menu.
  collapse.addEventListener("click", (event) => {
    if (event.target.closest("a") && isOpen()) setMenu(false);
  });

  // Tapping anywhere outside also closes it.
  document.addEventListener("click", (event) => {
    if (!isOpen() || event.target.closest("#navbar")) return;
    setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setMenu(false);
    toggler.focus();
  });

  const desktop = window.matchMedia("(min-width: 992px)");
  const onBreakpointChange = (event) => {
    if (event.matches && isOpen()) setMenu(false);
  };

  if (desktop.addEventListener) {
    desktop.addEventListener("change", onBreakpointChange);
  } else {
    desktop.addListener(onBreakpointChange);
  }
}
