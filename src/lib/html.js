/** Escape a value for safe interpolation into generated HTML. */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });
}

/** Join conditional class names, ignoring empty values. */
export function classNames(...values) {
  return values.filter(Boolean).join(" ");
}
