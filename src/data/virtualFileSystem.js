import { portfolioData } from "./portfolioData";

const { profile, skills, projects, achievements } = portfolioData;

// Build individual project files dynamically for ~/projects/
const projectFiles = projects.reduce((acc, proj) => {
  acc[`${proj.id}.txt`] = {
    type: "file",
    content: [
      `TITLE:    ${proj.title}`,
      `CATEGORY: ${proj.category}`,
      `STACK:    ${proj.stack.join(", ")}`,
      ``,
      `${proj.description}`,
      ``,
      `HIGHLIGHTS:`,
      ...proj.highlights.map((h) => `  - ${h}`),
      ``,
      `GITHUB:   ${proj.github || "N/A"}`,
      proj.demo ? `DEMO:     ${proj.demo}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  };
  return acc;
}, {});

export const virtualFileSystem = {
  "~": {
    type: "dir",
    children: {
      "about.md": {
        type: "file",
        content: [
          `# ${profile.name}`,
          `${profile.role}`,
          `${profile.education}`,
          ``,
          ...profile.bio,
          ``,
          `Status: ${profile.status}`,
          `Tip: Run "open about" to view the GUI version.`,
        ].join("\n"),
      },

      "skills.json": {
        type: "file",
        content: JSON.stringify(skills, null, 2),
      },

      "achievements.txt": {
        type: "file",
        content: achievements.map((item, i) => `${i + 1}. ${item}`).join("\n"),
      },

      "contact.txt": {
        type: "file",
        content: [
          `Email:    ${profile.links.email}`,
          `GitHub:   ${profile.links.github}`,
          `LinkedIn: ${profile.links.linkedin}`,
          `Kaggle:   ${profile.links.kaggle}`,
          `LeetCode: ${profile.links.leetcode}`,
          ``,
          `Tip: Run "open contact" for one-click copy.`,
        ].join("\n"),
      },

      ".secrets": {
        type: "file",
        hidden: true,
        content: [
          `Nice, you checked hidden files.`,
          ``,
          `Side quests:`,
          `- Photography: Underexposed skies & moody architecture on a Nothing Phone.`,
          `- YouTube: Sarcastic Bollywood commentary & roasts (Adimanav).`,
          `- Debate: Will happily argue either side of a motion in Asian Parliamentary.`,
          `- Gaming: Clash of Clans (TH9) when taking a break from LeetCode.`,
        ].join("\n"),
      },

      projects: {
        type: "dir",
        children: projectFiles,
      },
    },
  },
};

export const neofetchData = {
  ascii: [
    "    ___    ____  ______________  _____ ",
    "   /   |  / __ \\/  _/_  __/\\ \\/ /   | ",
    "  / /| | / / / // /  / /    \\  / /| | ",
    " / ___ |/ /_/ // /  / /     / / ___ | ",
    "/_/  |_/_____/___/ /_/     /_/_/  |_| ",
  ],
  specs: [
    { label: "User", value: `${profile.handle}@portfolio` },
    { label: "OS", value: "GlassOS v1.0 (Web / React)" },
    { label: "Host", value: "ABES Engineering College (CSE-DS)" },
    { label: "Shell", value: "glass-sh 1.0.0" },
    { label: "Core", value: "C++ / Python / React / Node.js" },
    { label: "Focus", value: "Full-Stack & Data Science" },
    { label: "Location", value: profile.location },
  ],
};