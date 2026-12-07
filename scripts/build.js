import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { site } from "./data/site.js";
import { navigation } from "./data/navigation.js";
import { aboutTabs } from "./data/about.js";
import { technicalSkills } from "./data/skills.js";
import { projects } from "./data/projects.js";
import { contactLinks } from "./data/contact.js";
import { githubContributionsUrl, githubStats } from "./data/github.js";

import { sectionHeading } from "../src/components/section-heading.js";
import { renderFooterLinks, renderNavLinks } from "../src/components/navigation.js";
import { renderBestSkills, renderHeroSocials } from "../src/components/socials.js";
import { renderAboutTabPanels, renderAboutTabTitles } from "../src/components/about-tabs.js";
import { renderSkillIcons } from "../src/components/skills.js";
import { renderProjectCards } from "../src/components/project-card.js";
import { renderGithubStats } from "../src/components/github-stats.js";
import { renderContactLinks } from "../src/components/contact-links.js";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = join(projectRoot, "src");
const INCLUDE_PATTERN = /\{\{>\s*([\w./-]+)\s*\}\}/g;

async function resolveIncludes(template) {
  let output = template;

  for (let depth = 0; depth < 10; depth += 1) {
    const matches = [...output.matchAll(INCLUDE_PATTERN)];
    if (matches.length === 0) return output;

    for (const [directive, relativePath] of matches) {
      const file = await readFile(join(sourceRoot, relativePath), "utf8");
      output = output.replace(directive, file.trimEnd());
    }
  }

  throw new Error("Partial includes are nested too deeply (possible cycle).");
}

function buildTokens() {
  return {
    title: site.title,
    brand: site.brand,
    fullName: site.fullName,
    resumeUrl: site.resume.file,
    navLinks: renderNavLinks(navigation),
    footerLinks: renderFooterLinks(navigation),
    heroSocials: renderHeroSocials(site.socials),
    bestSkillIcons: renderBestSkills(site.bestSkills),
    aboutHeading: sectionHeading("ABOUT ME"),
    aboutTabTitles: renderAboutTabTitles(aboutTabs),
    aboutTabPanels: renderAboutTabPanels(aboutTabs),
    skillsHeading: sectionHeading("TECHNICAL SKILLS"),
    skillIcons: renderSkillIcons(technicalSkills),
    projectsHeading: sectionHeading("PROJECTS"),
    projectCards: renderProjectCards(projects),
    githubHeading: sectionHeading("GITHUB STATUS"),
    githubStatCards: renderGithubStats(githubStats),
    contributionsHeading: sectionHeading("CONTRIBUTIONS"),
    contributionsUrl: githubContributionsUrl,
    contactLinks: renderContactLinks(contactLinks),
    tagline: site.tagline,
    copyright: site.copyright,
  };
}

function replaceTokens(html, tokens) {
  const output = html.replace(/\{\{\s*([A-Za-z0-9_]+)\s*\}\}/g, (match, key) => {
    if (!Object.hasOwn(tokens, key)) {
      throw new Error(`Unknown template token: ${match}`);
    }

    return tokens[key];
  });

  if (output.includes("{{")) {
    throw new Error("Unresolved template syntax remains in the generated HTML.");
  }

  return output;
}

async function build() {
  const template = await readFile(join(sourceRoot, "index.html"), "utf8");
  const withPartials = await resolveIncludes(template);
  const rendered = replaceTokens(withPartials, buildTokens());
  const banner = `<!--
  AUTO-GENERATED FILE - do not edit directly.
  Source: src/index.html and src/partials/*.html
  Rebuild with: npm run build
-->`;
  const html = rendered.replace("<!DOCTYPE html>", `<!DOCTYPE html>\n${banner}`);

  await writeFile(join(projectRoot, "index.html"), html, "utf8");
  console.log("Built index.html");
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
