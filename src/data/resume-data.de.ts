import type { ResumeData } from "./types";

const logistics = [
  "Flutter-App für die Beschäftigten eines Logistikunternehmens entwickelt und an das bestehende Backend eines anderen Teams angebunden.",
  "Dienstplan und Zeiterfassung umgesetzt. Beschäftigte können Zeiten am Steuer und als Beifahrer getrennt erfassen und nachträglich korrigieren.",
  "Fahrtberichte, Mitarbeiterbestellungen, Kontakte und Kilometererfassung ergänzt.",
];

const leaflets = [
  "2,5 Jahre lang die technische Umsetzung geleitet, Aufgaben verteilt und die Arbeit mit dem Kunden und dem Designteam abgestimmt.",
  "IFAP-Daten eingelesen, aufbereitet und Beipackzettel offline verfügbar gemacht. Der Quellkatalog umfasste rund 700.000 Produktdatensätze.",
  "Eine API für die schnelle Suche entworfen. Die App klappte verschachtelte Abschnitte auf, scrollte zum Treffer und hob ihn im Text hervor.",
  "Mehrere Redesigns umgesetzt und die Unterstützung weiterer Sprachen vorbereitet.",
];

export const RESUME_DATA_DE: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "100 % remote weltweit",
  pdf: "/Rouven-Luehrs-Lebenslauf-DE.pdf",
  about: "Senior Full-Stack- und Mobile-Entwickler",
  profile:
    "Seit über 8 Jahren entwickle ich Webanwendungen mit React, Angular und Node.js sowie mobile Apps mit Flutter. Als technischer Projektleiter habe ich Teams mit 6 bis 12 Personen geführt. Seit 2019 setze ich KI in produktiven Anwendungen ein.",
  summary:
    "Wenn ich nicht code, steh ich hinter der Kamera. Foto und Video sind die andere Hälfte davon, wie ich die Welt sehe, und das meiste davon passiert unterwegs. Digital-Nomad-Leben, also prägt der Ort, an dem ich gerade lande, was ich mache.\n\nHeute führe ich arlou. Dort baue ich individuelle KI-Agenten für Unternehmen, die die Technologie wirklich nutzen wollen.",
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
      school: "Staatliches Berufliches Schulzentrum Bamberg",
      degree: "Staatlich geprüfter technischer Assistent für Informatik",
      start: "2016",
      end: "2018",
    },
  ],
  work: [
    {
      company: "Selbstständig",
      badges: ["Flutter", "Full Stack", "KI-Agenten"],
      title: "Softwareentwickler und KI-Berater",
      start: "März 2025",
      end: "heute",
      description:
        "Ich entwickle Apps für die Logistik und das Gesundheitswesen. Für Amgen betreue ich Onkobutler auch nach meiner Zeit bei bytabo. Im September 2025 habe ich arlou gegründet. Dort entwickle und betreue ich individuelle KI-Agenten für Unternehmen.",
      highlights: [
        logistics.join(" "),
        "ClaryAI: Flutter-App für KI-gestützte Beziehungstipps, erhältlich im App Store.",
        "Pharma Trainer: Flutter-Lern-App für Medizinstudenten im Fach Pharmazie.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Team Lead", "Full Stack", "Enterprise"],
      title: "Full-Stack-Entwickler und technischer Projektleiter",
      start: "Sept. 2019",
      end: "Feb. 2025",
      description:
        "Ich leitete das 12-köpfige Team, das für Dr. Pfleger die App Dabeipackzettel entwickelte. Die App erreichte insgesamt rund 250.000 Downloads auf Android und iOS. 2019 entwickelte ich im zehnköpfigen Team den Chatbot „Paul“ mit IBM Watson, Node.js und AWS. Er durchsuchte die interne Wissensdatenbank eines Kunden im Gesundheitswesen.",
      highlights: [
        "Onkobutler (Amgen, 2019–2025): Begleit-App für Krebspatienten. Therapie-Tracking, Vitalwerte-Tagebuch, automatische PDF-Berichte an behandelnde Ärzte. Flutter, Node.js, Firebase, MongoDB. 10er-Team. Läuft weiter, inzwischen freiberuflich.",
        `Dabeipackzettel (Dr. Pfleger, 2019–2022) – ${leaflets.join(" ")}`,
        "Conia (2022–2025): Kommunikationsplattform für Mitarbeiter in mittelständischen Unternehmen. Flutter, Django, Wagtail, Firebase. 6er-Team.",
        "LEGO Brick Flash App (2019): saisonale Kampagnen-App für LEGO-Aktionen und Coupons. Flutter, Firebase. 10er-Team.",
        "Fitness-Ernährungs-App (2020–2022): algorithmische Essensempfehlungen für den Sport. Flutter, Node.js, MongoDB. 10er-Team.",
        "Belsana (2019): Wissensmanagement-Tool für die Produktdatensuche. Angular, Node.js, MongoDB, ElasticSearch, Docker. 7er-Team.",
        "Brose (2019): Dashboard zur Visualisierung von Standortdaten. Angular, Node.js, MongoDB. 6er-Team.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Trainee"],
      title: "Trainee-Entwickler",
      start: "Sept. 2018",
      end: "Sept. 2019",
      description:
        "Während des Traineeprogramms arbeitete ich an Web- und Mobile-Projekten. Für Bosch entwickelte ich im achtköpfigen Team einen Tablet-Konfigurator für Kurzbefehle mit Administrationsoberfläche in Angular, Node.js, MongoDB und Electron.",
    },
    {
      company: "fewclicks",
      badges: ["Praktikum"],
      title: "Entwicklungspraktikant",
      start: "2017",
      end: "2017",
      description:
        "Während meiner Ausbildung entwickelte ich ein Laravel-Backend für einen Onlineshop und erstellte HTML-Vorlagen für E-Mails.",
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
      title: "Logistik-App für Beschäftigte",
      techStack: ["Flutter", "Dart"],
      description:
        "Dienstplan, Zeiterfassung, Fahrtberichte, Mitarbeiterbestellungen, Kontakte und Kilometererfassung in einer App.",
      kind: "client",
      details: logistics,
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "App für digitale Beipackzettel mit Offline-Zugriff. Die App wurde später eingestellt.",
      kind: "client",
      period: "2019 - 2022",
      details: leaflets,
    },
    {
      title: "Onkobutler (Amgen)",
      kind: "client",
      period: "seit 2019",
      techStack: [
        "Team Lead",
        "App",
        "Flutter",
        "Node.js",
        "Firebase",
        "MongoDB",
      ],
      description:
        "Unser zehnköpfiges Team entwickelte eine App, in der Krebspatienten Therapie und Vitalwerte erfassen. Die App sendet automatisch PDF-Berichte an ihre Ärzte.",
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
        "Bei bytabo ein sechsköpfiges Team geleitet, das eine Plattform für die interne Kommunikation mittelständischer Unternehmen entwickelte.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "MensorAI",
      kind: "personal",
      techStack: [
        "Privatprojekt",
        "Chrome Extension",
        "RAG",
        "Claude",
        "TypeScript",
      ],
      description:
        "Chrome-Erweiterung für KI-gestützte Recherche. Nutzer können Fragen zu YouTube-Videos und ihrer gespeicherten Bibliothek stellen, Inhalte zusammenfassen und Quizze erstellen.",
    },
    {
      title: "Lumacite",
      kind: "personal",
      techStack: ["Privatprojekt", "KI-Suche"],
      description:
        "Analysiert die Sichtbarkeit von Websites und Quellenangaben in KI-Suchergebnissen.",
    },
    {
      title: "ClaryAI",
      kind: "personal",
      techStack: ["Side Project", "App", "Flutter", "KI"],
      description:
        "Flutter-App für KI-gestützte Beziehungstipps, erhältlich im App Store.",
    },
  ],
};
