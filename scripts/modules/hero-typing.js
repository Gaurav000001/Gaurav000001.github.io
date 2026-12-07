import { site } from "../data/site.js";

/** Start the hero typing animation when Typed.js is available. */
export function initHeroTyping() {
  const target = document.querySelector("#dynamic-text");
  if (!target || typeof window.Typed === "undefined") return;

  new window.Typed(target, {
    strings: site.typedStrings,
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
  });
}
