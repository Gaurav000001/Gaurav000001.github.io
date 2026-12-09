import { escapeHtml } from "../lib/html.js";

const TECH_ICON_PATH = "./img/techStack-Icons/";

function normalizeImages(images) {
  return images.map((image) => (typeof image === "string" ? { src: image } : image));
}

function renderCarousel(project) {
  const carouselId = `project-carousel-${project.id}`;
  const images = normalizeImages(project.images);

  // Bootstrap maps one indicator per slide. The original markup hard-coded
  // three dots on every card, which made carousels with more images throw and
  // left dots pointing at missing slides on carousels with fewer images.
  const indicators = Array.from(
    { length: images.length },
    (_, index) =>
      `<button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${index}"${
        index === 0 ? ' class="active" aria-current="true"' : ""
      } aria-label="Slide ${index + 1}"></button>`,
  ).join("\n");

  const slides = images
    .map((image, index) => {
      const interval =
        image.interval !== undefined ? ` data-bs-interval="${image.interval}"` : "";

      return `<div class="carousel-item${index === 0 ? " active" : ""}"${interval}>
  <img src="${escapeHtml(image.src)}" class="d-block w-100" alt="${escapeHtml(
        project.title,
      )} screenshot ${index + 1}">
</div>`;
    })
    .join("\n");

  return `<div id="${carouselId}" class="carousel slide card-img" data-bs-ride="carousel">
  <div class="carousel-indicators">
${indicators}
  </div>
  <div class="carousel-inner">
${slides}
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>`;
}

function renderTechStack(techStack) {
  return techStack
    .map(
      (icon) =>
        `<img src="${TECH_ICON_PATH}${escapeHtml(icon)}" alt="${escapeHtml(
          icon.replace(/\.svg$/i, ""),
        )}">`,
    )
    .join("\n");
}

/** One reusable project card. */
export function renderProjectCard(project) {
  return `<div class="project-card glass">
${renderCarousel(project)}
  <div class="card-details">
    <h2 class="title">${escapeHtml(project.title)}</h2>
    <p class="desc">${escapeHtml(project.description)}</p>
    <div class="card-sub-details">
      <div class="role">
        <p>Role</p>
        <h3>${escapeHtml(project.role)}</h3>
      </div>
      <div class="durantion">
        <p>Duration</p>
        <h3>${escapeHtml(project.duration)}</h3>
      </div>
      <div class="tech-stack">
        <p>Tech Stack</p>
        <div class="icons">
${renderTechStack(project.techStack)}
        </div>
      </div>
    </div>
    <div class="link-buttons">
      <a class="view-project-btn" href="${escapeHtml(project.links.view)}" target="_blank" rel="noopener noreferrer">View Project</a>
      <a class="gitHub-btn" href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github fa-lg" aria-hidden="true"></i> GitHub</a>
    </div>
  </div>
</div>`;
}

export function renderProjectCards(projects) {
  return projects.map(renderProjectCard).join("\n");
}
