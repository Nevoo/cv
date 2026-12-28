import type { ResumeData } from "./types";

const logistics = [
  "Ich bin mit dem Kunden die UI-Entwürfe durchgegangen, habe einen Prototyp gebaut und die App an das bestehende Backend eines anderen Teams angebunden.",
  "Die Mitarbeitenden können ihren Dienstplan einsehen, Zeiten am Steuer und als Beifahrer getrennt erfassen und Einträge später korrigieren.",
  "Sie können Fahrtberichte schreiben, Kilometer erfassen, Kontakte nachschlagen und Bestellanfragen ans Büro schicken.",
];

const leaflets = [
  "Ich habe das Projekt 2,5 Jahre lang technisch geleitet, Aufgaben im Team verteilt und mich eng mit Dr. Pfleger und dem Designteam abgestimmt.",
  "Der IFAP-Katalog umfasste rund 700.000 Produktdatensätze. Ich habe die Daten eingelesen und so aufbereitet, dass die Beipackzettel auch offline verfügbar waren.",
  "Für die schnelle Suche habe ich eine API entworfen. Die App klappte verschachtelte Abschnitte auf, scrollte zum Treffer und markierte ihn.",
  "Mit einer CI/CD-Pipeline in Azure haben wir Tests und Release-Builds automatisiert.",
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
    "Ich bin viel unterwegs und arbeite von dort aus, wo ich gerade bin. Wenn ich nicht am Rechner sitze, ziehe ich meistens mit der Kamera los und fotografiere oder filme, was mir auffällt.",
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
      badges: ["Flutter", "Full Stack", "Prozessautomatisierung"],
      title: "Softwareentwickler und KI-Berater",
      start: "März 2025",
      end: "heute",
      description:
        "Mein erstes Projekt als Freiberufler war für ONESTOPTRANSFORMATION. Von März bis etwa August 2025 habe ich an der mobilen App und der Web-App für KI Navigator mitgearbeitet. Die Plattform hilft Mitarbeitenden, ihre KI-Kenntnisse auszubauen.\nIm September 2025 habe ich arlou gegründet. Als Forward Deployed Engineer helfe ich Unternehmen, Routineaufgaben mit KI direkt in der Software zu automatisieren, die ihre Teams schon nutzen.\nFür ein Logistikunternehmen habe ich die Mitarbeiter-App allein gestaltet und entwickelt, vom ersten UI-Entwurf über den Prototyp bis zur fertigen Flutter-App.\nSeit meiner Zeit bei bytabo betreue ich Onkobutler für Amgen.\nIch habe MensorAI entwickelt, um gespeicherte Artikel und Videos zu durchsuchen. Jetzt baue ich Lumacite, um zu sehen, welche Marken KI bei Kaufanfragen empfiehlt.",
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
        "Ich leitete das 12-köpfige Team hinter Dabeipackzettel für Dr. Pfleger. Die App kam auf Android und iOS zusammen auf rund 250.000 Downloads. 2019 habe ich im zehnköpfigen Team am Chatbot „Paul“ mitgearbeitet. Er durchsuchte mit IBM Watson, Node.js und AWS eine interne Wissensdatenbank.",
      highlights: [
        "Von 2019 bis 2025 habe ich bei bytabo in einem zehnköpfigen Team an Onkobutler für Amgen gearbeitet. Wir haben Flutter, Node.js, Firebase und MongoDB eingesetzt. Seitdem betreue ich die App freiberuflich weiter.",
        `Dabeipackzettel (Dr. Pfleger, 2019–2022) – ${leaflets.join(" ")}`,
        "Von 2022 bis 2025 habe ich das sechsköpfige Team hinter Conia geleitet. Wir haben die mandantenfähige Plattform für die interne Kommunikation mit Flutter, Django, Wagtail und Firebase entwickelt und das Backend auf Azure bereitgestellt.",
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
        "Als Trainee habe ich an Webanwendungen und Apps gearbeitet. Für Bosch haben wir zu acht eine Tablet-App für Kurzbefehle und eine Verwaltungsoberfläche mit Angular, Node.js, MongoDB und Electron entwickelt.",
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
        "Prozessautomatisierung",
        "Claude",
        "Node.js",
        "Python",
        "TypeScript",
      ],
      description:
        "Ich lasse mir von Teams zeigen, was sie immer wieder von Hand machen, etwa Daten aus E-Mails in einen Bericht übertragen. Gemeinsam schauen wir, welche Schritte KI übernehmen kann und wo jemand das Ergebnis prüfen muss.",
      link: {
        label: "arlou.dev",
        href: "https://arlou.dev",
      },
    },
    {
      title: "Mitarbeiter-App für die Logistik",
      techStack: ["Flutter", "Dart"],
      description:
        "Ich habe sowohl das Design als auch die Entwicklung in Flutter übernommen. In der Zeiterfassung können Mitarbeitende angeben, wann sie selbst gefahren und wann sie mitgefahren sind.",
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
        "Azure",
        "Firebase",
      ],
      description:
        "Ich habe das sechsköpfige Team hinter Conia geleitet, einer Plattform für interne Kommunikation im Mittelstand. Wir haben das mandantenfähige Django-Backend auf Azure bereitgestellt. Es steuerte je nach Unternehmen, ob die App Umfragen, Bestellungen oder Personaldokumente anzeigte.",
      link: {
        label: "conia",
        href: "https://conia.app/",
      },
    },
    {
      title: "MensorAI",
      link: { label: "mensorai.com", href: "https://mensorai.com" },
      kind: "personal",
      techStack: [
        "Privatprojekt",
        "KI-Recherche",
        "RAG",
        "Claude",
        "TypeScript",
      ],
      description:
        "MensorAI beantwortet Fragen zu gespeicherten Artikeln, Videos und Notizen. Jede Antwort verlinkt direkt auf die passende Textstelle oder den genauen Zeitpunkt im Video.",
    },
    {
      title: "Lumacite",
      link: { label: "lumacite.com", href: "https://lumacite.com" },
      kind: "personal",
      techStack: ["Privatprojekt", "KI-Suche"],
      description:
        "Lumacite zeigt, welche Marken KI bei konkreten Kaufanfragen empfiehlt, wann sie stattdessen Wettbewerber nennt und welche Quellen sie zitiert.",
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
