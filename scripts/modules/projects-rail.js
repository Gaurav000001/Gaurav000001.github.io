/** Wire the project rail's previous/next buttons and keep them in sync. */
export function initProjectsRail() {
  const rail = document.querySelector(".projects-list");
  const track = document.getElementById("projects-track");
  if (!rail || !track) return;

  const arrows = [...rail.querySelectorAll(".projects-arrow")];
  const prev = rail.querySelector('[data-projects-dir="-1"]');
  const next = rail.querySelector('[data-projects-dir="1"]');
  if (!prev || !next) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function step() {
    const firstCard = track.querySelector(".project-card");
    if (!firstCard) return track.clientWidth * 0.9;

    const styles = getComputedStyle(track);
    const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function update() {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const hasOverflow = maxScroll > 1;

    rail.classList.toggle("has-no-scroll", !hasOverflow);
    prev.disabled = !hasOverflow || track.scrollLeft <= 4;
    next.disabled = !hasOverflow || track.scrollLeft >= maxScroll - 4;
  }

  function scrollByDirection(direction) {
    track.scrollBy({
      left: direction * step(),
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  }

  for (const arrow of arrows) {
    arrow.addEventListener("click", () => {
      scrollByDirection(Number(arrow.dataset.projectsDir) || 1);
    });
  }

  let frame = 0;
  function scheduleUpdate() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }

  track.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });

  if ("ResizeObserver" in window) {
    new ResizeObserver(scheduleUpdate).observe(track);
  }

  update();
}
