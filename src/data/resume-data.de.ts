import type { ResumeData } from "./types";

const logistics = [
  "Ich habe die Mitarbeiter-App mit Flutter entwickelt und an das bestehende Backend eines anderen Teams angebunden.",
  "Die Mitarbeitenden können ihren Dienstplan einsehen, Zeiten am Steuer und als Beifahrer getrennt erfassen und Einträge später korrigieren.",
  "Dazu kamen Fahrtberichte, Mitarbeiterbestellungen, Kontakte und Kilometererfassung.",
];

const leaflets = [
  "Ich habe das Projekt 2,5 Jahre lang technisch geleitet, Aufgaben im Team verteilt und mich eng mit Dr. Pfleger und dem Designteam abgestimmt.",
  "Der IFAP-Katalog umfasste rund 700.000 Produktdatensätze. Ich habe die Daten eingelesen und so aufbereitet, dass die Beipackzettel auch offline verfügbar waren.",
  "Für die schnelle Suche habe ich eine API entworfen. Die App klappte verschachtelte Abschnitte auf, scrollte zum Treffer und markierte ihn.",
  "Ich habe mehrere Redesigns umgesetzt und die Mehrsprachigkeit vorbereitet.",
];

export const RESUME_DATA_DE: ResumeData = {
  name: "Rouven Lührs",
  initials: "RL",
  location: "Weltweit, 100 % remote",
  pdf: "/Rouven-Luehrs-Lebenslauf-DE.pdf",
  about: "Senior Full-Stack- und Mobile-Entwickler",
  profile:
    "Ich entwickle seit über acht Jahren Webanwendungen und mobile Apps, vor allem mit React, Angular, Node.js und Flutter. Ich habe Teams mit bis zu 12 Personen geleitet. 2019 haben wir für einen Kunden im Gesundheitswesen einen KI-Chatbot in Betrieb genommen.",
  summary:
    "Ich bin viel unterwegs und arbeite von dort aus, wo ich gerade bin. Wenn ich nicht am Rechner sitze, ziehe ich meistens mit der Kamera los und fotografiere oder filme, was mir auffällt.\n\nAußerdem betreibe ich arlou. Dort entwickle und betreue ich KI-Agenten für Unternehmen.",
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
        "Ich entwickle eine Flutter-App für ein Logistikunternehmen. An Onkobutler für Amgen arbeite ich seit 2019. Angefangen habe ich bei bytabo, heute betreue ich die App freiberuflich. Im September 2025 habe ich arlou gegründet. Dort entwickle und betreue ich KI-Agenten für Unternehmen.",
      highlights: [
        logistics.join(" "),
        "Ich habe ClaryAI entwickelt, eine Flutter-App für KI-gestützte Beziehungstipps. Sie ist im App Store erhältlich.",
        "Ich habe an Pharma Trainer mitgearbeitet, einer Flutter-App, mit der Medizinstudierende Pharmazie lernen können.",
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
        "Ich habe das 12-köpfige Team geleitet, das Dabeipackzettel für Dr. Pfleger entwickelt hat. Die App erreichte insgesamt rund 250.000 Downloads auf Android und iOS. 2019 habe ich in einem zehnköpfigen Team am Chatbot „Paul“ mitgearbeitet. Er durchsuchte mit IBM Watson, Node.js und AWS eine interne Wissensdatenbank.",
      highlights: [
        "Von 2019 bis 2025 habe ich bei bytabo in einem zehnköpfigen Team an Onkobutler für Amgen gearbeitet. Wir haben Flutter, Node.js, Firebase und MongoDB eingesetzt. Seitdem betreue ich die App freiberuflich weiter.",
        `Dabeipackzettel (Dr. Pfleger, 2019–2022) – ${leaflets.join(" ")}`,
        "Von 2022 bis 2025 habe ich das sechsköpfige Team hinter Conia geleitet. Für die interne Kommunikationsplattform haben wir Flutter, Django, Wagtail und Firebase eingesetzt.",
        "2019 habe ich in einem zehnköpfigen Team an der LEGO Brick Flash App mitgearbeitet. Für die saisonalen Aktionen und Gutscheine haben wir Flutter und Firebase genutzt.",
        "Von 2020 bis 2022 habe ich in einem zehnköpfigen Team an einer App für Sporternährung mitgearbeitet. Ein Algorithmus hat passende Mahlzeiten vorgeschlagen. Wir haben Flutter, Node.js und MongoDB genutzt.",
        "Für Belsana haben wir 2019 zu siebt ein Tool zur Verwaltung und Suche von Produktdaten entwickelt. Dafür haben wir Angular, Node.js, MongoDB, Elasticsearch und Docker eingesetzt.",
        "Für Brose haben wir 2019 zu sechst ein Dashboard zur Visualisierung von Standortdaten entwickelt. Dafür haben wir Angular, Node.js und MongoDB genutzt.",
      ],
    },
    {
      company: "bytabo",
      link: "https://bytabo.de",
      badges: ["Trainee"],
      title: "Trainee in der Softwareentwicklung",
      start: "Sept. 2018",
      end: "Sept. 2019",
      description:
        "Als Trainee habe ich an Webanwendungen und mobilen Apps gearbeitet. Für Bosch hat unser achtköpfiges Team eine Tablet-App zum Einrichten von Kurzbefehlen und eine Verwaltungsoberfläche entwickelt. Wir haben Angular, Node.js, MongoDB und Electron genutzt.",
    },
    {
      company: "fewclicks",
      badges: ["Praktikum"],
      title: "Praktikant in der Softwareentwicklung",
      start: "2017",
      end: "2017",
      description:
        "Während meiner Ausbildung habe ich das Backend für einen Onlineshop mit Laravel entwickelt und E-Mail-Vorlagen von Hand in HTML geschrieben.",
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
        "Ich betreibe arlou allein. Für Unternehmen entwickle ich individuelle KI-Agenten, nehme sie in Betrieb und betreue sie anschließend.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Mitarbeiter-App für die Logistik",
      techStack: ["Flutter", "Dart"],
      description:
        "Die Mitarbeitenden können Schichten einsehen, Zeiten und Kilometer erfassen, Fahrtberichte schreiben, Bestellungen aufgeben und Kontakte nachschlagen.",
      kind: "client",
      details: logistics,
    },
    {
      title: "Dabeipackzettel (Dr. Pfleger)",
      techStack: ["Team Lead", "App", "Flutter", "Node.js", "Azure"],
      description:
        "Mit der App konnte man Beipackzettel durchsuchen und offline lesen. Sie wurde später eingestellt.",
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
        "Wir haben zu zehnt eine App entwickelt, mit der Krebspatienten Therapie und Vitalwerte erfassen. Die App sendet automatisch PDF-Berichte an ihre Ärzte.",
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
        "Ich habe das sechsköpfige Team geleitet, das Conia für die interne Kommunikation im Mittelstand entwickelt hat.",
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
        "Chrome-Erweiterung",
        "RAG",
        "Claude",
        "TypeScript",
      ],
      description:
        "Ich habe eine Chrome-Erweiterung für die Recherche mit KI entwickelt. Sie beantwortet Fragen zu gespeicherten YouTube-Videos und erstellt Zusammenfassungen und Quizze.",
    },
    {
      title: "Lumacite",
      kind: "personal",
      techStack: ["Privatprojekt", "KI-Suche"],
      description:
        "Mit Lumacite sehe ich, wie oft Websites in der KI-Suche auftauchen und welche Quellen in den Antworten zitiert werden.",
    },
    {
      title: "ClaryAI",
      kind: "personal",
      techStack: ["Privatprojekt", "App", "Flutter", "KI"],
      description:
        "Meine Flutter-App für KI-gestützte Beziehungstipps gibt es im App Store.",
    },
  ],
};
