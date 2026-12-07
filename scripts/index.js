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
    function activateTab(activeLink) {
      const targetId = activeLink.dataset.tabTarget;
      const targetPanel = targetId ? document.getElementById(targetId) : null;
      if (!targetPanel) return;
      tabLinks.forEach((link) => link.classList.remove("active-link"));
      tabPanels.forEach((panel) => panel.classList.remove("active-tab"));
      activeLink.classList.add("active-link");
      targetPanel.classList.add("active-tab");
    }
    tabLinks.forEach((link) => {
      link.addEventListener("click", () => activateTab(link));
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
      "Java Backend Developer.",
      "active Listener.",
      "Quick Learner."
    ],
    tagline: "\u{1F680} Learning and leveling UP \u{1F680}",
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
      }
    ],
    bestSkills: [
      { label: "Java", icon: "fa-brands fa-java" },
      { label: "Python", icon: "fa-brands fa-python" },
      { label: "JavaScript", icon: "fa-brands fa-js" }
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

  // scripts/modules/scroll-to-top.js
  function initScrollToTop() {
    const button = document.getElementById("myBtn");
    if (!button) return;
    function updateVisibility() {
      const scrolled = document.body.scrollTop > 20 || document.documentElement.scrollTop > 20;
      button.style.display = scrolled ? "block" : "none";
    }
    window.addEventListener("scroll", updateVisibility, { passive: true });
    button.addEventListener("click", () => {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    });
  }

  // scripts/main.js
  var features = [initNavbar, initAboutTabs, initHeroTyping, initScrollToTop];
  for (const initFeature of features) {
    try {
      initFeature();
    } catch (error) {
      console.error(`Failed to initialise ${initFeature.name}:`, error);
    }
  }
})();
