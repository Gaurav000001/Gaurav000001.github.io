import { escapeHtml } from "../lib/html.js";

export function renderNavLinks(items) {
  return items
    .map((item) => {
      const id = item.navId ? ` id="${item.navId}"` : "";
      const current = item.active ? ' aria-current="page"' : "";

      return `<li class="nav-item"><a class="${item.navClassName}" href="${item.href}"${id}${current}>${escapeHtml(
        item.navLabel,
      )}</a></li>`;
    })
    .join("\n");
}

export function renderFooterLinks(items) {
  return items
    .map(
      (item) =>
        `<li class="menu__item"><a class="menu__link" href="${item.href}">${escapeHtml(
          item.footerLabel,
        )}</a></li>`,
    )
    .join("\n");
}
