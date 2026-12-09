/** Education / Experience / Skills tab switcher. */
export function initAboutTabs() {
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
        End: tabLinks.length - 1,
      }[event.key];

      if (nextIndex === undefined) return;

      event.preventDefault();
      const nextLink = tabLinks[(nextIndex + tabLinks.length) % tabLinks.length];
      activateTab(nextLink, true);
    });
  });

  // In-page links such as the "Skills" nav item can target an About panel.
  document.querySelectorAll("[data-about-tab]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const link = document.getElementById(`${trigger.dataset.aboutTab}-tab`);
      if (link) activateTab(link);
    });
  });
}
