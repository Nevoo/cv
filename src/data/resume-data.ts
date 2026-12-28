import type { ResumeData } from "./types";

const logistics = [
  "I built the employee app in Flutter and connected it to an existing backend developed by another team.",
  "Employees can check their schedules and log time spent driving separately from time spent as a passenger. They can also correct entries later.",
  "I also added run reports, employee orders, contacts and mileage tracking.",
];

const leaflets = [
  "For 2.5 years, I managed the technical side of the project, delegated tasks and worked closely with Dr. Pfleger and our designers.",
  "The IFAP catalog contained around 700,000 product records. I parsed and cleaned up the data so people could read the leaflets offline.",
  "I designed the API for fast searches. When you tapped a result, the app expanded nested accordion sections, scrolled to the match and highlighted it.",
  "I implemented several redesigns and worked on adding support for more languages.",
];

export const RESUME_DATA: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "Fully remote worldwide",
  pdf: "/Rouven-Luehrs-CV-EN.pdf",
  about: "Senior Full-Stack & Mobile Developer",
  profile:
    "I’ve been building web and mobile apps for over eight years, mostly with React, Angular, Node.js and Flutter. I’ve led teams of up to 12 people. Back in 2019, I helped build an AI chatbot that went into production for a healthcare client.",
  summary:
    "These days I work remotely and move from place to place. When I’m away from my laptop, I’m usually out with my camera, taking photos or filming whatever catches my eye.\n\nI also run arlou, where I build and maintain custom AI agents for businesses.",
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
      degree: "State-certified technical assistant in computer science",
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
        "I work on a Flutter app for a logistics company. I still maintain Amgen’s Onkobutler app, which I started working on at bytabo in 2019. In September 2025, I founded arlou to build and maintain custom AI agents for businesses.",
      highlights: [
        logistics.join(" "),
        "I built ClaryAI, a Flutter app that offers AI-powered relationship advice. It’s available on the App Store.",
        "I worked on Pharma Trainer, a Flutter app that helps medical students study pharmaceutics.",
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
        "I led the 12-person team that built Dabeipackzettel, a medication leaflet app for Dr. Pfleger. The app reached about 250,000 downloads across Android and iOS combined. In 2019, I was part of the team of ten that built Paul, a chatbot for searching an internal knowledge base. We used IBM Watson, Node.js and AWS.",
      highlights: [
        "From 2019 to 2025, I worked on Onkobutler for Amgen as part of a team of ten at bytabo. We used Flutter, Node.js, Firebase and MongoDB. I now maintain the app as a freelancer.",
        `Dabeipackzettel (Dr. Pfleger, 2019–2022) – ${leaflets.join(" ")}`,
        "From 2022 to 2025, I led a team of six building Conia, an internal communications platform for midsize companies. We used Flutter, Django, Wagtail and Firebase.",
        "In 2019, our team of ten built the LEGO Brick Flash App for seasonal promotions and coupons using Flutter and Firebase.",
        "From 2020 to 2022, I worked on a sports nutrition app that used an algorithm to recommend meals. Our team of ten used Flutter, Node.js and MongoDB.",
        "In 2019, our team of seven built a tool for Belsana to organize and search product data. We used Angular, Node.js, MongoDB, Elasticsearch and Docker.",
        "In 2019, I worked on a dashboard for Brose that visualized location data. Our team of six used Angular, Node.js and MongoDB.",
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
        "I worked on web and mobile apps as a trainee. For Bosch, our team of eight built an admin panel and a tablet app for configuring shortcuts. We used Angular, Node.js, MongoDB and Electron.",
    },
    {
      company: "fewclicks",
      badges: ["Intern"],
      title: "Development Intern",
      start: "2017",
      end: "2017",
      description:
        "During my vocational training, I built a Laravel backend for an online store and coded HTML email templates by hand.",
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
        "I run arlou on my own. I design, build, deploy and maintain custom AI agents for businesses.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Logistics employee app",
      techStack: ["Flutter", "Dart"],
      description:
        "Employees can check their shifts, log time and mileage, fill out run reports, place orders and look up contacts.",
      kind: "client",
      details: logistics,
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "You could search medication leaflets and read them offline. The app was later discontinued.",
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
        "Our team of ten built Onkobutler so people with cancer can track their treatment and vital signs. The app automatically sends PDF reports to their doctors.",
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
        "I led a team of six that built an internal communications platform for midsize companies.",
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
        "I built MensorAI as an AI research workspace in Chrome. The extension lets me ask questions about saved YouTube videos, get summaries and generate quizzes.",
    },
    {
      title: "Lumacite",
      kind: "personal",
      techStack: ["Side Project", "AI Search"],
      description:
        "I use Lumacite to track which websites AI search engines mention and cite.",
    },
    {
      title: "ClaryAI",
      kind: "personal",
      techStack: ["Side Project", "App", "Flutter", "AI"],
      description:
        "I built this Flutter app for AI-powered relationship advice. It’s available on the App Store.",
    },
  ],
};
