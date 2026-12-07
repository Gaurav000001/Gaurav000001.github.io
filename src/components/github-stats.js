import { escapeHtml } from "../lib/html.js";

export function renderGithubStats(stats) {
  return stats
    .map((stat) => {
      const wrapperClass = stat.wrapperClassName ? ` class="${stat.wrapperClassName}"` : "";

      return `<div${wrapperClass}>
  <img class="${stat.className}" id="${stat.id}" src="${escapeHtml(stat.src)}" alt="${escapeHtml(
        stat.alt,
      )}">
</div>`;
    })
    .join("\n");
}
