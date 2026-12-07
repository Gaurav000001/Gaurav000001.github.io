/**
 * Primary navigation. The navbar and the footer both render from this list,
 * so links only ever need to be updated in one place.
 */
export const navigation = [
  {
    id: "home",
    navLabel: "HOME",
    footerLabel: "Home",
    href: "#",
    navClassName: "nav-link fw-bold mx-3",
    active: true,
  },
  {
    id: "about",
    navLabel: "ABOUT",
    footerLabel: "About",
    href: "#about-section",
    navClassName: "nav-link fw-bold about-tag",
    navId: "about",
  },
  {
    id: "skills",
    navLabel: "SKILLS",
    footerLabel: "Skills",
    href: "#technical-skills-div",
    navClassName: "nav-link fw-bold mx-3 skills-tag",
    navId: "skills",
  },
  {
    id: "projects",
    navLabel: "PROJECTS",
    footerLabel: "Projects",
    href: "#projects-list",
    navClassName: "nav-link fw-bold mx-3 projects-tag",
    navId: "projects",
  },
  {
    id: "contact",
    navLabel: "CONTACT",
    footerLabel: "Contact",
    href: "#contact-section",
    navClassName: "nav-link fw-bold contact-tag",
    navId: "contact",
  },
];
