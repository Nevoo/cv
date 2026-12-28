import type { ResumeData } from "./types";

const logistics = [
  "I walked the client through my UI designs and built a prototype. I then implemented the screens in Flutter and connected the app to another team’s existing backend.",
  "Employees can check their schedules, record driving time separately from time spent as a passenger and correct entries later.",
  "I added run reports, mileage tracking and contacts. Employees can send order requests directly to the office.",
];

const leaflets = [
  "For 2.5 years, I managed the technical side of the project, delegated tasks and worked closely with Dr. Pfleger and our designers.",
  "The IFAP catalog contained around 700,000 product records. I parsed and cleaned up the data so people could read the leaflets offline.",
  "I designed the API for fast searches. When you tapped a result, the app expanded nested accordion sections, scrolled to the match and highlighted it.",
  "We used an Azure CI/CD pipeline to run tests and automate release builds.",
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
    "These days I work remotely and move from place to place. When I’m away from my laptop, I’m usually out with my camera, taking photos or filming whatever catches my eye.",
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
      badges: ["Flutter", "Full Stack", "Workflow Automation"],
      title: "Software Developer & AI Consultant",
      start: "Mar 2025",
      end: "present",
      description:
        "My first freelance project was with ONESTOPTRANSFORMATION. From March to around August 2025, I helped build the mobile and web apps for KI Navigator, a platform that helps employees develop their AI skills.\nI founded arlou in September 2025. As a Forward Deployed Engineer, I help companies use AI to automate routine tasks in the software their teams already work with.\nI was the sole designer and developer of a logistics company’s employee app. I guided the client from the first UI designs through a prototype to a working Flutter app.\nI still maintain Amgen’s Onkobutler app, which I helped build at bytabo.\nI built MensorAI to search my saved articles and videos, and I’m building Lumacite to track which brands AI recommends to buyers.",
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
        "From 2022 to 2025, I led the six-person team behind Conia. We built a multi-tenant platform for internal communications with Flutter, Django, Wagtail and Firebase and deployed the backend on Azure.",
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
        "I worked on web and mobile apps. Our team of eight built a tablet shortcut editor and admin panel for Bosch using Angular, Node.js, MongoDB and Electron.",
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
        "Workflow Automation",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "I ask teams to walk me through a task they keep repeating, like copying details from emails into a report. Together we work out which steps AI can take over and where someone needs to check the result.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Logistics employee app",
      techStack: ["Flutter", "Dart"],
      description:
        "I designed and built the Flutter app myself. One detail that mattered for time tracking was whether an employee was driving or riding along as a passenger.",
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
        "Azure",
        "Firebase",
      ],
      description:
        "I led the team of six that built Conia, an internal communications platform for midsize companies. We deployed our multi-tenant Django backend on Azure. It controlled which features each company saw in the app, including surveys, orders and HR documents.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "MensorAI",
      link: { label: "mensorai.com", href: "https://mensorai.com" },
      kind: "personal",
      techStack: ["Side Project", "AI Research", "RAG", "Claude", "TypeScript"],
      description:
        "MensorAI answers questions about saved articles, videos and notes. Each answer links to the exact passage or timestamp so I can check it for myself.",
    },
    {
      title: "Lumacite",
      link: { label: "lumacite.com", href: "https://lumacite.com" },
      kind: "personal",
      techStack: ["Side Project", "AI Search"],
      description:
        "Lumacite shows which brands AI recommends in response to buyers’ questions, when it suggests a competitor instead and which sources it cites.",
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
