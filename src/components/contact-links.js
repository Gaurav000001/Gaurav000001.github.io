import { escapeHtml } from "../lib/html.js";

function renderLink(link) {
  const ariaLabel =
    link.kind === "phone" ? ` aria-label="Call ${escapeHtml(link.label)}"` : "";
  const tone = link.tone ? ` link__icon--${link.tone}` : "";

  return `<a class="link" href="${link.href}" target="_blank" rel="noopener noreferrer"${ariaLabel}>
  <span class="link__icon${tone}" aria-hidden="true"><i class="${link.icon}"></i></span>
  <span class="link__label">${escapeHtml(link.label)}</span>
  <span class="link__arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
</a>`;
}

export function renderContactLinks(links) {
  return links.map(renderLink).join("\n");
}
