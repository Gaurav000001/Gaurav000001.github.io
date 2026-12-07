import { initAboutTabs } from "./modules/about-tabs.js";
import { initHeroTyping } from "./modules/hero-typing.js";
import { initNavbar } from "./modules/navbar.js";
import { initScrollToTop } from "./modules/scroll-to-top.js";

const features = [initNavbar, initAboutTabs, initHeroTyping, initScrollToTop];

for (const initFeature of features) {
  try {
    initFeature();
  } catch (error) {
    console.error(`Failed to initialise ${initFeature.name}:`, error);
  }
}
