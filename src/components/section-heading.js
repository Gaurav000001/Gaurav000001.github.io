import { escapeHtml } from "../lib/html.js";

/**
 * The decorative label used by every major section.
 * Keeping this in one component means a design refresh only edits it once.
 */
export function sectionHeading(text) {
  return `<h2 class="sec-heading"><span class="sec-heading__line" aria-hidden="true"></span><span class="sec-heading__text">${escapeHtml(
    text,
  )}</span><span class="sec-heading__line" aria-hidden="true"></span></h2>`;
}
