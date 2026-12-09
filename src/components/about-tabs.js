import { escapeHtml } from "../lib/html.js";
import {
  formatDuration,
  formatMonthLabel,
  formatRolePeriod,
  groupExperienceRoles,
  roleDurationMonths,
} from "../lib/experience.js";

function renderEducationPanel(items) {
  const cards = items
    .map(
      (item) => `<article class="education-card">
  <span class="education-card__icon" aria-hidden="true"><i class="fa-solid fa-graduation-cap"></i></span>
  <div class="education-card__body">
    <p class="education-card__period">${escapeHtml(item.period)}</p>
    <h3 class="education-card__title">${escapeHtml(item.title)}</h3>
    <p class="education-card__institution">${escapeHtml(item.institution)}</p>
    <p class="education-card__detail">${escapeHtml(item.detail)}</p>
  </div>
</article>`,
    )
    .join("\n");

  return `<div class="education-grid">
${cards}
</div>`;
}

function companyInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function renderExperienceRole(role, today) {
  const period = `${formatRolePeriod(role, today)} · ${formatDuration(
    roleDurationMonths(role, today),
  )}`;
  const bullets = role.bullets
    .map((bullet) => `<li>${escapeHtml(bullet)}</li>`)
    .join("\n");

  return `<li class="experience-role">
  <h4 class="experience-role__title">${escapeHtml(role.role)}</h4>
  <p class="experience-role__meta">${escapeHtml(period)}</p>
  <ul class="experience-role__bullets">
${bullets}
  </ul>
</li>`;
}

function renderCompanyBadge(group) {
  const initials = escapeHtml(companyInitials(group.company));
  const inner = group.logo
    ? `<img src="${escapeHtml(group.logo)}" alt="" width="40" height="40" loading="lazy">`
    : initials;

  if (!group.url) {
    return `<span class="experience-company__badge" aria-hidden="true">${inner}</span>`;
  }

  return `<a class="experience-company__badge experience-company__badge--link" href="${escapeHtml(
    group.url,
  )}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(
    `${group.company} website`,
  )}">${inner}</a>`;
}

function renderExperienceCompany(group, today) {
  const period = `${formatMonthLabel(group.start)} – ${
    group.ongoing ? "Present" : formatMonthLabel(group.end)
  } · ${formatDuration(group.months)}`;
  const location = group.location
    ? `<p class="experience-company__location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${escapeHtml(
        group.location,
      )}</p>`
    : "";
  const name = group.url
    ? `<a href="${escapeHtml(
        group.url,
      )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
        group.company,
      )}</a>`
    : escapeHtml(group.company);
  const roles = group.roles
    .map((role) => renderExperienceRole(role, today))
    .join("\n");

  return `<section class="experience-company">
  <header class="experience-company__header">
    ${renderCompanyBadge(group)}
    <div>
      <h3 class="experience-company__name">${name}</h3>
      <p class="experience-company__meta">${escapeHtml(period)}</p>
      ${location}
    </div>
  </header>
  <ol class="experience-roles">
${roles}
  </ol>
</section>`;
}

function renderExperiencePanel(roles) {
  const today = new Date();
  const companies = groupExperienceRoles(roles, today)
    .map((group) => renderExperienceCompany(group, today))
    .join("\n");

  return `<div class="experience-timeline">
${companies}
</div>`;
}

function renderSkillChip(skill) {
  const icon = skill.file
    ? `<img src="./img/techStack-Icons/${escapeHtml(
        skill.file,
      )}" alt="" width="16" height="16">`
    : `<i class="${escapeHtml(skill.fa)}" aria-hidden="true"></i>`;

  return `<li>${icon}<span>${escapeHtml(skill.name)}</span></li>`;
}

function renderSkillsPanel(items) {
  const cards = items
    .map((item) => {
      const chips = item.skills.map(renderSkillChip).join("\n");

      return `<article class="skill-card">
  <header class="skill-card__header">
    <span class="skill-card__icon" aria-hidden="true"><i class="${escapeHtml(item.icon)}"></i></span>
    <h3 class="skill-card__title">${escapeHtml(item.title)}</h3>
  </header>
  <ul class="skill-card__chips">
${chips}
  </ul>
</article>`;
    })
    .join("\n");

  return `<div class="skills-grid">
${cards}
</div>`;
}

function renderPanel(tab) {
  switch (tab.type) {
    case "education":
      return renderEducationPanel(tab.items);
    case "experience":
      return renderExperiencePanel(tab.roles);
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
        `<button type="button" role="tab" class="tab-links${tab.active ? " active-link" : ""}" id="${tab.id}-tab" data-tab-target="${tab.id}" aria-controls="${tab.id}" aria-selected="${
          tab.active ? "true" : "false"
        }" tabindex="${tab.active ? "0" : "-1"}">${escapeHtml(tab.label)}</button>`,
    )
    .join("\n");
}

export function renderAboutTabPanels(tabs) {
  return tabs
    .map(
      (tab) => `<div class="tab-contents${tab.active ? " active-tab" : ""}" id="${tab.id}" role="tabpanel" aria-labelledby="${tab.id}-tab" tabindex="0">
${renderPanel(tab)}
</div>`,
    )
    .join("\n");
}
