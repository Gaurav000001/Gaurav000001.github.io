import { escapeHtml } from "../lib/html.js";

/**
 * The decorative heading used by every major section.
 * Keeping this in one component means a design refresh only edits it once.
 */
export function sectionHeading(text) {
  return `<h2 class="sec-heading"><pre><span class="sec-heading__decor" aria-hidden="true">     </span> ${escapeHtml(
    text,
  )} <span class="sec-heading__decor" aria-hidden="true">     </span></pre></h2>`;
}
