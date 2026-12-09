import { escapeHtml } from "../lib/html.js";

/** Small circular icon links shown in the hero. */
export function renderHeroSocials(socials) {
  return socials
    .map((social) => {
      const external = /^https?:/.test(social.href)
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";

      const glyph = social.svgPath
        ? `<svg class="social-icon__glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${social.svgPath}" fill="currentColor"></path></svg>`
        : `<i class="${social.icon} fa-lg" aria-hidden="true"></i>`;

      return `<a href="${social.href}" class="social-icon"${external} aria-label="${escapeHtml(
        social.label,
      )}"> ${glyph} </a>`;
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
