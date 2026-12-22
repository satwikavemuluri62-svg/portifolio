/* ==========================================================================
   SATHWIKA PORTFOLIO — CENTRALIZED DATA & INTERACTIONS
   ==========================================================================
   HOW TO EDIT THIS PORTFOLIO:
   Update the `portfolioData` object below to change your name, bio, photo,
   resume file path, skills, projects, education, certifications,
   achievements, contact details, or social links.

   - Profile Photo: Set `personal.profileImage` to a file path like "profile.jpg"
     (placed in the same folder). Leave it as "" to show the initials visual.
   - Resume PDF: Place your resume in this folder as `resume.pdf` (or update
     `personal.resumeUrl`).
   - Project & Social Links: Replace empty "" values with your real URLs.
     Empty placeholders remain safely interactive with a helpful reminder.
   ========================================================================== */

const portfolioData = {
  /* ------------------------------------------------------------------------
     1. PERSONAL DETAILS & BRANDING
     ------------------------------------------------------------------------ */
  personal: {
    logo: "SV",
    shortName: "Sathwika",
    fullName: "Sri Lakshmi Sathwika Vemuluri",
    location: "Andhra Pradesh, India",
    badge: "HELLO, I'M SATHWIKA",
    headlineStart: "Building Intelligent Solutions Through",
    headlineAccent: "Code & Creativity.",
    description:
      "I'm a passionate Computer Science and Engineering student interested in Artificial Intelligence and Software Development. I enjoy exploring new technologies, solving problems, and building meaningful projects.",
    roles: [
      "Aspiring AI Developer",
      "Computer Science Student",
      "Software Development Enthusiast",
      "Future Technology Innovator"
    ],
    // Leave "" to display the initials-based glassmorphism visual (no fake photo).
    // Example: profileImage: "profile.jpg"
    profileImage: "",
    profileTag: "CSE · CSM",
    // Place your PDF in the same project folder as "resume.pdf"
    resumeUrl: "resume.pdf",
    resumeFileName: "Sri_Lakshmi_Sathwika_Vemuluri_Resume.pdf",
    resumeSummary:
      "Motivated second-year B.Tech student in Computer Science and Engineering (CSM), interested in artificial intelligence and software development. Building programming and AI skills through projects, online learning, and technical activities, with an eagerness to contribute to real-world solutions.",
    metaHighlights: [
      { icon: "mapPin", label: "Andhra Pradesh, India" },
      { icon: "graduation", label: "B.Tech CSE (CSM) · 2025–2029" }
    ],
    floatingChips: [
      { icon: "python", label: "Python", pos: "1" },
      { icon: "atom", label: "Qiskit", pos: "2" },
      { icon: "sparkles", label: "AI", pos: "3" },
      { icon: "code", label: "C++", pos: "4" }
    ]
  },

  /* ------------------------------------------------------------------------
     2. ABOUT SECTION
     ------------------------------------------------------------------------ */
  about: {
    heading: "A Little About Me",
    paragraphs: [
      "I'm Sri Lakshmi Sathwika Vemuluri, a second-year B.Tech student in Computer Science and Engineering (CSM) at Pragati Engineering College.",
      "I'm passionate about Artificial Intelligence, programming, and software development. I continuously work on strengthening my technical knowledge through hands-on projects, coding practice, and online learning.",
      "I believe in learning by building, experimenting with new ideas, and developing solutions that can make a difference."
    ],
    pillars: [
      {
        icon: "sparkles",
        title: "AI & Innovation",
        text: "Exploring Artificial Intelligence, prompt engineering, and emerging quantum concepts to build forward-looking ideas."
      },
      {
        icon: "cpu",
        title: "Problem Solving",
        text: "Sharpening algorithmic thinking and fundamentals through consistent practice across coding platforms and multiple languages."
      },
      {
        icon: "bookOpen",
        title: "Continuous Learning",
        text: "Growing through structured certifications, hands-on experimentation, and real-world collaborative hackathons."
      }
    ],
    stats: [
      {
        value: 150,
        decimals: 0,
        suffix: "+",
        label: "Coding Problems Solved"
      },
      {
        value: 8.98,
        decimals: 2,
        suffix: "",
        label: "CGPA"
      },
      {
        value: 5,
        decimals: 0,
        suffix: "-Star",
        label: "HackerRank Badges in 4 Languages"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     3. TECHNICAL SKILLS (No invented proficiency percentages)
     ------------------------------------------------------------------------ */
  skills: {
    heading: "My Technical Arsenal",
    subtitle: "Languages, libraries, tools, and web fundamentals I use to learn, experiment, and build.",
    categories: [
      {
        title: "Programming Languages",
        icon: "terminal",
        items: [
          { name: "Python", icon: "python" },
          { name: "Java", icon: "java" },
          { name: "C", icon: "code" },
          { name: "C++", icon: "cpp" },
          { name: "SQL", icon: "database" }
        ]
      },
      {
        title: "Libraries & Frameworks",
        icon: "layers",
        items: [
          { name: "Qiskit", icon: "atom" },
          { name: "Qiskit Aer", icon: "cpu" },
          { name: "Matplotlib", icon: "chart" },
          { name: "C++ Standard Template Library (STL)", icon: "brackets" }
        ]
      },
      {
        title: "Tools & Platforms",
        icon: "wrench",
        items: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "Dev-C++", icon: "terminal" }
        ]
      },
      {
        title: "Web Technologies",
        icon: "globe",
        items: [
          { name: "HTML", icon: "html" },
          { name: "CSS", icon: "css" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------------
     4. FEATURED PROJECTS
     Clearly distinguishes "completed" vs "in-development" concepts.
     Replace empty "" links with your real repo/demo URLs when available.
     ------------------------------------------------------------------------ */
  projects: {
    heading: "Things I've Been Building",
    subtitle: "A selection of completed technical projects alongside early-stage concepts currently in development.",
    items: [
      {
        id: "qrng",
        index: "01",
        title: "Quantum Random Number Generator",
        category: "Quantum Computing",
        status: "completed",
        statusLabel: "Completed",
        artType: "quantum",
        technologies: ["Python", "Qiskit"],
        summary:
          "Developed a quantum-based random number generator using Qiskit, applying quantum superposition and the Hadamard gate to generate random 0/1 values.",
        highlights: [
          "Developed a quantum-based random number generator using Qiskit.",
          "Used quantum superposition and the Hadamard gate to generate random 0/1 values."
        ],
        statusNote: "Completed project. Not currently listed as publicly deployed — add your repository or demo link in script.js when ready.",
        repoUrl: "", // Placeholder — e.g. "https://github.com/your-username/qrng"
        demoUrl: ""  // Placeholder — leave "" if not deployed
      },
      {
        id: "password-generator",
        index: "02",
        title: "Password Generator",
        category: "Command-Line Application",
        status: "completed",
        statusLabel: "Completed",
        artType: "terminal",
        technologies: ["C++"],
        summary:
          "Developed a command-line application in C++ to generate customizable passwords with support for multiple character types.",
        highlights: [
          "Developed a command-line application to generate customizable passwords.",
          "Supports uppercase and lowercase letters, numbers, and special characters."
        ],
        statusNote: "Completed command-line project. Add your GitHub repository link in script.js whenever you publish it.",
        repoUrl: "",
        demoUrl: ""
      },
      {
        id: "krishisetu-ai",
        index: "03",
        title: "KrishiSetu AI",
        category: "Agriculture / Market Linkage Project",
        status: "in-development",
        statusLabel: "In Development · Concept",
        artType: "network",
        technologies: ["Platform Concept", "Agriculture", "Market Linkage"],
        summary:
          "Working on a platform concept to help farmers and buyers connect and compare market options.",
        highlights: [
          "Currently in development as an agriculture and market linkage platform concept.",
          "Focused on helping farmers and buyers connect and compare market options."
        ],
        statusNote: "Concept currently in development — not deployed or publicly available yet.",
        repoUrl: "",
        demoUrl: ""
      },
      {
        id: "gruha-ai",
        index: "04",
        title: "Gruha AI",
        category: "Home Design Platform Concept",
        status: "in-development",
        statusLabel: "In Development · Concept",
        artType: "blueprint",
        technologies: ["Frontend Concept", "Interior Planning", "UI Design"],
        summary:
          "Working on a frontend concept for budget-conscious home design and interior planning.",
        highlights: [
          "Currently in development as a home design platform concept.",
          "Focused on a frontend experience for budget-conscious home design and interior planning."
        ],
        statusNote: "Concept currently in development — not deployed or publicly available yet.",
        repoUrl: "",
        demoUrl: ""
      }
    ]
  },

  /* ------------------------------------------------------------------------
     5. EDUCATION
     ------------------------------------------------------------------------ */
  education: {
    heading: "My Academic Journey",
    subtitle: "Consistent academic performance supporting a strong foundation in Computer Science and Engineering.",
    items: [
      {
        institution: "Pragati Engineering College",
        period: "2025–2029",
        degree: "B.Tech – Computer Science and Engineering (CSM)",
        score: "CGPA: 8.98"
      },
      {
        institution: "GRC Junior College",
        period: "2023–2025",
        degree: "Intermediate",
        score: "Percentage: 97.2%"
      },
      {
        institution: "Smt. GMD High School",
        period: "2023",
        degree: "SSC",
        score: "Percentage: 93%"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     6. CERTIFICATIONS & AI LEARNING
     No invented certificate IDs, links, or missing issue dates.
     ------------------------------------------------------------------------ */
  certifications: {
    heading: "Learning Never Stops",
    subtitle: "Structured certifications and AI-focused learning milestones across emerging technologies.",
    items: [
      {
        title: "Master the Art of Prompting",
        issuer: "IBM",
        highlight: "",
        date: "",
        icon: "sparkles"
      },
      {
        title: "AI Skills Passport",
        issuer: "EY",
        highlight: "",
        date: "",
        icon: "shield"
      },
      {
        title: "AI Fundamentals",
        issuer: "NASSCOM",
        highlight: "Gold achievement",
        date: "",
        icon: "award",
        featured: true
      },
      {
        title: "Python (Basic) Certification",
        issuer: "HackerRank",
        highlight: "",
        date: "July 2026",
        icon: "python"
      },
      {
        title: "Introduction to Claude Cowork",
        issuer: "Anthropic",
        highlight: "",
        date: "",
        icon: "cpu"
      },
      {
        title: "Quantum Leap: Quantum Computing with Visualization",
        issuer: "",
        highlight: "",
        date: "",
        icon: "atom"
      }
    ]
  },

  /* ------------------------------------------------------------------------
     7. ACHIEVEMENTS & PARTICIPATION
     ------------------------------------------------------------------------ */
  achievements: {
    heading: "Milestones & Achievements",
    subtitle: "Highlights from consistent coding practice, platform recognitions, and hackathon participation.",
    items: [
      {
        title: "150+ Problems Solved on LeetCode",
        description: "Solved 150+ coding problems on LeetCode, strengthening problem-solving and algorithmic consistency.",
        icon: "code",
        gold: false
      },
      {
        title: "LeetCode 100 Days Badge (2026)",
        description: "Earned the LeetCode 100 Days Badge (2026) through dedicated daily coding practice.",
        icon: "flame",
        gold: true
      },
      {
        title: "LeetCode Monthly Badge (2026)",
        description: "Earned the LeetCode Monthly Badge (2026) for consistent monthly challenge participation.",
        icon: "trophy",
        gold: true
      },
      {
        title: "5-Star Badges on HackerRank",
        description: "Achieved 5-star badges in 4 programming languages on HackerRank.",
        icon: "star",
        gold: true,
        badges: ["C", "C++", "Python", "Java"]
      }
    ],
    participation: {
      eyebrow: "Hackathon Participation",
      title: "Hack with Hyderabad 3.0",
      organizer: "Microsoft",
      description: "Participated in Hack with Hyderabad 3.0 — Microsoft."
    }
  },

  /* ------------------------------------------------------------------------
     8. CONTACT & SOCIAL LINKS
     Replace empty "" values with your real profile URLs.
     ------------------------------------------------------------------------ */
  contact: {
    heading: "Let's Build Something Great Together",
    subtitle: "I'm always excited to connect with people, explore opportunities, and collaborate on interesting ideas.",
    name: "Sri Lakshmi Sathwika Vemuluri",
    email: "sathwikavemuluri@gmail.com",
    phone: "+91 9652498813",
    location: "Andhra Pradesh, India"
  },

  socialLinks: [
    { key: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/satwika-vemuluri-456903399?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: "linkedin" },
    { key: "github", name: "GitHub", url: "https://github.com/satwikavemuluri62-svg", icon: "github" },
    { key: "leetcode", name: "LeetCode", url: "https://leetcode.com/u/25A31A42A5/", icon: "leetcode" },
    { key: "hackerrank", name: "HackerRank", url: "https://www.hackerrank.com/profile/25A31A42A5", icon: "hackerrank" }
  ],

  /* ------------------------------------------------------------------------
     9. FOOTER
     ------------------------------------------------------------------------ */
  footer: {
    credit: "Designed & Developed with ❤️ by Sathwika"
  }
};

/* ==========================================================================
   ICON LIBRARY (Crisp inline SVGs — zero external dependencies)
   ========================================================================== */

const ICONS = {
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  graduation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`,
  bookOpen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  cpp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17a5 5 0 1 1 0-10"/><path d="M14 9v6M11 12h6M20 9v6M17 12h6"/></svg>`,
  python: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 0-3 1.5-3 3v2h6V6c0-1.5 0-3-3-3Z"/><path d="M9 8H6c-1.8 0-3 1.3-3 4s1.2 4 3 4h2v-2.5c0-1.7 1.3-3 3-3h5"/><path d="M12 21c3 0 3-1.5 3-3v-2H9v2c0 1.5 0 3 3 3Z"/><path d="M15 16h3c1.8 0 3-1.3 3-4s-1.2-4-3-4h-2v2.5c0 1.7-1.3 3-3 3H8"/><circle cx="10.2" cy="5.6" r="0.7" fill="currentColor"/><circle cx="13.8" cy="18.4" r="0.7" fill="currentColor"/></svg>`,
  java: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
  atom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-35 12 12)"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`,
  brackets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  git: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6"/><path d="M18 15V9a3 3 0 0 0-3-3H9"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
  html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 3 1.6 16L12 21l6.4-2L20 3Z"/><path d="M8 8h8l-.5 4H8.5l.4 3.5L12 16.5l3.1-1"/></svg>`,
  css: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 3 1.6 16L12 21l6.4-2L20 3Z"/><path d="M8.5 8h7l-.3 3.5H9.2l.3 3.5 2.5 1 2.5-1"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
  leetcode: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5-7 7 7 7"/><path d="M11 12h9"/><path d="M15.5 3.5 18 6"/></svg>`,
  hackerrank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><path d="M9 8v8M15 8v8M9 12h6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
};

/* ==========================================================================
   UTILITY HELPERS
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastFocusedElement = null;

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getIcon(name) {
  return ICONS[name] || ICONS.sparkles;
}

function isValidUrl(url) {
  return typeof url === "string" && url.trim().length > 0 && url.trim() !== "#";
}

function showToast(message, iconName = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `${getIcon(iconName)}<span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 260);
  }, 3200);
}

/* ==========================================================================
   BESPOKE PROJECT VISUAL ARTWORKS (No fake screenshots)
   ========================================================================== */

function getProjectArtwork(type) {
  switch (type) {
    case "quantum":
      return `
        <div class="art-quantum" aria-hidden="true">
          <svg viewBox="0 0 340 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="48" y1="54" x2="292" y2="54" stroke="rgba(196,181,253,0.45)" stroke-width="2" />
            <line x1="48" y1="88" x2="292" y2="88" stroke="rgba(56,189,248,0.28)" stroke-width="1.5" stroke-dasharray="4 5" />
            <text x="16" y="59" fill="#7DD3FC" font-family="JetBrains Mono, monospace" font-size="14">|0⟩</text>
            <rect x="92" y="34" width="44" height="40" rx="10" fill="rgba(139,92,246,0.28)" stroke="#C4B5FD" stroke-width="1.6"/>
            <text x="114" y="59" text-anchor="middle" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="17">H</text>
            <circle cx="176" cy="54" r="16" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="1.4"/>
            <ellipse cx="176" cy="54" rx="16" ry="6.5" stroke="rgba(196,181,253,0.55)" stroke-width="1.1"/>
            <line x1="176" y1="54" x2="186" y2="41" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="220" y="34" width="44" height="40" rx="10" fill="rgba(56,189,248,0.2)" stroke="#7DD3FC" stroke-width="1.6"/>
            <path d="M231 60a11 11 0 0 1 22 0" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
            <line x1="242" y1="60" x2="250" y2="46" stroke="#7DD3FC" stroke-width="1.6" stroke-linecap="round"/>
            <text x="278" y="59" fill="#C4B5FD" font-family="JetBrains Mono, monospace" font-size="12">0/1</text>
            <text x="170" y="114" text-anchor="middle" fill="rgba(203,213,225,0.68)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="4">0 1 1 0 1 0 0 1</text>
          </svg>
        </div>
      `;

    case "terminal":
      return `
        <div class="art-terminal" aria-hidden="true">
          <div class="mini-terminal">
            <div class="mini-terminal__bar">
              <span class="term-dot"></span>
              <span class="term-dot"></span>
              <span class="term-dot"></span>
              <span class="term-title">password_gen.cpp</span>
            </div>
            <div class="mini-terminal__body">
              <div><span class="term-accent">$</span> ./password_gen</div>
              <div><span class="term-purple">[Options]</span> A-Z · a-z · 0-9 · !@#$</div>
              <div><span class="term-green">Output:</span> ••••••••••••••••</div>
              <div><span class="term-accent">Status:</span> Customized CLI ready_</div>
            </div>
          </div>
        </div>
      `;

    case "network":
      return `
        <div class="art-network" aria-hidden="true">
          <svg viewBox="0 0 340 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M72 86 C118 38, 138 38, 170 64 S224 94, 268 48" stroke="rgba(56,189,248,0.55)" stroke-width="1.8" stroke-dasharray="5 5"/>
            <path d="M72 86 C125 104, 152 88, 170 64 S215 36, 268 48" stroke="rgba(167,139,250,0.45)" stroke-width="1.5"/>
            <circle cx="72" cy="86" r="21" fill="rgba(52,211,153,0.16)" stroke="#34D399" stroke-width="1.5"/>
            <text x="72" y="90" text-anchor="middle" fill="#D1FAE5" font-family="JetBrains Mono, monospace" font-size="9">FARM</text>
            <circle cx="170" cy="64" r="26" fill="rgba(139,92,246,0.28)" stroke="#C4B5FD" stroke-width="1.8"/>
            <text x="170" y="61" text-anchor="middle" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="10">SETU</text>
            <text x="170" y="73" text-anchor="middle" fill="#7DD3FC" font-family="JetBrains Mono, monospace" font-size="9">AI</text>
            <circle cx="268" cy="48" r="21" fill="rgba(56,189,248,0.18)" stroke="#7DD3FC" stroke-width="1.5"/>
            <text x="268" y="52" text-anchor="middle" fill="#E0F2FE" font-family="JetBrains Mono, monospace" font-size="9">BUY</text>
            <text x="170" y="116" text-anchor="middle" fill="rgba(203,213,225,0.62)" font-family="JetBrains Mono, monospace" font-size="10">MARKET LINKAGE CONCEPT</text>
          </svg>
        </div>
      `;

    case "blueprint":
      return `
        <div class="art-blueprint" aria-hidden="true">
          <svg viewBox="0 0 320 130" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="66" y="20" width="188" height="86" rx="8" fill="rgba(139,92,246,0.12)" stroke="#C4B5FD" stroke-width="1.6"/>
            <line x1="156" y1="20" x2="156" y2="72" stroke="rgba(125,211,252,0.7)" stroke-width="1.4"/>
            <line x1="66" y1="72" x2="196" y2="72" stroke="rgba(125,211,252,0.7)" stroke-width="1.4"/>
            <line x1="196" y1="54" x2="254" y2="54" stroke="rgba(196,181,253,0.6)" stroke-width="1.4"/>
            <rect x="80" y="34" width="38" height="22" rx="4" fill="rgba(56,189,248,0.2)" stroke="#7DD3FC" stroke-width="1"/>
            <rect x="172" y="30" width="30" height="14" rx="3" fill="rgba(139,92,246,0.28)"/>
            <rect x="208" y="68" width="32" height="24" rx="4" fill="rgba(196,181,253,0.18)" stroke="#C4B5FD" stroke-width="1"/>
            <path d="M126 72a14 14 0 0 1 14-14v14" stroke="#F8FAFC" stroke-opacity="0.55" stroke-width="1"/>
            <text x="160" y="121" text-anchor="middle" fill="rgba(203,213,225,0.68)" font-family="JetBrains Mono, monospace" font-size="10">INTERIOR PLANNING CONCEPT</text>
          </svg>
        </div>
      `;

    default:
      return "";
  }
}

/* ==========================================================================
   RENDER FUNCTIONS (Populating every section from portfolioData)
   ========================================================================== */

function renderNavbar() {
  document.getElementById("navLogo").textContent = portfolioData.personal.logo;
  document.getElementById("navName").textContent = portfolioData.personal.shortName;
  document.title = `${portfolioData.personal.shortName} | Developer Portfolio`;
}

function renderHero() {
  const { personal } = portfolioData;

  document.getElementById("heroBadge").textContent = personal.badge;
  document.getElementById("heroHeadline").innerHTML = `
    ${escapeHTML(personal.headlineStart)}
    <span class="accent-word">${escapeHTML(personal.headlineAccent)}</span>
  `;
  document.getElementById("heroFullName").textContent = personal.fullName;
  document.getElementById("heroDescription").textContent = personal.description;

  // Hero Action Buttons
  const actionsEl = document.getElementById("heroActions");
  actionsEl.innerHTML = `
    <a href="#projects" class="btn btn--primary">
      <span>Explore My Work</span>
      ${getIcon("arrowRight")}
    </a>
    <a href="${escapeHTML(personal.resumeUrl)}" download="${escapeHTML(personal.resumeFileName)}" class="btn btn--glass js-download-resume" id="resumeBtn">
      ${getIcon("download")}
      <span>Download Resume</span>
    </a>
    <a href="#contact" class="btn btn--ghost">
      ${getIcon("mail")}
      <span>Let's Connect</span>
    </a>
  `;

  // Hero Meta Strip
  document.getElementById("heroMeta").innerHTML =
    personal.metaHighlights
      .map(
        (item) => `
          <span class="hero-meta-item">
            ${getIcon(item.icon)}
            <span>${escapeHTML(item.label)}</span>
          </span>
        `
      )
      .join("") +
    `
      <button type="button" class="hero-meta-item hero-meta-action" data-open-resume="true" aria-label="Preview resume">
        ${getIcon("fileText")}
        <span>Preview Resume</span>
      </button>
    `;

  // Profile Visual (Image if provided, otherwise elegant initials-based visual)
  const profileFrame = document.getElementById("profileFrame");
  const initialsHTML = `
    <div class="profile-inner">
      <div class="monogram-visual">
        <span class="monogram-letters">${escapeHTML(personal.logo)}</span>
        <span class="monogram-tag">${escapeHTML(personal.profileTag)}</span>
      </div>
    </div>
  `;

  if (personal.profileImage && personal.profileImage.trim() !== "") {
    profileFrame.innerHTML = `
      <div class="profile-inner">
        <img
          src="${escapeHTML(personal.profileImage)}"
          alt="Portrait of ${escapeHTML(personal.fullName)}"
          class="profile-photo"
          id="profilePhotoImg"
        >
      </div>
    `;
    const img = document.getElementById("profilePhotoImg");
    img.addEventListener("error", () => {
      profileFrame.innerHTML = initialsHTML;
    });
  } else {
    profileFrame.innerHTML = initialsHTML;
  }

  // Floating Tech Chips
  document.getElementById("floatingIcons").innerHTML = personal.floatingChips
    .map(
      (chip) => `
        <span class="float-chip float-chip--${escapeHTML(chip.pos)}">
          ${getIcon(chip.icon)}
          <span>${escapeHTML(chip.label)}</span>
        </span>
      `
    )
    .join("");
}

function renderAbout() {
  const { about } = portfolioData;

  document.getElementById("aboutHeading").textContent = about.heading;

  document.getElementById("aboutBio").innerHTML = about.paragraphs
    .map((p, index) => {
      if (index === 0) {
        return `<p>${escapeHTML(p).replace(
          escapeHTML(portfolioData.personal.fullName),
          `<span class="text-highlight">${escapeHTML(portfolioData.personal.fullName)}</span>`
        )}</p>`;
      }
      return `<p>${escapeHTML(p)}</p>`;
    })
    .join("");

  document.getElementById("aboutPillars").innerHTML = about.pillars
    .map(
      (pillar, idx) => `
        <article class="pillar-card glass-card is-interactive reveal" style="--reveal-delay: ${idx * 90}ms">
          <div class="pillar-icon">${getIcon(pillar.icon)}</div>
          <div>
            <h3>${escapeHTML(pillar.title)}</h3>
            <p>${escapeHTML(pillar.text)}</p>
          </div>
        </article>
      `
    )
    .join("");

  document.getElementById("aboutStats").innerHTML = about.stats
    .map(
      (stat, idx) => `
        <div class="stat-card glass-card is-interactive reveal" style="--reveal-delay: ${idx * 100}ms">
          <span
            class="stat-value"
            data-target="${escapeHTML(stat.value)}"
            data-decimals="${escapeHTML(stat.decimals)}"
            data-suffix="${escapeHTML(stat.suffix)}"
          >0${escapeHTML(stat.suffix)}</span>
          <span class="stat-label">${escapeHTML(stat.label)}</span>
        </div>
      `
    )
    .join("");
}

function renderSkills() {
  const { skills } = portfolioData;

  document.getElementById("skillsHeading").textContent = skills.heading;
  document.getElementById("skillsSubtitle").textContent = skills.subtitle;

  document.getElementById("skillsGrid").innerHTML = skills.categories
    .map(
      (category, idx) => `
        <article class="skill-category glass-card is-interactive reveal" style="--reveal-delay: ${idx * 80}ms">
          <div class="skill-category__header">
            <div class="skill-category__icon">${getIcon(category.icon)}</div>
            <h3 class="skill-category__title">${escapeHTML(category.title)}</h3>
            <span class="skill-category__count">${category.items.length}</span>
          </div>
          <ul class="skill-list">
            ${category.items
              .map(
                (item) => `
                  <li class="skill-chip">
                    ${getIcon(item.icon)}
                    <span>${escapeHTML(item.name)}</span>
                  </li>
                `
              )
              .join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects() {
  const { projects } = portfolioData;

  document.getElementById("projectsHeading").textContent = projects.heading;
  document.getElementById("projectsSubtitle").textContent = projects.subtitle;

  document.getElementById("projectsGrid").innerHTML = projects.items
    .map((project, idx) => {
      const isCompleted = project.status === "completed";
      const badgeClass = isCompleted ? "status-badge--completed" : "status-badge--dev";

      return `
        <article
          class="project-card glass-card is-interactive reveal"
          data-status="${escapeHTML(project.status)}"
          style="--reveal-delay: ${idx * 90}ms"
        >
          <div class="project-visual">
            <div class="project-visual__overlay">
              <span class="project-index">PROJECT ${escapeHTML(project.index)}</span>
              <span class="status-badge ${badgeClass}">
                <span class="status-badge__dot" aria-hidden="true"></span>
                ${escapeHTML(project.statusLabel)}
              </span>
            </div>
            ${getProjectArtwork(project.artType)}
          </div>

          <div class="project-body">
            <p class="project-category">${escapeHTML(project.category)}</p>
            <h3 class="project-title">${escapeHTML(project.title)}</h3>
            <p class="project-summary">${escapeHTML(project.summary)}</p>

            <ul class="project-tags" aria-label="Technologies and focus areas">
              ${project.technologies
                .map((tech) => `<li class="tech-tag">${escapeHTML(tech)}</li>`)
                .join("")}
            </ul>

            <div class="project-footer">
              <button
                type="button"
                class="project-details-btn"
                data-project-id="${escapeHTML(project.id)}"
              >
                <span>View Details</span>
                ${getIcon("arrowRight")}
              </button>

              <div class="project-links-mini">
                ${renderProjectMiniLink(project.repoUrl, "GitHub Repository", "github", project.title)}
                ${renderProjectMiniLink(project.demoUrl, "Live Demo", "external", project.title)}
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderProjectMiniLink(url, label, iconName, projectTitle) {
  if (isValidUrl(url)) {
    return `
      <a
        href="${escapeHTML(url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="icon-link-btn"
        aria-label="${escapeHTML(label)} for ${escapeHTML(projectTitle)}"
        title="${escapeHTML(label)}"
      >
        ${getIcon(iconName)}
      </a>
    `;
  }

  return `
    <button
      type="button"
      class="icon-link-btn is-placeholder"
      data-placeholder-label="${escapeHTML(label)} for ${escapeHTML(projectTitle)}"
      aria-label="${escapeHTML(label)} placeholder — not yet linked"
      title="${escapeHTML(label)} (add link in script.js)"
    >
      ${getIcon(iconName)}
    </button>
  `;
}

function renderEducation() {
  const { education } = portfolioData;

  document.getElementById("educationHeading").textContent = education.heading;
  document.getElementById("educationSubtitle").textContent = education.subtitle;

  document.getElementById("timelineItems").innerHTML = education.items
    .map(
      (edu, idx) => `
        <article class="timeline-item reveal" style="--reveal-delay: ${idx * 110}ms">
          <span class="timeline-marker" aria-hidden="true"></span>
          <div class="timeline-card glass-card is-interactive">
            <span class="timeline-period">
              ${getIcon("calendar")}
              <span>${escapeHTML(edu.period)}</span>
            </span>
            <h3 class="timeline-institution">${escapeHTML(edu.institution)}</h3>
            <p class="timeline-degree">${escapeHTML(edu.degree)}</p>
            <span class="timeline-score">${escapeHTML(edu.score)}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCertifications() {
  const { certifications } = portfolioData;

  document.getElementById("certificationsHeading").textContent = certifications.heading;
  document.getElementById("certificationsSubtitle").textContent = certifications.subtitle;

  document.getElementById("certificationsGrid").innerHTML = certifications.items
    .map(
      (cert, idx) => `
        <article
          class="cert-card glass-card is-interactive ${cert.featured ? "cert-card--gold" : ""} reveal"
          style="--reveal-delay: ${idx * 70}ms"
        >
          <div class="cert-card__top">
            <div class="cert-icon">${getIcon(cert.icon)}</div>
            ${
              cert.highlight
                ? `<span class="cert-badge">${escapeHTML(cert.highlight)}</span>`
                : cert.date
                ? `<span class="cert-date-chip">${escapeHTML(cert.date)}</span>`
                : ""
            }
          </div>
          <h3 class="cert-title">${escapeHTML(cert.title)}</h3>
          ${
            cert.issuer
              ? `<p class="cert-meta"><span class="cert-issuer">${escapeHTML(cert.issuer)}</span>${
                  cert.highlight && cert.date ? `<span>· ${escapeHTML(cert.date)}</span>` : ""
                }</p>`
              : `<p class="cert-meta"><span>Quantum Computing Learning</span></p>`
          }
        </article>
      `
    )
    .join("");
}

function renderAchievements() {
  const { achievements } = portfolioData;

  document.getElementById("achievementsHeading").textContent = achievements.heading;
  document.getElementById("achievementsSubtitle").textContent = achievements.subtitle;

  document.getElementById("achievementsGrid").innerHTML = achievements.items
    .map(
      (item, idx) => `
        <article class="achievement-card glass-card is-interactive reveal" style="--reveal-delay: ${idx * 85}ms">
          <div class="achievement-icon ${item.gold ? "achievement-icon--gold" : ""}">
            ${getIcon(item.icon)}
          </div>
          <div class="achievement-body">
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.description)}</p>
            ${
              item.badges
                ? `
                  <div class="badge-pills" aria-label="Languages with 5-star HackerRank badges">
                    ${item.badges
                      .map(
                        (lang) => `
                          <span class="star-pill">
                            ${getIcon("star")}
                            <span>5★ ${escapeHTML(lang)}</span>
                          </span>
                        `
                      )
                      .join("")}
                  </div>
                `
                : ""
            }
          </div>
        </article>
      `
    )
    .join("");

  const part = achievements.participation;
  document.getElementById("participationWrap").innerHTML = `
    <article class="participation-card glass-card is-interactive reveal">
      <div class="participation-left">
        <div class="achievement-icon">${getIcon("sparkles")}</div>
        <div>
          <p class="participation-eyebrow">${escapeHTML(part.eyebrow)}</p>
          <h3 class="participation-title">${escapeHTML(part.title)} — ${escapeHTML(part.organizer)}</h3>
          <p class="participation-org">${escapeHTML(part.description)}</p>
        </div>
      </div>
      <span class="participation-pill">Participant · ${escapeHTML(part.organizer)}</span>
    </article>
  `;
}

function renderContact() {
  const { contact, socialLinks } = portfolioData;

  document.getElementById("contactHeading").textContent = contact.heading;
  document.getElementById("contactSubtitle").textContent = contact.subtitle;

  const socialsHTML = socialLinks
    .map((social) => {
      if (isValidUrl(social.url)) {
        return `
          <a href="${escapeHTML(social.url)}" target="_blank" rel="noopener noreferrer" class="social-pill">
            <span class="social-pill__left">${getIcon(social.icon)}<span>${escapeHTML(social.name)}</span></span>
            ${getIcon("external")}
          </a>
        `;
      }
      return `
        <button
          type="button"
          class="social-pill"
          data-placeholder-label="${escapeHTML(social.name)} profile link"
          aria-label="${escapeHTML(social.name)} link placeholder"
        >
          <span class="social-pill__left">${getIcon(social.icon)}<span>${escapeHTML(social.name)}</span></span>
          <span class="social-pill__hint">Add URL</span>
        </button>
      `;
    })
    .join("");

  document.getElementById("contactCard").innerHTML = `
    <div class="contact-lead">
      <h3 class="contact-name">${escapeHTML(contact.name)}</h3>
      <p class="contact-text">${escapeHTML(contact.subtitle)}</p>

      <div class="contact-actions">
        <a href="mailto:${escapeHTML(contact.email)}" class="btn btn--primary">
          ${getIcon("mail")}
          <span>Email Me</span>
        </a>
        <a href="tel:${escapeHTML(contact.phone.replace(/\s+/g, ""))}" class="btn btn--glass">
          ${getIcon("phone")}
          <span>Call Me</span>
        </a>
      </div>

      <div class="social-grid" aria-label="Social profile links">
        ${socialsHTML}
      </div>
    </div>

    <div class="contact-details">
      <div class="contact-row">
        <div class="contact-row__icon">${getIcon("mail")}</div>
        <div class="contact-row__info">
          <span class="contact-row__label">Email</span>
          <a href="mailto:${escapeHTML(contact.email)}" class="contact-row__value">${escapeHTML(contact.email)}</a>
        </div>
        <button type="button" class="copy-btn" id="copyEmailBtn" aria-label="Copy email address" title="Copy email">
          ${getIcon("copy")}
        </button>
      </div>

      <div class="contact-row">
        <div class="contact-row__icon">${getIcon("phone")}</div>
        <div class="contact-row__info">
          <span class="contact-row__label">Phone</span>
          <a href="tel:${escapeHTML(contact.phone.replace(/\s+/g, ""))}" class="contact-row__value">${escapeHTML(contact.phone)}</a>
        </div>
      </div>

      <div class="contact-row">
        <div class="contact-row__icon">${getIcon("mapPin")}</div>
        <div class="contact-row__info">
          <span class="contact-row__label">Location</span>
          <span class="contact-row__value">${escapeHTML(contact.location)}</span>
        </div>
      </div>

      <div class="contact-row contact-row--resume">
        <div class="contact-row__icon">${getIcon("fileText")}</div>
        <div class="contact-row__info">
          <span class="contact-row__label">Resume</span>
          <span class="contact-row__value">${escapeHTML(portfolioData.personal.resumeFileName)}</span>
        </div>
        <div class="contact-resume-actions">
          <button type="button" class="resume-chip-btn" data-open-resume="true" aria-label="Preview resume">
            <span>View</span>
          </button>
          <a
            href="${escapeHTML(portfolioData.personal.resumeUrl)}"
            download="${escapeHTML(portfolioData.personal.resumeFileName)}"
            class="copy-btn js-download-resume"
            aria-label="Download resume PDF"
            title="Download Resume PDF"
          >
            ${getIcon("download")}
          </a>
        </div>
      </div>
    </div>
  `;
}

function renderFooter() {
  const year = new Date().getFullYear();
  document.getElementById("footerLogo").textContent = portfolioData.personal.logo;
  document.getElementById("footerCredit").textContent = portfolioData.footer.credit;
  document.getElementById("footerCopy").textContent = `© ${year} ${portfolioData.personal.shortName}. All rights reserved.`;

  document.getElementById("footerSocials").innerHTML = portfolioData.socialLinks
    .map((social) => {
      if (isValidUrl(social.url)) {
        return `
          <a
            href="${escapeHTML(social.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="icon-link-btn"
            aria-label="${escapeHTML(social.name)}"
          >
            ${getIcon(social.icon)}
          </a>
        `;
      }
      return `
        <button
          type="button"
          class="icon-link-btn is-placeholder"
          data-placeholder-label="${escapeHTML(social.name)} profile link"
          aria-label="${escapeHTML(social.name)} placeholder"
          title="${escapeHTML(social.name)} (add URL in script.js)"
        >
          ${getIcon(social.icon)}
        </button>
      `;
    })
    .join("");
}

/* ==========================================================================
   INTERACTIONS & ANIMATIONS
   ========================================================================== */

/* 1. Animated Role Typing Effect */
function initTypingEffect() {
  const el = document.getElementById("typedRole");
  const roles = portfolioData.personal.roles;
  if (!el || !roles.length) return;

  if (prefersReducedMotion) {
    el.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      el.textContent = current.slice(0, charIndex);
    } else {
      charIndex += 1;
      el.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charIndex === current.length) {
      isDeleting = true;
      delay = 1900;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 360;
    }

    window.setTimeout(tick, delay);
  }

  tick();
}

/* 2. Mobile Navigation Drawer */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));

  function setMenuOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  // Close mobile menu when tapping outside the navbar or resizing to desktop
  document.addEventListener("click", (event) => {
    if (drawer.classList.contains("is-open") && !navbar.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && drawer.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  // Swipe up on the open mobile drawer to dismiss smoothly
  let drawerTouchStartY = null;
  drawer.addEventListener(
    "touchstart",
    (event) => {
      if (drawer.scrollTop <= 0 && event.touches.length === 1) {
        drawerTouchStartY = event.touches[0].clientY;
      } else {
        drawerTouchStartY = null;
      }
    },
    { passive: true }
  );
  drawer.addEventListener(
    "touchend",
    (event) => {
      if (drawerTouchStartY === null || !drawer.classList.contains("is-open")) return;
      const endY = event.changedTouches[0]?.clientY ?? drawerTouchStartY;
      if (drawerTouchStartY - endY > 48) {
        setMenuOpen(false);
      }
      drawerTouchStartY = null;
    },
    { passive: true }
  );

  // Scroll state + Active section highlighting + Scroll progress bar + Back to top
  const sections = ["home", "about", "skills", "projects", "education", "certifications", "achievements", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const ringFill = document.getElementById("progressRingFill");
  const timeline = document.getElementById("educationTimeline");
  const timelineProgress = document.getElementById("timelineProgress");
  const ringCircumference = 2 * Math.PI * 21;

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    navbar.classList.toggle("is-scrolled", scrollY > 28);
    progressBar.style.width = `${progress * 100}%`;

    backToTop.classList.toggle("is-visible", scrollY > 360);
    if (ringFill) {
      ringFill.style.strokeDashoffset = `${ringCircumference * (1 - progress)}`;
    }

    // Active section mapping (certifications keeps education/achievements tidy)
    let activeId = "home";
    const marker = scrollY + window.innerHeight * 0.34;
    for (const section of sections) {
      if (section.offsetTop <= marker) {
        activeId = section.id === "certifications" ? "education" : section.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === activeId);
    });

    // Animated education timeline fill line
    if (timeline && timelineProgress) {
      const rect = timeline.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const filled = Math.min(Math.max((viewportTrigger - rect.top) / rect.height, 0), 1);
      timelineProgress.style.height = `${filled * 100}%`;
    }
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  updateScrollUI();
}

/* 3. Scroll Reveal Animations & Count-Up Statistics */
function initScrollReveals() {
  const reveals = document.querySelectorAll(".reveal");
  const statValues = document.querySelectorAll(".stat-value");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    statValues.forEach((el) => {
      const target = Number(el.dataset.target);
      const decimals = Number(el.dataset.decimals || 0);
      el.textContent = `${target.toFixed(decimals)}${el.dataset.suffix || ""}`;
    });
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || "";
        const duration = 1200;
        const startTime = performance.now();

        function step(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          el.textContent = `${value.toFixed(decimals)}${suffix}`;

          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.textContent = `${target.toFixed(decimals)}${suffix}`;
          }
        }

        window.requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statValues.forEach((el) => statObserver.observe(el));
}

/* 4. Interactive Project Filters */
function initProjectFilters() {
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.status === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* 5. Project Details Modal */
function initProjectModal() {
  const overlay = document.getElementById("projectModal");
  const content = document.getElementById("modalContent");
  const closeBtn = document.getElementById("modalClose");

  function openModal(projectId) {
    const project = portfolioData.projects.items.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;
    const isCompleted = project.status === "completed";
    const badgeClass = isCompleted ? "status-badge--completed" : "status-badge--dev";

    content.innerHTML = `
      <div class="modal-meta">
        <span class="project-index">PROJECT ${escapeHTML(project.index)}</span>
        <span class="status-badge ${badgeClass}">
          <span class="status-badge__dot" aria-hidden="true"></span>
          ${escapeHTML(project.statusLabel)}
        </span>
      </div>

      <h3 class="modal-title" id="modalTitle">${escapeHTML(project.title)}</h3>
      <p class="modal-category">${escapeHTML(project.category)}</p>

      <div class="modal-section">
        <h4>Overview</h4>
        <p>${escapeHTML(project.summary)}</p>
      </div>

      <div class="modal-section">
        <h4>Key Details</h4>
        <ul class="modal-list">
          ${project.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Technologies / Focus</h4>
        <ul class="project-tags">
          ${project.technologies.map((t) => `<li class="tech-tag">${escapeHTML(t)}</li>`).join("")}
        </ul>
      </div>

      <p class="modal-note">${escapeHTML(project.statusNote)}</p>

      <div class="modal-actions">
        ${
          isValidUrl(project.repoUrl)
            ? `<a href="${escapeHTML(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">${getIcon("github")}<span>View Repository</span></a>`
            : `<button type="button" class="btn btn--glass btn--sm" data-placeholder-label="Repository link for ${escapeHTML(project.title)}">${getIcon("github")}<span>Repository (Add URL)</span></button>`
        }
        ${
          isValidUrl(project.demoUrl)
            ? `<a href="${escapeHTML(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost btn--sm">${getIcon("external")}<span>Live Demo</span></a>`
            : `<button type="button" class="btn btn--ghost btn--sm" data-placeholder-label="Demo link for ${escapeHTML(project.title)}">${getIcon("external")}<span>Demo (Add URL)</span></button>`
        }
      </div>
    `;

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const detailsBtn = event.target.closest("[data-project-id]");
    if (detailsBtn) {
      openModal(detailsBtn.dataset.projectId);
      return;
    }

    const placeholderBtn = event.target.closest("[data-placeholder-label]");
    if (placeholderBtn) {
      const label = placeholderBtn.dataset.placeholderLabel;
      showToast(`Placeholder: update your ${label} inside script.js (portfolioData).`, "info");
    }
  });

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Swipe down to dismiss the mobile bottom-sheet modal
  const panel = overlay.querySelector(".modal-panel");
  if (panel) {
    let startY = null;
    let deltaY = 0;

    panel.addEventListener(
      "touchstart",
      (event) => {
        if (window.innerWidth > 640 || panel.scrollTop > 0 || event.touches.length !== 1) {
          startY = null;
          return;
        }
        startY = event.touches[0].clientY;
        deltaY = 0;
        panel.classList.add("is-dragging");
      },
      { passive: true }
    );

    panel.addEventListener(
      "touchmove",
      (event) => {
        if (startY === null || event.touches.length !== 1) return;
        const currentY = event.touches[0].clientY;
        deltaY = Math.max(0, currentY - startY);
        if (deltaY > 0) {
          panel.style.transform = `translateY(${deltaY}px)`;
          overlay.style.opacity = String(Math.max(0.45, 1 - deltaY / 420));
        }
      },
      { passive: true }
    );

    function finishDrag() {
      if (startY === null) return;
      panel.classList.remove("is-dragging");
      panel.style.transform = "";
      overlay.style.opacity = "";
      if (deltaY > 90) {
        closeModal();
      }
      startY = null;
      deltaY = 0;
    }

    panel.addEventListener("touchend", finishDrag, { passive: true });
    panel.addEventListener("touchcancel", finishDrag, { passive: true });
  }
}

/* 6. Copy Email & Graceful Resume Check */
function initContactActions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = portfolioData.contact.email;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
        }
        copyBtn.innerHTML = getIcon("check");
        showToast("Email address copied to clipboard!", "check");
        window.setTimeout(() => {
          copyBtn.innerHTML = getIcon("copy");
        }, 2000);
      } catch {
        showToast(`Email: ${email}`, "mail");
      }
    });
  }

  // Check for resume.pdf via HEAD when served over HTTP(S) (delegated for lazy modal buttons too)
  if (window.location.protocol.startsWith("http")) {
    document.addEventListener("click", async (event) => {
      const btn = event.target.closest(".js-download-resume");
      if (!btn) return;
      const url = portfolioData.personal.resumeUrl;
      if (!url || /^https?:\/\//i.test(url)) return;
      event.preventDefault();
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) {
          const a = document.createElement("a");
          a.href = url;
          a.download = portfolioData.personal.resumeFileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
          showToast(`Add your PDF as "${url}" in the project folder to enable download.`, "info");
        }
      } catch {
        showToast(`Add your PDF as "${url}" in the project folder to enable download.`, "info");
      }
    });
  }
}

/* 6b. Interactive Theme-Matched Resume Preview Modal */
function buildResumeSheetHTML() {
  const { personal, contact, socialLinks, education, skills, projects, certifications, achievements } = portfolioData;

  const profilePills = socialLinks
    .filter((s) => isValidUrl(s.url))
    .map(
      (s) => `
        <a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer" class="rs-pill">
          ${getIcon(s.icon)}
          <span>${escapeHTML(s.name)}</span>
        </a>
      `
    )
    .join("");

  const eduRows = education.items
    .map(
      (item) => `
        <div class="rs-edu-row">
          <div>
            <div class="rs-edu-school">${escapeHTML(item.institution)}</div>
            <div class="rs-edu-degree">${escapeHTML(item.degree)}</div>
          </div>
          <div class="rs-edu-right">
            <span class="rs-period">${escapeHTML(item.period)}</span>
            <span class="rs-score">${escapeHTML(item.score)}</span>
          </div>
        </div>
      `
    )
    .join("");

  const skillBlocks = skills.categories
    .map(
      (cat) => `
        <div class="rs-skill-box">
          <div class="rs-skill-title">${escapeHTML(cat.title)}</div>
          <div class="rs-skill-pills">
            ${cat.items.map((it) => `<span class="rs-chip">${escapeHTML(it.name)}</span>`).join("")}
          </div>
        </div>
      `
    )
    .join("");

  const projectBlocks = projects.items
    .map(
      (proj) => `
        <article class="rs-project ${proj.status === "in-development" ? "rs-project--concept" : ""}">
          <div class="rs-project-head">
            <h4 class="rs-project-title">${escapeHTML(proj.title)}</h4>
            <span class="rs-project-meta">${escapeHTML(
              proj.status === "completed" ? proj.technologies.join(", ") : proj.category
            )}</span>
          </div>
          <ul class="rs-bullets">
            ${proj.highlights.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");

  const certRows = certifications.items
    .map(
      (cert) => `
        <li class="rs-cert-row">
          <span class="rs-cert-title">
            ${escapeHTML(cert.title)}${
              cert.highlight ? ` <span class="rs-gold-tag">${escapeHTML(cert.highlight)}</span>` : ""
            }
          </span>
          ${
            cert.issuer || cert.date
              ? `<span class="rs-cert-meta">${escapeHTML(
                  [cert.issuer, cert.date].filter(Boolean).join(" · ")
                )}</span>`
              : ""
          }
        </li>
      `
    )
    .join("");

  const achieveBullets = achievements.items
    .map((item) => `<li>${escapeHTML(item.description)}</li>`)
    .join("");

  return `
    <div class="resume-modal-header">
      <div>
        <span class="section-eyebrow">Curriculum Vitae</span>
        <h3 class="modal-title" id="resumeModalTitle">Resume Preview</h3>
      </div>
      <div class="resume-modal-toolbar">
        <a
          href="${escapeHTML(personal.resumeUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--ghost btn--sm"
        >
          ${getIcon("external")}
          <span>Open PDF</span>
        </a>
        <a
          href="${escapeHTML(personal.resumeUrl)}"
          download="${escapeHTML(personal.resumeFileName)}"
          class="btn btn--primary btn--sm js-download-resume"
        >
          ${getIcon("download")}
          <span>Download PDF</span>
        </a>
      </div>
    </div>

    <div class="resume-sheet">
      <div class="rs-hero">
        <div class="rs-hero-top">
          <span class="rs-monogram">${escapeHTML(personal.logo)}</span>
          <div>
            <h4 class="rs-name">${escapeHTML(contact.name)}</h4>
            <p class="rs-tagline">B.Tech Computer Science &amp; Engineering (CSM) · Aspiring AI Developer</p>
          </div>
        </div>
        <div class="rs-contact-line">
          <a href="tel:${escapeHTML(contact.phone.replace(/\s+/g, ""))}">${escapeHTML(contact.phone)}</a>
          <span>•</span>
          <a href="mailto:${escapeHTML(contact.email)}">${escapeHTML(contact.email)}</a>
          <span>•</span>
          <span>${escapeHTML(contact.location)}</span>
        </div>
        ${profilePills ? `<div class="rs-pills">${profilePills}</div>` : ""}
      </div>

      <div class="rs-body">
        <section class="rs-section">
          <h5 class="rs-section-title">Professional Summary</h5>
          <p class="rs-summary">${escapeHTML(personal.resumeSummary)}</p>
        </section>

        <section class="rs-section">
          <h5 class="rs-section-title">Education</h5>
          <div class="rs-edu-list">${eduRows}</div>
        </section>

        <section class="rs-section">
          <h5 class="rs-section-title">Technical Skills</h5>
          <div class="rs-skills-grid">${skillBlocks}</div>
        </section>

        <section class="rs-section">
          <h5 class="rs-section-title">Projects</h5>
          <div class="rs-projects">${projectBlocks}</div>
        </section>

        <div class="rs-split">
          <section class="rs-section">
            <h5 class="rs-section-title">Certifications &amp; AI Learning</h5>
            <ul class="rs-cert-list">${certRows}</ul>
          </section>

          <div class="rs-split-right">
            <section class="rs-section">
              <h5 class="rs-section-title">Participation</h5>
              <div class="rs-participation">${escapeHTML(achievements.participation.description)}</div>
            </section>

            <section class="rs-section">
              <h5 class="rs-section-title">Achievements</h5>
              <ul class="rs-bullets rs-achieve-box">${achieveBullets}</ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  `;
}

function initResumeModal() {
  const overlay = document.getElementById("resumeModal");
  const content = document.getElementById("resumeModalContent");
  const closeBtn = document.getElementById("resumeModalClose");
  if (!overlay || !content || !closeBtn) return;

  let rendered = false;
  let resumeLastFocus = null;

  function openResumeModal() {
    if (!rendered) {
      content.innerHTML = buildResumeSheetHTML();
      rendered = true;
    }
    resumeLastFocus = document.activeElement;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeResumeModal() {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (resumeLastFocus && typeof resumeLastFocus.focus === "function") {
      resumeLastFocus.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-resume]");
    if (trigger) {
      openResumeModal();
    }
  });

  closeBtn.addEventListener("click", closeResumeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeResumeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) {
      closeResumeModal();
    }
  });

  // Swipe down to dismiss on mobile
  const panel = overlay.querySelector(".modal-panel");
  if (panel) {
    let startY = null;
    let deltaY = 0;

    panel.addEventListener(
      "touchstart",
      (event) => {
        if (window.innerWidth > 640 || panel.scrollTop > 0 || event.touches.length !== 1) {
          startY = null;
          return;
        }
        startY = event.touches[0].clientY;
        deltaY = 0;
        panel.classList.add("is-dragging");
      },
      { passive: true }
    );

    panel.addEventListener(
      "touchmove",
      (event) => {
        if (startY === null || event.touches.length !== 1) return;
        deltaY = Math.max(0, event.touches[0].clientY - startY);
        if (deltaY > 0) {
          panel.style.transform = `translateY(${deltaY}px)`;
          overlay.style.opacity = String(Math.max(0.45, 1 - deltaY / 420));
        }
      },
      { passive: true }
    );

    function finishDrag() {
      if (startY === null) return;
      panel.classList.remove("is-dragging");
      panel.style.transform = "";
      overlay.style.opacity = "";
      if (deltaY > 90) {
        closeResumeModal();
      }
      startY = null;
      deltaY = 0;
    }

    panel.addEventListener("touchend", finishDrag, { passive: true });
    panel.addEventListener("touchcancel", finishDrag, { passive: true });
  }
}

/* 7. Glass Card Mouse Spotlight & Subtle Desktop Custom Cursor */
function initPointerEffects() {
  if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion) return;

  // Radial spotlight inside glass cards
  document.addEventListener("mousemove", (event) => {
    const card = event.target.closest(".glass-card.is-interactive");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);
  });

  // Subtle non-blocking custom cursor
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    document.body.classList.add("cursor-active");

    const interactive = event.target.closest("a, button, .filter-btn, .skill-chip");
    document.body.classList.toggle("cursor-hover", Boolean(interactive));
  });

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-active", "cursor-hover");
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    window.requestAnimationFrame(animateRing);
  }
  animateRing();
}

/* 7b. Theme-Matched Smoky Cursor & Mobile Touch Smoke Response (Canvas) */
function initSmokeCursor() {
  if (prefersReducedMotion) return;

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const canvas = document.getElementById("smokeCursorCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx || typeof ctx.createRadialGradient !== "function") return;

  // Color palette harmonized with style.css (#8B5CF6, #C4B5FD, #38BDF8, #7DD3FC)
  const PALETTE = [
    [139, 92, 246],  // Primary purple (#8B5CF6)
    [167, 139, 250], // Soft violet (#A78BFA)
    [196, 181, 253], // Lavender mist (#C4B5FD)
    [56, 189, 248],  // Secondary sky blue (#38BDF8)
    [125, 211, 252]  // Soft ice cyan (#7DD3FC)
  ];

  // Pre-render multi-lobed wispy smoke sprites for silky 60fps performance
  function createSmokeSprite([r, g, b]) {
    const size = 128;
    const off = document.createElement("canvas");
    off.width = size;
    off.height = size;
    const octx = off.getContext("2d");
    if (!octx || typeof octx.createRadialGradient !== "function") return null;

    const lobes = [
      { x: size * 0.5, y: size * 0.5, rad: size * 0.48, a: 0.34 },
      { x: size * 0.38, y: size * 0.44, rad: size * 0.34, a: 0.22 },
      { x: size * 0.63, y: size * 0.56, rad: size * 0.32, a: 0.2 }
    ];

    lobes.forEach((lobe) => {
      const grad = octx.createRadialGradient(lobe.x, lobe.y, 0, lobe.x, lobe.y, lobe.rad);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${lobe.a})`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${lobe.a * 0.42})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      octx.fillStyle = grad;
      octx.beginPath();
      octx.arc(lobe.x, lobe.y, lobe.rad, 0, Math.PI * 2);
      octx.fill();
    });

    return off;
  }

  const sprites = PALETTE.map(createSmokeSprite).filter(Boolean);
  if (!sprites.length) return;

  const MAX_PARTICLES = isFinePointer ? 180 : 64;
  const particles = [];
  let width = 0;
  let height = 0;
  let lastX = null;
  let lastY = null;
  let rafId = null;
  let isHovering = false;
  let hueCursor = 0;
  let frameTime = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, isFinePointer ? 1.5 : 1.25);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnPuff(x, y, vx = 0, vy = 0, opts = {}) {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }

    // Shift toward cyan/ice mist when hovering interactive controls
    const spriteIndex = isHovering
      ? (Math.random() < 0.65 ? 3 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * 3))
      : (Math.floor(hueCursor) + Math.floor(Math.random() * 2)) % sprites.length;

    hueCursor = (hueCursor + 0.14) % sprites.length;

    const baseSize = opts.size ?? (24 + Math.random() * 24);
    particles.push({
      x: x + (Math.random() - 0.5) * (opts.jitter ?? 6),
      y: y + (Math.random() - 0.5) * (opts.jitter ?? 6),
      vx: vx * 0.18 + (Math.random() - 0.5) * (opts.spread ?? 0.65),
      vy: vy * 0.18 - 0.35 - Math.random() * 0.55 + (Math.random() - 0.5) * (opts.spread ?? 0.5),
      size: baseSize,
      maxSize: baseSize * (opts.expand ?? (2.3 + Math.random() * 1.1)),
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      age: 0,
      life: opts.life ?? (44 + Math.random() * 34),
      alpha: opts.alpha ?? (isHovering ? 0.52 : 0.42),
      seed: Math.random() * 100,
      sprite: sprites[spriteIndex % sprites.length]
    });
  }

  function startLoop() {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(render);
  }

  function render() {
    frameTime += 0.022;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += 1;

      if (p.age >= p.life) {
        particles.splice(i, 1);
        continue;
      }

      const t = p.age / p.life;

      // Subtle curl drift so wisps billow and swirl organically like smoke
      const curlX = Math.sin(p.y * 0.015 + frameTime + p.seed) * 0.18;
      const curlY = Math.cos(p.x * 0.015 + frameTime + p.seed) * 0.08 - 0.03;

      p.vx = p.vx * 0.965 + curlX;
      p.vy = p.vy * 0.965 + curlY;
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      // Smooth fade-in then long velvety fade-out
      const fadeIn = Math.min(t / 0.14, 1);
      const fadeOut = Math.pow(1 - t, 1.85);
      const currentAlpha = p.alpha * fadeIn * fadeOut;
      const currentSize = p.size + (p.maxSize - p.size) * (1 - Math.pow(1 - t, 1.6));

      ctx.save();
      ctx.globalAlpha = currentAlpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.drawImage(p.sprite, -currentSize / 2, -currentSize / 2, currentSize, currentSize);
      ctx.restore();
    }

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    // Sleep automatically once all smoke puffs fade out (zero idle CPU usage)
    if (particles.length > 0) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  }

  document.addEventListener("mousemove", (event) => {
    if (!isFinePointer) return;
    const x = event.clientX;
    const y = event.clientY;

    isHovering = Boolean(
      event.target && event.target.closest("a, button, .filter-btn, .skill-chip, .project-card")
    );

    if (lastX === null || lastY === null) {
      lastX = x;
      lastY = y;
      spawnPuff(x, y);
      startLoop();
      return;
    }

    const dx = x - lastX;
    const dy = y - lastY;
    const dist = Math.hypot(dx, dy);

    // Interpolate along fast mouse sweeps so the smoke ribbon stays continuous
    const spacing = 10;
    const steps = Math.min(Math.max(Math.floor(dist / spacing), 1), 6);
    const speedBoost = Math.min(dist / 28, 1.25);

    for (let s = 1; s <= steps; s++) {
      const ratio = s / steps;
      const px = lastX + dx * ratio;
      const py = lastY + dy * ratio;
      spawnPuff(px, py, dx * 0.14, dy * 0.14, {
        size: 20 + speedBoost * 16 + Math.random() * 14,
        alpha: (isHovering ? 0.44 : 0.34) + speedBoost * 0.08
      });
    }

    lastX = x;
    lastY = y;
    startLoop();
  });

  // Soft smoky burst ring on click (desktop)
  function spawnBurst(x, y, count, sizeBase = 24, alphaBase = 0.44) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.35;
      const speed = 1.4 + Math.random() * 2.0;
      spawnPuff(x, y, Math.cos(angle) * speed * 4, Math.sin(angle) * speed * 4, {
        size: sizeBase + Math.random() * 16,
        expand: 2.6,
        life: 32 + Math.random() * 18,
        alpha: alphaBase,
        jitter: 4,
        spread: 0.28
      });
    }
    startLoop();
  }

  document.addEventListener("mousedown", (event) => {
    if (!isFinePointer) return;
    spawnBurst(event.clientX, event.clientY, 10, 24, 0.44);
  });

  // Mobile touch responses: soft smoky tap burst + lightweight swipe wisps (passive, never blocks scroll)
  let touchLastX = null;
  let touchLastY = null;

  document.addEventListener(
    "touchstart",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      const touch = event.touches[0];
      touchLastX = touch.clientX;
      touchLastY = touch.clientY;
      isHovering = Boolean(
        event.target && event.target.closest && event.target.closest("a, button, .filter-btn, .skill-chip, .project-card")
      );
      spawnBurst(touch.clientX, touch.clientY, 7, 20, isHovering ? 0.42 : 0.34);
    },
    { passive: true }
  );

  document.addEventListener(
    "touchmove",
    (event) => {
      if (!event.touches || event.touches.length === 0) return;
      const touch = event.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;

      if (touchLastX === null || touchLastY === null) {
        touchLastX = x;
        touchLastY = y;
        return;
      }

      const dx = x - touchLastX;
      const dy = y - touchLastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 18) return;

      const steps = Math.min(Math.floor(dist / 22), 2);
      for (let s = 1; s <= steps; s++) {
        const ratio = s / steps;
        spawnPuff(touchLastX + dx * ratio, touchLastY + dy * ratio, dx * 0.08, dy * 0.08, {
          size: 20 + Math.random() * 12,
          expand: 2.1,
          life: 28 + Math.random() * 16,
          alpha: isHovering ? 0.36 : 0.28
        });
      }

      touchLastX = x;
      touchLastY = y;
      startLoop();
    },
    { passive: true }
  );

  function resetTouch() {
    touchLastX = null;
    touchLastY = null;
  }
  document.addEventListener("touchend", resetTouch, { passive: true });
  document.addEventListener("touchcancel", resetTouch, { passive: true });

  document.addEventListener("mouseleave", () => {
    lastX = null;
    lastY = null;
  });

  // Avoid clearing the smoke canvas during minor mobile browser URL-bar height shifts
  let lastResizeW = window.innerWidth;
  let lastResizeH = window.innerHeight;
  window.addEventListener("resize", () => {
    const newW = window.innerWidth;
    const newH = window.innerHeight;
    if (newW !== lastResizeW || Math.abs(newH - lastResizeH) > 120) {
      lastResizeW = newW;
      lastResizeH = newH;
      resize();
    }
  });
  resize();
}

/* 8. Lightweight Hero Particle Constellation */
function initHeroParticles() {
  const canvas = document.getElementById("heroParticles");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;

  function resize() {
    const hero = canvas.parentElement;
    if (!hero) return;
    width = canvas.width = hero.clientWidth;
    height = canvas.height = hero.clientHeight;
    const count = Math.min(Math.floor(width / 32), 38);

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.7,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      hue: Math.random() > 0.5 ? "139, 92, 246" : "56, 189, 248"
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.55)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(196, 181, 253, ${(1 - dist / 130) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  let lastParticleWidth = width;
  window.addEventListener("resize", () => {
    const hero = canvas.parentElement;
    if (!hero) return;
    // Ignore minor vertical-only resizes caused by mobile browser address bars
    if (Math.abs(hero.clientWidth - lastParticleWidth) < 24) return;
    lastParticleWidth = hero.clientWidth;
    window.cancelAnimationFrame(rafId);
    resize();
    draw();
  });
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  renderAchievements();
  renderContact();
  renderFooter();

  initTypingEffect();
  initNavigation();
  initScrollReveals();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initContactActions();
  initPointerEffects();
  initSmokeCursor();
  initHeroParticles();
});
