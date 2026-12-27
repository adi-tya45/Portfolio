export const portfolioData = {
  profile: {
    name: "Aditya Tilak Sharma",
    handle: "aditya",
    role: "Full-Stack Developer & Data Science Undergrad",
    tagline: "Building full-stack web apps, training ML models, and occasionally breaking things at 3 AM.",
    location: "Ghaziabad, India",
    education: "B.Tech CSE (Data Science) — ABES Engineering College (2nd Year)",
    status: "Open to internships, hackathons & open-source collabs",
    bio: [
      "I'm a Computer Science (Data Science) undergrad who likes building from the ground up—whether that's a full-stack React + Node app, a LightGBM pipeline for Kaggle, or grinding DSA in C++.",
      "Outside of code, I'm active in my college's Entrepreneurship Cell (E-Cell) and Debate Society (DebSoc), shoot moody low-exposure mobile photography, and run a sarcastic movie-commentary channel on the side."
    ],
    // TODO: Replace with your actual links & contact info
    links: {
      email: "your.email@example.com",
      github: "https://github.com/YOUR_USERNAME",
      linkedin: "https://linkedin.com/in/YOUR_USERNAME",
      kaggle: "https://kaggle.com/YOUR_USERNAME",
      leetcode: "https://leetcode.com/u/YOUR_USERNAME",
      resumeUrl: "/resume.pdf",
    },
  },

  skills: {
    core: [
      "C++",
      "Python",
      "JavaScript (ES6+)",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "HTML & CSS",
    ],
    dataAndAI: [
      "LightGBM",
      "Machine Learning",
      "Data Structures & Algorithms",
      "Probability & Statistics",
      "Linear Algebra",
      "Microsoft Foundry (AI Agents / MCP)",
    ],
    toolsAndPlatforms: [
      "Vite",
      "MySQL",
      "Git & GitHub",
      "Figma",
      "Kaggle",
      "Bootstrap",
      "Netlify / Vercel",
    ],
  },

  projects: [
    {
      id: "statguru",
      title: "StatGuru",
      category: "AI / ML",
      tagline: "AI-enabled competency gap & quiz-generating platform for India's Official Statistical System.",
      description:
        "Built as an MVP for Smart India Hackathon (SIH) 2026 internal screening. Identifies competency gaps for statistical officers and dynamically generates targeted assessments using AI workflows.",
      stack: ["React", "Node.js", "AI Agents", "Tailwind CSS"],
      highlights: [
        "Led the student team through SIH 2026 internal screening",
        "Automated quiz generation tailored to domain-specific skill gaps",
      ],
      github: "https://github.com/YOUR_USERNAME/statguru", // TODO
      demo: "", // TODO: Add live link or leave empty
    },
    {
      id: "swasthya-saarthi",
      title: "Swasthya Saarthi",
      category: "AI / ML",
      tagline: "React-based AI rural health assistant designed for accessible primary guidance.",
      description:
        "Developed as an SIH 2026 prototype focused on bridging healthcare information gaps in rural areas through a clean, low-friction conversational interface.",
      stack: ["React", "JavaScript", "AI API", "Tailwind CSS"],
      highlights: [
        "Mobile-first interface designed for clarity and fast loading",
        "Structured symptom guidance and preventive health workflows",
      ],
      github: "https://github.com/YOUR_USERNAME/swasthya-saarthi", // TODO
      demo: "",
    },
    {
      id: "abtalks",
      title: "ABTalks",
      category: "Full-Stack",
      tagline: "Full-stack 60-day coding challenge tracker & community web app.",
      description:
        "Built and deployed for a vibe-coding hackathon. Helps students stay consistent across a 60-day coding streak with progress tracking and peer accountability.",
      stack: ["Vite", "React", "Node.js", "Express", "MongoDB"],
      highlights: [
        "End-to-end full-stack architecture deployed under hackathon constraints",
        "Clean dark-mode UI with real-time streak updates",
      ],
      github: "https://github.com/YOUR_USERNAME/abtalks", // TODO
      demo: "",
    },
    {
      id: "kaggle-ml",
      title: "Kaggle ML Competitions",
      category: "AI / ML",
      tagline: "High-scoring tabular ML pipelines using Python & LightGBM.",
      description:
        "Series of competitive machine learning tasks focused on feature engineering, hyperparameter tuning, and ensemble validation—scoring 89, 93, and 98 across college Kaggle competitions.",
      stack: ["Python", "LightGBM", "Pandas", "Scikit-Learn"],
      highlights: [
        "Consistent top-tier leaderboard scores (89, 93, 98)",
        "Reusable preprocessing and cross-validation notebooks",
      ],
      github: "https://kaggle.com/YOUR_USERNAME", // TODO
      demo: "",
    },
  ],

  achievements: [
    "freeCodeCamp Developer Certification — JavaScript Algorithms & Data Structures",
    "Microsoft Applied Skills — Configuring AI Agents & Custom MCP Connections in Microsoft Foundry",
    "Smart India Hackathon (SIH) 2026 — Team Lead (Internal Screening)",
    "Entrepreneurship Cell (E-Cell) — Events Management & Social Media Team",
    "Debate Society (DebSoc) — Competitive Parliamentary Debater (APD / BPD)",
  ],
};