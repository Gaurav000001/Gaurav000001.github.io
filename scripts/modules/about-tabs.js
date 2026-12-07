/** Education / Experience / Skills tab switcher. */
export function initAboutTabs() {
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
