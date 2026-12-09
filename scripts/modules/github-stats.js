// GitHub's statistics services occasionally rate-limit or return an error.
// When that happens, mark the card so CSS can show a quiet, honest fallback
// instead of a broken-image icon. The alt text is reused as the label.

export function initGithubStats() {
  const images = document.querySelectorAll(".stat-card img");

  const markUnavailable = (image) => {
    const card = image.closest(".stat-card");
    if (!card) {
      return;
    }

    card.classList.add("is-unavailable");
    card.setAttribute("data-label", image.alt || "GitHub statistics");
    image.hidden = true;
  };

  images.forEach((image) => {
    if (image.complete && image.naturalWidth === 0) {
      markUnavailable(image);
      return;
    }

    image.addEventListener("error", () => markUnavailable(image), {
      once: true,
    });
  });
}
