import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import type { ResumeData } from "./types";

export const RESUME_DATA_DE: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "Weltweit",
  locationLink: "https://www.google.com/maps/place/Earth",
  about:
    "Technischer Gründer. Ich helfe Teams, Software und KI konkret einzusetzen.",
  summary:
    "Ich baue seit 8 Jahren Software, die in Produktion läuft. Full-Stack-Web (React, Angular, Node.js), Cross-Platform-Apps mit Flutter und seit 2018 KI in Produkten. Teams von 6 bis 12 habe ich vom Kickoff bis zum Release geführt.\n\nIch übersetze, was Software und KI aktuell können, in Systeme, die im Einsatz bleiben. Eine Patienten-App, die dem behandelnden Arzt einen automatischen Bericht schickt. Ein Chatbot über eine interne Wissensbasis. Interne Werkzeuge für Unternehmen außerhalb der Softwarebranche.\n\nIch führe arlou. Ich kläre, was sich zu bauen lohnt, bringe es vom Entwurf in die Produktion und halte es am Laufen. Im Gespräch und im Code sitzt dieselbe Person. Mail an rouven@luehrs.dev oder direkt über arlou.",
  metaTitle: "Rouven Lührs | Technischer Gründer",
  metaDescription:
    "Technischer Gründer mit 8 Jahren Produktionssoftware. Ich führe arlou: klären, was sich zu bauen lohnt, bauen und am Laufen halten.",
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
      badges: ["KI-Agenten", "Studio"],
      title: "Gründer",
      start: "2025",
      end: "heute",
      description:
        "Ich führe arlou, ein Ein-Personen-Studio. Ich kläre, was sich zu bauen lohnt, bringe es vom Entwurf in die Produktion und halte es am Laufen. Individuelle KI-Agenten und die Software drumherum.",
      highlights: [
        "Onkobutler (Amgen): die Begleit-App für Krebspatienten, die ich bei bytabo geleitet habe. Therapie-Tracking, Vitalwerte-Tagebuch, automatische PDF-Berichte an behandelnde Ärzte. Ich betreue sie weiter.",
        "Mensorai: Chrome-Extension für aktives Lernen mit YouTube. Research-Agent, Chat zum Video, Suche über eine gespeicherte Library, Zusammenfassungen und Quizze.",
        "ClaryAI: App für Beziehungstipps, live im App Store.",
        "Pharma Trainer: Flutter-Lern-App für Medizinstudenten im Fach Pharmazie.",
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
        "Technische Leitung für Kundensysteme in Mobile (Flutter) und Web (React, Angular, Node.js). Als technischer Projektmanager Teams von 6 bis 12 geführt, vom Kickoff bis zum Release.",
      highlights: [
        "Onkobutler (Amgen, 2019–2025): Begleit-App für Krebspatienten. Therapie-Tracking, Vitalwerte-Tagebuch, automatische PDF-Berichte an behandelnde Ärzte. Flutter, Node.js, Firebase, MongoDB. 10er-Team. Läuft weiter. Ich betreue sie.",
        "Dabeipackzettel (Dr. Pfleger, 2019–2022): Beipackzettel, digitalisiert. 2,5 Jahre lang ein 12-köpfiges Team geführt.",
        "Conia (2022–2025): Kommunikationsplattform für Mitarbeiter in mittelständischen Unternehmen. Flutter, Django, Wagtail, Firebase. 6er-Team.",
        "LEGO Brick Flash App (2019): saisonale Kampagnen-App für LEGO-Aktionen und Coupons. Flutter, Firebase. 10er-Team.",
        "Fitness-Ernährungs-App (2020–2022): algorithmische Essensempfehlungen für den Sport. Flutter, Node.js, MongoDB. 10er-Team.",
        "Chatbot „Paul“ (2019): KI-Chatbot über eine interne Wissensbasis für einen Healthcare-Kunden. IBM Watson, Node.js, AWS. 10er-Team. Das erste KI-System, das ich in Produktion gebracht habe.",
        "Bosch (2018): Tablet-first Shortcut-Konfigurator mit Admin-Panel. Angular, Node.js, MongoDB, Electron. 8er-Team.",
        "Belsana (2019): Wissensmanagement, damit das Team Produktdaten durchsuchen kann. Angular, Node.js, MongoDB, ElasticSearch, Docker. 7er-Team.",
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
        "Studio",
        "KI-Agenten",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "Das Studio. Ich kläre, was sich zu bauen lohnt, baue es und halte es am Laufen. Inklusive individueller KI-Agenten.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Mensorai",
      techStack: ["Produkt", "Chrome Extension", "RAG", "Claude", "TypeScript"],
      description:
        "YouTube als aktives Lernen. Research-Agent, Chat zum Video, Suche über eine gespeicherte Library, Zusammenfassungen und Quizze.",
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
        "Begleit-App für Krebspatienten von Amgen. Therapie und Vitalwerte bleiben beim Patienten. Behandelnde Ärzte bekommen ein automatisches PDF. In Produktion seit 2019.",
      link: {
        label: "onkobutler",
        href: "https://onkobutler.de/",
      },
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "Beipackzettel, digitalisiert. 2,5 Jahre lang ein 12-köpfiges Team geführt.",
    },
    {
      title: "Conia",
      techStack: ["Team Lead", "App", "Flutter", "Django", "Firebase"],
      description:
        "Mitarbeiterkommunikation für mittelständische Unternehmen. Bei bytabo mit einem 6er-Team ausgeliefert.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "ClaryAI",
      techStack: ["Produkt", "App", "Flutter", "KI"],
      description: "App für Beziehungstipps, live im App Store.",
    },
  ],
};
