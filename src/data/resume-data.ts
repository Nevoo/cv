import type { ResumeData } from "./types";

const logistics = [
  "Built a Flutter app for employees of a logistics company and integrated it with an existing backend developed by another team.",
  "Implemented shift schedules and time tracking so employees can log driver and passenger time separately and correct entries.",
  "Added run reports, employee orders, contacts and mileage tracking.",
];

const leaflets = [
  "Led technical delivery for 2.5 years, delegated tasks and coordinated work with the client and design team.",
  "Parsed and refined complex data from the IFAP database and made leaflets available offline. The source catalog contained approximately 700,000 product records.",
  "Designed an API for fast search. Selecting a result opened nested accordion sections, scrolled to the match and highlighted it in context.",
  "Implemented several redesigns and worked on multilingual support.",
];

export const RESUME_DATA: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "Fully remote worldwide",
  pdf: "/Rouven-Luehrs-CV-EN.pdf",
  about: "Senior Full-Stack & Mobile Developer",
  profile:
    "I have 8+ years of experience building web applications with React, Angular and Node.js and mobile apps with Flutter. I've led teams of 6 to 12 as a technical project manager and worked with AI in production since 2019.",
  summary:
    "When I'm not coding, I'm behind a camera. Photo and video are the other half of how I see the world, and most of it happens on the move. Digital nomad life, so wherever I land tends to shape what I make.\n\nThese days I run arlou, where I build custom AI agents for businesses that want to put the tech to real work.",
  avatarUrl: "profilepic.png",
  personalWebsiteUrl: "https://luehrs.dev",
  contact: {
    email: "rouven@luehrs.dev",
    tel: null,
    social: [
      {
        name: "GitHub",
        url: "https://github.com/Nevoo",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rouvenluehrs/",
      },
      {
        name: "YouTube",
        url: "https://www.youtube.com/channel/UCF5p-sUVFges9QqO_48eYBQ",
      },
    ],
  },
  education: [
    {
      school: "State Vocational School Center Bamberg",
      degree: "State-certified technical assistant for computer science",
      start: "2016",
      end: "2018",
    },
  ],
  work: [
    {
      company: "Independent",
      badges: ["Flutter", "Full Stack", "AI Agents"],
      title: "Software Developer & AI Consultant",
      start: "Mar 2025",
      end: "present",
      description:
        "I build mobile apps for logistics and healthcare clients. I continue to maintain Onkobutler for Amgen, an app I helped build at bytabo. In September 2025 I founded arlou, where I design, deploy and maintain custom AI agents for businesses.",
      highlights: [
        logistics.join(" "),
        "ClaryAI: Flutter app for AI-assisted relationship advice, available on the App Store.",
        "Pharma Trainer: Flutter learning app for medical students studying pharmaceutics.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Team Lead", "Full Stack", "Enterprise"],
      title: "Full-Stack Developer & Technical Project Manager",
      start: "Sep 2019",
      end: "Feb 2025",
      description:
        "I led a 12-person team building Dabeipackzettel, a medication leaflet app for Dr. Pfleger. It reached approximately 250,000 downloads across Android and iOS combined. In 2019 our team of ten built Paul, a chatbot that searched a healthcare client’s internal knowledge base using IBM Watson, Node.js and AWS.",
      highlights: [
        "Onkobutler (Amgen, 2019–2025): cancer patient companion app. Therapy tracking, vitals journal, automated PDF reports sent to doctors. Flutter, Node.js, Firebase, MongoDB. Team of 10. Still ongoing, now freelance.",
        `Dabeipackzettel (Dr. Pfleger, 2019–2022) – ${leaflets.join(" ")}`,
        "Conia (2022–2025): employee communication platform for mid-sized companies. Flutter, Django, Wagtail, Firebase. Team of 6.",
        "LEGO Brick Flash App (2019): seasonal campaign app for LEGO promotions and coupons. Flutter, Firebase. Team of 10.",
        "Fitness nutrition app (2020–2022): algorithmic meal recommendations for sport. Flutter, Node.js, MongoDB. Team of 10.",
        "Belsana (2019): knowledge management tool for product data search. Angular, Node.js, MongoDB, ElasticSearch, Docker. Team of 7.",
        "Brose (2019): location data visualization dashboard. Angular, Node.js, MongoDB. Team of 6.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Trainee"],
      title: "Trainee Developer",
      start: "Sep 2018",
      end: "Sep 2019",
      description:
        "I worked on web and mobile projects. In a team of eight, I built a tablet shortcut configurator and admin panel for Bosch using Angular, Node.js, MongoDB and Electron.",
    },
    {
      company: "fewclicks",
      badges: ["Intern"],
      title: "Development Intern",
      start: "2017",
      end: "2017",
      description:
        "During vocational training, I built a Laravel backend for an online shop and hand-coded HTML email templates.",
    },
  ],
  skills: [
    "Flutter",
    "Dart",
    "TypeScript",
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "Python",
    "Django",
    "Claude",
    "OpenAI",
    "MongoDB",
    "PostgreSQL",
    "Firebase",
    "Docker",
    "AWS",
    "Azure DevOps",
    "Three.js",
    "Figma",
  ],
  projects: [
    {
      title: "arlou",
      techStack: [
        "Company",
        "AI Agents",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "One-person studio building and maintaining custom AI agents for businesses.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Logistics employee app",
      techStack: ["Flutter", "Dart"],
      description:
        "Shift schedules, time tracking, run reports, employee orders, contacts and mileage tracking in one app.",
      kind: "client",
      details: logistics,
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "Digital medication leaflets with offline access. The app was later discontinued.",
      kind: "client",
      period: "2019 - 2022",
      details: leaflets,
    },
    {
      title: "Onkobutler (Amgen)",
      kind: "client",
      period: "since 2019",
      techStack: [
        "Team Lead",
        "App",
        "Flutter",
        "Node.js",
        "Firebase",
        "MongoDB",
      ],
      description:
        "Our team of ten built a companion app for cancer patients. Patients track therapy and vital signs, and the app automatically sends PDF reports to their doctors.",
      link: {
        label: "onkobutler",
        href: "https://onkobutler.de/",
      },
    },
    {
      title: "Conia",
      kind: "client",
      period: "2022 - 2025",
      techStack: [
        "Team Lead",
        "App",
        "Flutter",
        "Django",
        "Wagtail",
        "Firebase",
      ],
      description:
        "Led a team of six building an internal communications app for mid-sized companies.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "MensorAI",
      kind: "personal",
      techStack: [
        "Side Project",
        "Chrome Extension",
        "RAG",
        "Claude",
        "TypeScript",
      ],
      description:
        "Chrome extension that turns a saved video library into an AI research workspace. It answers questions about YouTube videos and generates summaries and quizzes.",
    },
    {
      title: "Lumacite",
      kind: "personal",
      techStack: ["Side Project", "AI Search"],
      description:
        "Tracks website visibility and source citations in AI search results.",
    },
    {
      title: "ClaryAI",
      kind: "personal",
      techStack: ["Side Project", "App", "Flutter", "AI"],
      description:
        "Flutter app for AI-assisted relationship advice, available on the App Store.",
    },
  ],
};
