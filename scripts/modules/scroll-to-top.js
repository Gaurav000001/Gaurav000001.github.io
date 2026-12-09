/** Show the scroll-to-top button after scrolling and handle clicks. */
export function initScrollToTop() {
  const button = document.getElementById("myBtn");
  if (!button) return;

  function updateVisibility() {
    const scrolled =
      document.body.scrollTop > 20 || document.documentElement.scrollTop > 20;
    button.classList.toggle("is-visible", scrolled);
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });

  button.addEventListener("click", () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  });

  updateVisibility();
}
