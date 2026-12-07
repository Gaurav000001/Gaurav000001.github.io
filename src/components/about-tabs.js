import { escapeHtml } from "../lib/html.js";

function renderEducationPanel(items) {
  const list = items
    .map((item, index) => {
      const lines = item.lines
        .map((line, lineIndex) => (lineIndex === 0 ? escapeHtml(line) : `<br>\n${escapeHtml(line)}`))
        .join("\n");
      const trailingBreak = index < items.length - 1 ? " <br>" : "";

      return `<li><span>${escapeHtml(item.period)} </span> <br> ${lines}</li>${trailingBreak}`;
    })
    .join("\n");

  return `<ul>\n${list}\n</ul>`;
}

function renderExperiencePanel(items) {
  const list = items
    .map((item) => {
      const bullets = item.bullets
        .map((bullet) => `<li>${escapeHtml(bullet)} <br></li>`)
        .join("\n");

      return `<li><span>${escapeHtml(item.title)}</span> <br>
<ul>
${bullets}
</ul>
</li> <br>`;
    })
    .join("\n");

  return `<ul>\n${list}\n</ul>`;
}

function renderSkillsPanel(items) {
  const list = items
    .map(
      (item) =>
        `<li><span>${escapeHtml(item.title)}</span> <br> ${escapeHtml(item.text)} </li> <br>`,
    )
    .join("\n");

  return `<ul>\n${list}\n</ul>`;
}

function renderPanel(tab) {
  switch (tab.type) {
    case "education":
      return renderEducationPanel(tab.items);
    case "experience":
      return renderExperiencePanel(tab.items);
    case "skills":
      return renderSkillsPanel(tab.items);
    default:
      throw new Error(`Unknown about tab type: ${tab.type}`);
  }
}

export function renderAboutTabTitles(tabs) {
  return tabs
    .map(
      (tab) =>
        `<p class="tab-links${tab.active ? " active-link" : ""}" data-tab-target="${tab.id}">${escapeHtml(
          tab.label,
        )}</p>`,
    )
    .join("\n");
}

export function renderAboutTabPanels(tabs) {
  return tabs
    .map(
      (tab) => `<div class="tab-contents${tab.active ? " active-tab" : ""}" id="${tab.id}">
${renderPanel(tab)}
</div>`,
    )
    .join("\n");
}
