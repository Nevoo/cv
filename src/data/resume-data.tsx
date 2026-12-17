import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import type { ResumeData } from "./types";

export const RESUME_DATA: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "World",
  locationLink: "https://www.google.com/maps/place/Earth",
  about:
    "Technical founder. I help teams put software and AI to work.",
  summary:
    "I have shipped production software for 8 years. Full-stack web (React, Angular, Node.js), cross-platform apps with Flutter, and AI in products since 2018. I have led teams of 6 to 12 from kickoff to the release that went live.\n\nI translate what software and AI can do now into systems a team runs. A patient app that sends the treating doctor an automated report. A chatbot over an internal knowledge base. Internal tools for companies outside the software industry.\n\nI run arlou. I map what is worth building, take it from design to production, and keep it running. You talk to the person who builds it. Write to rouven@luehrs.dev, or start at arlou.",
  metaTitle: "Rouven Lührs | Technical founder",
  metaDescription:
    "Technical founder with 8 years of production software. I run arlou: map what is worth building, ship it, and keep it running.",
  avatarUrl: "profilepic.png",
  personalWebsiteUrl: "https://luehrs.dev",
  contact: {
    email: "rouven@luehrs.dev",
    tel: null,
    social: [
      {
        name: "GitHub",
        url: "https://github.com/Nevoo",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rouvenluehrs/",
        icon: LinkedInIcon,
      },
      {
        name: "YouTube",
        url: "https://www.youtube.com/channel/UCF5p-sUVFges9QqO_48eYBQ",
        icon: YouTubeIcon,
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
      company: "arlou",
      link: "https://arlou.dev",
      badges: ["AI Agents", "Studio"],
      title: "Founder",
      start: "2025",
      end: "present",
      description:
        "I run arlou, a one-person studio. I map what is worth building, take it from design to production, and keep it running. Custom AI agents, and the software around them.",
      highlights: [
        "Onkobutler (Amgen): the cancer patient companion I led at bytabo. Therapy tracking, a vitals journal, and automated PDF reports to treating doctors. I still maintain it.",
        "Mensorai: Chrome extension for active learning from YouTube. Research agent, chat over the video, retrieval across a saved library, summaries and quizzes.",
        "ClaryAI: relationship advice app, live on the App Store.",
        "Pharma Trainer: Flutter learning app for medical students studying pharmaceutics.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Team Lead", "Full Stack", "Enterprise"],
      title: "Full Stack Developer & Technical Project Manager",
      start: "2019",
      end: "2025",
      description:
        "Led technical delivery on client systems across mobile (Flutter) and web (React, Angular, Node.js). Ran teams of 6 to 12 as technical project manager, from kickoff to the release that went live.",
      highlights: [
        "Onkobutler (Amgen, 2019–2025): companion app for cancer patients. Therapy tracking, a vitals journal, and automated PDF reports to treating doctors. Flutter, Node.js, Firebase, MongoDB. Team of 10. Still running. I maintain it.",
        "Dabeipackzettel (Dr. Pfleger, 2019–2022): pharmaceutical package inserts, digitized. Led a 12-person team over 2.5 years.",
        "Conia (2022–2025): employee communication platform for mid-sized companies. Flutter, Django, Wagtail, Firebase. Team of 6.",
        "LEGO Brick Flash App (2019): seasonal campaign app for LEGO promotions and coupons. Flutter, Firebase. Team of 10.",
        "Fitness nutrition app (2020–2022): algorithmic meal recommendations for sport. Flutter, Node.js, MongoDB. Team of 10.",
        "\"Paul\" chatbot (2019): AI chatbot over an internal knowledge base for a healthcare client. IBM Watson, Node.js, AWS. Team of 10. The first AI system I shipped to production.",
        "Bosch (2018): tablet-first shortcut configurator with admin panel. Angular, Node.js, MongoDB, Electron. Team of 8.",
        "Belsana (2019): knowledge management so the team could search product data. Angular, Node.js, MongoDB, ElasticSearch, Docker. Team of 7.",
        "Brose (2019): location data visualization dashboard. Angular, Node.js, MongoDB. Team of 6.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Trainee"],
      title: "Trainee Developer",
      start: "2018",
      end: "2019",
      description:
        "Joined bytabo as a trainee after vocational IT training. Worked hands-on on early client projects in web and mobile before moving into a full-time developer role.",
    },
    {
      company: "fewclicks",
      badges: ["Intern"],
      title: "Development Intern",
      start: "2017",
      end: "2017",
      description:
        "Internship during vocational IT training. Built a Laravel backend for an online shop and hand-coded HTML email templates.",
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
        "Studio",
        "AI Agents",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "The studio. I map what is worth building, ship it, and keep it running. Custom AI agents included.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Mensorai",
      techStack: [
        "Product",
        "Chrome Extension",
        "RAG",
        "Claude",
        "TypeScript",
      ],
      description:
        "YouTube as active study. Research agent, chat over the video, retrieval across a saved library, summaries and quizzes.",
      link: {
        label: "mensorai.com",
        href: "https://mensorai.com",
      },
    },
    {
      title: "Onkobutler (Amgen)",
      techStack: [
        "Team Lead",
        "App",
        "Flutter",
        "Node.js",
        "Firebase",
        "MongoDB",
      ],
      description:
        "Companion for cancer patients at Amgen. Therapy and vitals stay with the patient. Treating doctors get an automated PDF. In production since 2019.",
      link: {
        label: "onkobutler",
        href: "https://onkobutler.de/",
      },
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "Pharmaceutical package inserts, digitized. Led a 12-person team for 2.5 years.",
    },
    {
      title: "Conia",
      techStack: ["Team Lead", "App", "Flutter", "Django", "Firebase"],
      description:
        "Employee communication for mid-sized companies. Shipped at bytabo with a team of 6.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "ClaryAI",
      techStack: ["Product", "App", "Flutter", "AI"],
      description: "Relationship advice app, live on the App Store.",
    },
  ],
};
