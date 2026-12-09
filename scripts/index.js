/*
 * AUTO-GENERATED FILE - do not edit directly.
 * Source: scripts/main.js and scripts/modules/*.js
 * Rebuild with: npm run build
 */
(() => {
  // scripts/modules/about-tabs.js
  function initAboutTabs() {
    const tabLinks = [...document.querySelectorAll(".tab-links")];
    const tabPanels = [...document.querySelectorAll(".tab-contents")];
    if (tabLinks.length === 0 || tabPanels.length === 0) return;
    function activateTab(activeLink, moveFocus = false) {
      const targetId = activeLink.dataset.tabTarget;
      const targetPanel = targetId ? document.getElementById(targetId) : null;
      if (!targetPanel) return;
      tabLinks.forEach((link) => {
        const isActive = link === activeLink;
        link.classList.toggle("active-link", isActive);
        link.setAttribute("aria-selected", String(isActive));
        link.setAttribute("tabindex", isActive ? "0" : "-1");
      });
      tabPanels.forEach((panel) => panel.classList.remove("active-tab"));
      targetPanel.classList.add("active-tab");
      if (moveFocus) activeLink.focus();
    }
    tabLinks.forEach((link, index) => {
      link.addEventListener("click", () => activateTab(link));
      link.addEventListener("keydown", (event) => {
        const nextIndex = {
          ArrowRight: index + 1,
          ArrowLeft: index - 1,
          Home: 0,
          End: tabLinks.length - 1
        }[event.key];
        if (nextIndex === void 0) return;
        event.preventDefault();
        const nextLink = tabLinks[(nextIndex + tabLinks.length) % tabLinks.length];
        activateTab(nextLink, true);
      });
    });
    document.querySelectorAll("[data-about-tab]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const link = document.getElementById(`${trigger.dataset.aboutTab}-tab`);
        if (link) activateTab(link);
      });
    });
  }

  // scripts/modules/github-stats.js
  function initGithubStats() {
    const images = document.querySelectorAll(".stat-card img");
    const markUnavailable = (image) => {
      const card = image.closest(".stat-card");
      if (!card) {
        return;
      }
      card.classList.add("is-unavailable");
      card.setAttribute("data-label", image.alt || "GitHub statistics");
      image.hidden = true;
    };
    images.forEach((image) => {
      if (image.complete && image.naturalWidth === 0) {
        markUnavailable(image);
        return;
      }
      image.addEventListener("error", () => markUnavailable(image), {
        once: true
      });
    });
  }

  // scripts/data/site.js
  var site = {
    brand: "GAURAV",
    fullName: "Gaurav Ganguly",
    title: "Gaurav Ganguly",
    resume: {
      file: "./Resume/Gaurav_Ganguly_Resume.pdf",
      downloadUrl: "https://drive.google.com/file/d/1S8nqpKJWjNnIg9iYQ-FpHbYRkq7MSCkh/view?usp=sharing"
    },
    typedStrings: [
      "Web Developer.",
      "Full-Stack Developer.",
      "Backend Developer.",
      "active Listener.",
      "Quick Learner."
    ],
    tagline: "Learning and leveling up",
    copyright: "\xA92024 | All Rights Reserved",
    githubUsername: "gaurav000001",
    socials: [
      {
        label: "Email Gaurav",
        href: "mailto:gangulygaurav166@gmail.com",
        icon: "fa-regular fa-envelope"
      },
      {
        label: "Gaurav on GitHub",
        href: "https://github.com/Gaurav000001",
        icon: "fa-brands fa-github"
      },
      {
        label: "Gaurav on LinkedIn",
        href: "https://www.linkedin.com/in/gaurav-ganguly-bb7ba9246/",
        icon: "fa-brands fa-linkedin-in"
      },
      {
        label: "Gaurav on LeetCode",
        href: "https://leetcode.com/u/Gaurav000001/",
        // LeetCode is a Pro-only Font Awesome brand, so the logo is inlined instead.
        svgPath: "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"
      }
    ],
    bestSkills: [
      { label: "Java", icon: "fa-brands fa-java" },
      { label: "Python", icon: "fa-brands fa-python" },
      { label: "JavaScript", icon: "fa-brands fa-js" },
      { label: "React.js", icon: "fa-brands fa-react" },
      { label: "Node.js", icon: "fa-brands fa-node-js" },
      { label: "PHP", icon: "fa-brands fa-php" }
    ]
  };

  // scripts/modules/hero-typing.js
  function initHeroTyping() {
    const target = document.querySelector("#dynamic-text");
    if (!target || typeof window.Typed === "undefined") return;
    new window.Typed(target, {
      strings: site.typedStrings,
      typeSpeed: 50,
      backSpeed: 30,
      loop: true
    });
  }

  // scripts/modules/navbar.js
  function initNavbar() {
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
    const now = () => window.performance ? performance.now() : Date.now();
    function apply(next) {
      if (compact === next) return;
      compact = next;
      navbar.classList.toggle("is-compact", next);
      travel = 0;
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
      if (holdUntil && Math.abs(y - holdUntil) < HOLD_DISTANCE) return;
      holdUntil = 0;
      if (now() < lockedUntil) return;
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
    navbar.addEventListener("click", (event) => {
      if (!compact) return;
      if (event.target.closest(".navbar-toggler")) return;
      apply(false);
      holdUntil = Math.max(window.scrollY || 0, 1);
    });
    toggler == null ? void 0 : toggler.addEventListener("click", () => apply(false));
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
    if (!window.bootstrap || !window.bootstrap.Collapse) {
      toggler.addEventListener("click", (event) => {
        event.preventDefault();
        setMenu(!isOpen());
      });
    }
    collapse.addEventListener("click", (event) => {
      if (event.target.closest("a") && isOpen()) setMenu(false);
    });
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

  // scripts/modules/projects-rail.js
  function initProjectsRail() {
    const rail = document.querySelector(".projects-list");
    const track = document.getElementById("projects-track");
    if (!rail || !track) return;
    const arrows = [...rail.querySelectorAll(".projects-arrow")];
    const prev = rail.querySelector('[data-projects-dir="-1"]');
    const next = rail.querySelector('[data-projects-dir="1"]');
    if (!prev || !next) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function step() {
      const firstCard = track.querySelector(".project-card");
      if (!firstCard) return track.clientWidth * 0.9;
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
      return firstCard.getBoundingClientRect().width + gap;
    }
    function update() {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const hasOverflow = maxScroll > 1;
      rail.classList.toggle("has-no-scroll", !hasOverflow);
      prev.disabled = !hasOverflow || track.scrollLeft <= 4;
      next.disabled = !hasOverflow || track.scrollLeft >= maxScroll - 4;
    }
    function scrollByDirection(direction) {
      track.scrollBy({
        left: direction * step(),
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    }
    for (const arrow of arrows) {
      arrow.addEventListener("click", () => {
        scrollByDirection(Number(arrow.dataset.projectsDir) || 1);
      });
    }
    let frame = 0;
    function scheduleUpdate() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    }
    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    if ("ResizeObserver" in window) {
      new ResizeObserver(scheduleUpdate).observe(track);
    }
    update();
  }

  // scripts/modules/scroll-to-top.js
  function initScrollToTop() {
    const button = document.getElementById("myBtn");
    if (!button) return;
    function updateVisibility() {
      const scrolled = document.body.scrollTop > 20 || document.documentElement.scrollTop > 20;
      button.classList.toggle("is-visible", scrolled);
    }
    window.addEventListener("scroll", updateVisibility, { passive: true });
    button.addEventListener("click", () => {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    });
    updateVisibility();
  }

  // scripts/main.js
  var features = [
    initNavbar,
    initAboutTabs,
    initGithubStats,
    initHeroTyping,
    initProjectsRail,
    initScrollToTop
  ];
  for (const initFeature of features) {
    try {
      initFeature();
    } catch (error) {
      console.error(`Failed to initialise ${initFeature.name}:`, error);
    }
  }
})();
