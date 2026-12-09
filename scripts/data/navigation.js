/**
 * Primary navigation. The navbar and the footer both render from this list,
 * so links only ever need to be updated in one place.
 */
export const navigation = [
  {
    id: "home",
    navLabel: "HOME",
    icon: "fa-solid fa-house",
    href: "#",
    navClassName: "nav-link fw-bold",
    active: true,
  },
  {
    id: "about",
    navLabel: "ABOUT",
    icon: "fa-solid fa-user",
    href: "#about-section",
    navClassName: "nav-link fw-bold about-tag",
    navId: "about",
  },
  {
    id: "skills",
    navLabel: "SKILLS",
    icon: "fa-solid fa-layer-group",
    href: "#about-section",
    tab: "tab-skills",
    navClassName: "nav-link fw-bold skills-tag",
    navId: "skills",
  },
  {
    id: "projects",
    navLabel: "PROJECTS",
    icon: "fa-solid fa-code",
    href: "#projects-list",
    navClassName: "nav-link fw-bold projects-tag",
    navId: "projects",
  },
  {
    id: "contact",
    navLabel: "CONTACT",
    icon: "fa-solid fa-envelope",
    href: "#contact-section",
    navClassName: "nav-link fw-bold contact-tag",
    navId: "contact",
  },
];
