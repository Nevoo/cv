import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import type { ResumeData } from "./types";

export const RESUME_DATA_DE: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "Weltweit",
  locationLink: "https://www.google.com/maps/place/Earth",
  about:
    "Full-Stack-Entwickler. Ich baue KI-Agenten und Cross-Platform-Apps für Unternehmen.",
  summary:
    "Ich baue seit über 8 Jahren Software, die in Produktion läuft. Full-Stack-Web (React, Angular, Node.js), Cross-Platform-Apps mit Flutter und seit 2018 KI in Produkten. Unterwegs habe ich Teams vom Kickoff bis zum Launch geführt.\n\nWenn ich nicht code, steh ich hinter der Kamera. Foto und Video sind die andere Hälfte davon, wie ich die Welt sehe, und das meiste davon passiert unterwegs. Digital-Nomad-Leben, also prägt der Ort, an dem ich gerade lande, was ich mache.\n\nHeute führe ich arlou. Dort baue ich individuelle KI-Agenten für Unternehmen, die die Technologie wirklich nutzen wollen.",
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
      school: "Staatliches Berufliches Schulzentrum Bamberg",
      degree: "Staatlich geprüfter technischer Assistent für Informatik",
      start: "2016",
      end: "2018",
    },
  ],
  work: [
    {
      company: "arlou",
      link: "https://arlou.dev",
      badges: ["Freelance", "KI-Agenten", "Gründer"],
      title: "Freelance-Entwickler & KI-Berater",
      start: "2025",
      end: "heute",
      description:
        "Ein-Personen-Studio für KI-Agenten. Ich konzipiere, baue, shippe und betreue individuelle KI-Agenten für Unternehmen.",
      highlights: [
        "Arbeite weiter mit Amgen am Onkobutler, einer Begleit-App für Krebspatienten. Ursprünglich in meiner Zeit bei bytabo gebaut, heute freiberuflich betreut.",
        "Mensorai: Chrome-Extension für aktives Lernen mit YouTube. Research-Agent, Video-Chat, RAG über eine gespeicherte Library, Zusammenfassungen und Quizze.",
        "ClaryAI: KI-App für Beziehungstipps, live im App Store.",
        "Pharma Trainer: Flutter-Lern-App für Medizinstudenten im Fach Pharmazie.",
        "Stack: TypeScript, Node.js, React, Flutter, Python.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Team Lead", "Full Stack", "Enterprise"],
      title: "Full-Stack-Entwickler & Technischer Projektmanager",
      start: "2019",
      end: "2025",
      description:
        "Technische Verantwortung für Kundenprojekte in Mobile (Flutter) und Web (React, Angular, Node.js). Als technischer Projektmanager Teams von 6 bis 12 Leuten geführt.",
      highlights: [
        "Onkobutler (Amgen, 2019–2025): Begleit-App für Krebspatienten. Therapie-Tracking, Vitalwerte-Tagebuch, automatische PDF-Berichte an behandelnde Ärzte. Flutter, Node.js, Firebase, MongoDB. 10er-Team. Läuft weiter, inzwischen freiberuflich.",
        "Dabeipackzettel (Dr. Pfleger, 2019–2022): Digitalisierung von Beipackzetteln. 2,5 Jahre lang ein 12-köpfiges Team geführt.",
        "Conia (2022–2025): Kommunikationsplattform für Mitarbeiter in mittelständischen Unternehmen. Flutter, Django, Wagtail, Firebase. 6er-Team.",
        "LEGO Brick Flash App (2019): saisonale Kampagnen-App für LEGO-Aktionen und Coupons. Flutter, Firebase. 10er-Team.",
        "Fitness-Ernährungs-App (2020–2022): algorithmische Essensempfehlungen für den Sport. Flutter, Node.js, MongoDB. 10er-Team.",
        "Chatbot „Paul“ (2019): KI-Chatbot mit Suche über eine interne Wissensdatenbank für einen Healthcare-Kunden. IBM Watson, Node.js, AWS. 10er-Team. Meine erste KI-Arbeit in Produktion.",
        "Bosch (2018): Tablet-first Shortcut-Konfigurator mit Admin-Panel. Angular, Node.js, MongoDB, Electron. 8er-Team.",
        "Belsana (2019): Wissensmanagement-Tool für die Produktdatensuche. Angular, Node.js, MongoDB, ElasticSearch, Docker. 7er-Team.",
        "Brose (2019): Dashboard zur Visualisierung von Standortdaten. Angular, Node.js, MongoDB. 6er-Team.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Trainee"],
      title: "Trainee-Entwickler",
      start: "2018",
      end: "2019",
      description:
        "Nach der Ausbildung als Trainee bei bytabo eingestiegen. Von Anfang an in frühen Kundenprojekten in Web und Mobile mitgearbeitet, danach in die Vollzeit-Entwicklerrolle gewechselt.",
    },
    {
      company: "fewclicks",
      badges: ["Praktikum"],
      title: "Entwicklungspraktikant",
      start: "2017",
      end: "2017",
      description:
        "Praktikum während der Ausbildung. Laravel-Backend für einen Onlineshop gebaut und HTML-E-Mail-Templates von Hand gecodet.",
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
        "Firma",
        "KI-Agenten",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "Ein-Personen-Studio, das individuelle KI-Agenten für Unternehmen baut und betreut.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Mensorai",
      techStack: ["Produkt", "Chrome Extension", "RAG", "Claude", "TypeScript"],
      description:
        "Chrome-Extension für aktives Lernen mit YouTube. Research-Agent, Video-Chat, RAG über eine gespeicherte Library, Zusammenfassungen und Quizze.",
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
        "Begleit-App für Krebspatienten von Amgen. Therapie-Tracking, Vitalwerte-Tagebuch, automatische PDF-Berichte an behandelnde Ärzte. Läuft seit 2019.",
      link: {
        label: "onkobutler",
        href: "https://onkobutler.de/",
      },
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "Digitalisierung von Beipackzetteln. 2,5 Jahre lang ein 12-köpfiges Team geführt.",
    },
    {
      title: "Conia",
      techStack: ["Team Lead", "App", "Flutter", "Django", "Firebase"],
      description:
        "Kommunikationsplattform für Mitarbeiter in mittelständischen Unternehmen. Bei bytabo mit einem 6er-Team gebaut.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "ClaryAI",
      techStack: ["Side Project", "App", "Flutter", "KI"],
      description: "KI-App für Beziehungstipps, live im App Store.",
    },
  ],
};
