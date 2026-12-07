/**
 * Content for the About section tabs.
 * `type` selects the markup used by src/components/about-tabs.js.
 */
export const aboutTabs = [
  {
    id: "tab-education",
    label: "Education",
    type: "education",
    items: [
      {
        period: "2022 - 2023",
        lines: ["Full Stack Web Development (Full-Time)", "Masai School"],
      },
      {
        period: "2020 - 2022",
        lines: ["Diploma in Engineering (Electrical Engineering)", "Percentage - 81 %"],
      },
      {
        period: "2018 - 2020",
        lines: ["High School (Science)", "Percentage - 72 %"],
      },
    ],
  },
  {
    id: "tab-experience",
    label: "Experience",
    type: "experience",
    items: [
      {
        title: "Masai School | SDE (Intern)",
        bullets: [
          "Acted as an integral team member in a collaborative project focusing on Python, Flask, MySQL, and React technologies.",
          "Developed an event management system for seamless organization and participant engagement.",
          "Implemented functionality to provide real-time event updates through APIs to the frontend.",
        ],
      },
    ],
  },
  {
    id: "tab-skills",
    label: "Skills",
    type: "skills",
    active: true,
    items: [
      { title: "Languages", text: "JAVA || Python || JavaScript || TypeScript" },
      {
        title: "Backend Development",
        text: "Spring || Hibernate || Maven || MySQL || Django || MongoDB",
      },
      {
        title: "Frontend Development",
        text: "Angular || HTML || CSS || SASS || Bootstrap",
      },
      {
        title: "Tools & Softwares",
        text: "Git Bash || GitHub || VS Code || Vercel || Netlify || IntelliJ",
      },
      {
        title: "Cloud Services & Deployment",
        text: "AWS || Netlify",
      },
    ],
  },
];
