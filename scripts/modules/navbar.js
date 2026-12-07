import { site } from "../data/site.js";

/** Resume button hover animation and download behaviour. */
export function initNavbar() {
  const resumeButton = document.querySelector(".resume-button");
  if (!resumeButton) return;

  const downloadIcon = document.createElement("i");
  downloadIcon.className = "fa-regular fa-circle-down";
  downloadIcon.setAttribute("aria-hidden", "true");

  resumeButton.addEventListener("mouseenter", () => {
    resumeButton.replaceChildren(downloadIcon);
  });

  resumeButton.addEventListener("mouseleave", () => {
    resumeButton.textContent = "Resume";
  });

  resumeButton.addEventListener("click", () => {
    window.open(site.resume.downloadUrl, "_blank", "noopener");
  });
}
