import { initAboutTabs } from "./modules/about-tabs.js";
import { initGithubStats } from "./modules/github-stats.js";
import { initHeroTyping } from "./modules/hero-typing.js";
import { initNavbar } from "./modules/navbar.js";
import { initProjectsRail } from "./modules/projects-rail.js";
import { initScrollToTop } from "./modules/scroll-to-top.js";

const features = [
  initNavbar,
  initAboutTabs,
  initGithubStats,
  initHeroTyping,
  initProjectsRail,
  initScrollToTop,
];

for (const initFeature of features) {
  try {
    initFeature();
  } catch (error) {
    console.error(`Failed to initialise ${initFeature.name}:`, error);
  }
}
