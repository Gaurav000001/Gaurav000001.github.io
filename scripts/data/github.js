import { site } from "./site.js";

const username = site.githubUsername;

/**
 * GitHub statistics cards and contribution chart.
 * URLs are kept here so the section markup stays free of long query strings.
 */
export const githubStats = [
  {
    id: "github-streak-stats",
    className: "ht1",
    alt: "GitHub streak statistics",
    src: `https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=default&hide_border=false`,
  },
  {
    id: "github-top-langs",
    className: "ht1",
    alt: "Most used languages on GitHub",
    wrapperClassName: "status-div__item status-div__item--column",
    src: `https://github-readme-stats-sigma-five.vercel.app/api/top-langs/?username=${username}&theme=default&hide_border=false&include_all_commits=true&count_private=true&layout=compact`,
  },
  {
    id: "github-stats-card",
    className: "ht1",
    alt: "GitHub profile statistics",
    src: `https://github-readme-stats-sigma-five.vercel.app/api?username=${username}&theme=default&hide_border=false&include_all_commits=true&count_private=true`,
  },
];

export const githubContributionsUrl = `https://ghchart.rshah.org/3049FF/${username}`;
