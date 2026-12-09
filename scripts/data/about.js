/**
 * Content for the About section tabs.
 * `type` selects the markup used by src/components/about-tabs.js.
 *
 * Experience is a flat list of roles, newest first. The renderer groups
 * back-to-back roles at the same company (LinkedIn rule: the newer role starts
 * within one month of the older role ending) under a single company block.
 * A role at another company in between — for example leaving and rejoining —
 * automatically starts a separate company record.
 *
 * `url` and `logo` power the company link and logo in the timeline.
 */
export const experienceRoles = [
  {
    company: "Mocha Technologies",
    url: "https://www.mochatechnologies.com/",
    logo: "./img/companies/mocha-technologies.svg",
    role: "Software Engineer II",
    startDate: "2025-04",
    endDate: "2026-09",
    location: "Vadodara, Gujarat, India",
    bullets: [
      "Led the design and development of Mocha Snap, an end-to-end reimbursement platform with approval workflows and direct accounting integration, eliminating manual entries and significantly improving finance operations efficiency",
      "Built Mocha DevShield, a centralized and reusable CI platform on GitHub Actions, enforcing code quality (Pint), static analysis (Larastan), and automated testing across services, standardizing engineering practices and reducing code duplication org-wide",
      "Owned and delivered IRS 1099-NEC & 1099-MISC e-filing integrations, enabling compliant tax reporting and fully automated submission workflows for U.S. contractors and vendors",
      "Engineered a configurable billing and invoicing engine supporting flexible billing cycles, payment schedules, and multi-party settlements (renters, owners, vendors, HOAs), reducing manual billing by 60% and payment errors by 85%",
    ],
  },
  {
    company: "Mocha Technologies",
    url: "https://www.mochatechnologies.com/",
    logo: "./img/companies/mocha-technologies.svg",
    role: "Software Engineer I",
    startDate: "2024-07",
    endDate: "2025-03",
    location: "Vadodara, Gujarat, India",
    bullets: [
      "Architected an end-to-end Property Management System (Property, Unit, Lease) with role-based access control, multi-tenant isolation, and dynamic permissions, supporting 1,000+ active users at scale",
      "Led UAT stabilization efforts and drove production readiness, coordinating with DevOps to design and deploy AWS infrastructure (CodePipeline, CloudFormation, ECS, Aurora), achieving 99.9% system uptime",
      "Optimized database and API performance through query refactoring, indexing, Redis caching, and connection pooling, delivering 40% faster API responses and enabling 3× traffic growth",
    ],
  },
  {
    company: "Masai School",
    url: "https://www.masaischool.com/",
    logo: "./img/companies/masai-school.png",
    role: "SDE (Intern)",
    startDate: "2023-11",
    endDate: "2024-03",
    location: "Remote",
    bullets: [
      "Acted as an integral team member in a collaborative project focusing on Python, Flask, MySQL, and React technologies.",
      "Developed an event management system for seamless organization and participant engagement.",
      "Implemented functionality to provide real-time event updates through APIs to the frontend.",
    ],
  },
];

export const aboutTabs = [
  {
    id: "tab-experience",
    label: "Experience",
    type: "experience",
    active: true,
    roles: experienceRoles,
  },
  {
    id: "tab-skills",
    label: "Skills",
    type: "skills",
    items: [
      {
        title: "Languages",
        icon: "fa-solid fa-code",
        /* `file` points at img/techStack-Icons/, `fa` is a Font Awesome class. */
        skills: [
          { name: "Java", file: "Java.svg" },
          { name: "Python", file: "Python.svg" },
          { name: "JavaScript", file: "JavaScript.svg" },
          { name: "PHP", file: "PHP.svg" },
          { name: "SQL", fa: "fa-solid fa-database" },
          { name: "HTML5", file: "HTML5.svg" },
          { name: "CSS3", file: "CSS3.svg" },
          { name: "SASS", file: "Sass.svg" },
        ],
      },
      {
        title: "Backend & Frameworks",
        icon: "fa-solid fa-server",
        skills: [
          { name: "Spring Boot", file: "Spring.svg" },
          { name: "Node.js", file: "Node.js.svg" },
          { name: "Laravel", file: "Laravel.svg" },
          { name: "Flask", file: "Flask.svg" },
          { name: "Django", file: "Django.svg" },
          { name: "FastAPI", file: "FastAPI.svg" },
        ],
      },
      {
        title: "Frontend & UI",
        icon: "fa-solid fa-laptop-code",
        skills: [
          { name: "React.js", file: "React.svg" },
          { name: "Bootstrap", file: "Bootstrap.svg" },
          { name: "Redux", file: "Redux.svg" },
          { name: "RESTful APIs", fa: "fa-solid fa-plug" },
          { name: "Responsive Design", fa: "fa-solid fa-mobile-screen-button" },
        ],
      },
      {
        title: "Databases & ORMs",
        icon: "fa-solid fa-database",
        skills: [
          { name: "MySQL", file: "MySQL.svg" },
          { name: "PostgreSQL", file: "PostgresSQL.svg" },
          { name: "MongoDB", file: "MongoDB.svg" },
          { name: "SQLite", file: "SQLite.svg" },
          { name: "Aurora DB", file: "AWS.svg" },
          { name: "Database Optimization", fa: "fa-solid fa-gauge-high" },
          { name: "Eloquent", fa: "fa-solid fa-layer-group" },
          { name: "Hibernate", file: "Hibernate.svg" },
        ],
      },
      {
        title: "Cloud & DevOps",
        icon: "fa-solid fa-cloud",
        skills: [
          { name: "AWS", file: "AWS.svg" },
          { name: "CI/CD", fa: "fa-solid fa-arrows-spin" },
          { name: "Git", file: "Git.svg" },
          { name: "GitHub", file: "GitHub.svg" },
        ],
      },
      {
        title: "Architecture & Design",
        icon: "fa-solid fa-diagram-project",
        skills: [
          { name: "Microservices", fa: "fa-solid fa-cubes" },
          { name: "Multi-tenant Systems", fa: "fa-solid fa-building-user" },
          { name: "API Gateway", fa: "fa-solid fa-network-wired" },
          { name: "System Design", fa: "fa-solid fa-sitemap" },
          { name: "Agile/Scrum", fa: "fa-solid fa-people-group" },
        ],
      },
    ],
  },
  {
    id: "tab-education",
    label: "Education",
    type: "education",
    items: [
      {
        period: "2022 – 2023",
        title: "Full Stack Web Development",
        institution: "Masai School",
        detail: "Full-Time · 1200+ hours",
      },
      {
        period: "2020 – 2022",
        title: "Diploma in Engineering (Electrical Engineering)",
        institution: "Somayya Polytechnic",
        detail: "Percentage - 81%",
      },
    ],
  },
];
