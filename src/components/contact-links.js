import { escapeHtml } from "../lib/html.js";

function renderPhoneLink(link) {
  return `<div class="link phone-div">
  <div id="phone-icon"><a href="${link.href}" target="_blank"><i class="fa-solid fa-phone fa-lg"></i></a></div>
  <a href="${link.href}" target="_blank" id="phone-no">${escapeHtml(link.label)}</a>
</div>`;
}

function renderImageLink(link) {
  return `<div class="link">
  <a href="${link.href}" target="_blank"><img src="${link.icon}" alt="${escapeHtml(
    link.iconAlt,
  )}"></a>
  <a href="${link.href}" target="_blank">${escapeHtml(link.label)}</a>
</div>`;
}

export function renderContactLinks(links) {
  return links
    .map((link) => (link.kind === "phone" ? renderPhoneLink(link) : renderImageLink(link)))
    .join("\n");
}
