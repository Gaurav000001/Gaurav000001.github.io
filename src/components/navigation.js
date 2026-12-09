import { escapeHtml } from "../lib/html.js";

export function renderNavLinks(items) {
  return items
    .map((item) => {
      const id = item.navId ? ` id="${item.navId}"` : "";
      const current = item.active ? ' aria-current="page"' : "";
      const tab = item.tab ? ` data-about-tab="${item.tab}"` : "";
      const icon = item.icon
        ? `<i class="${escapeHtml(item.icon)} nav-link__icon" aria-hidden="true"></i>`
        : "";

      return `<li class="nav-item"><a class="${item.navClassName}" href="${item.href}"${id}${tab}${current}>${icon}<span class="nav-link__label">${escapeHtml(
        item.navLabel,
      )}</span></a></li>`;
    })
    .join("\n");
}
