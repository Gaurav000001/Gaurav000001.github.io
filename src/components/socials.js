import { escapeHtml } from "../lib/html.js";

/** Small circular icon links shown in the hero. */
export function renderHeroSocials(socials) {
  return socials
    .map((social) => {
      const external = /^https?:/.test(social.href)
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";

      return `<a href="${social.href}" class="social-icon"${external} aria-label="${escapeHtml(
        social.label,
      )}"> <i class="${social.icon} fa-lg" aria-hidden="true"></i> </a>`;
    })
    .join("\n");
}

export function renderBestSkills(skills) {
  return skills
    .map(
      (skill) =>
        `<i class="${skill.icon} fa-lg" aria-label="${escapeHtml(skill.label)}"></i>`,
    )
    .join("\n");
}
