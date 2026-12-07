import { escapeHtml } from "../lib/html.js";

/** One card in the Technical Skills grid. */
export function renderSkillIcons(skills) {
  return skills
    .map(
      (skill) =>
        `<div class="icon-card" title="${escapeHtml(skill.name)}"><img src="./img/techStack-Icons/${escapeHtml(
          skill.file,
        )}" alt="${escapeHtml(skill.name)}"></div>`,
    )
    .join("\n");
}
