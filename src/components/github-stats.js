import { escapeHtml } from "../lib/html.js";

export function renderGithubStats(stats) {
  return stats
    .map((stat) => {
      const wrapperClasses = ["stat-card", stat.wrapperClassName]
        .filter(Boolean)
        .join(" ");

      return `<div class="${wrapperClasses}">
  <img class="${stat.className}" id="${stat.id}" src="${escapeHtml(stat.src)}" alt="${escapeHtml(
        stat.alt,
      )}">
</div>`;
    })
    .join("\n");
}
