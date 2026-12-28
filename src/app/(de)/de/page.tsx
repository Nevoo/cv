import { Metadata } from "next/types";

import { Resume } from "@/components/resume";
import { RESUME_DATA_DE } from "@/data/resume-data.de";

export const metadata: Metadata = {
  title: `${RESUME_DATA_DE.name} | ${RESUME_DATA_DE.about}`,
  description: RESUME_DATA_DE.profile,
  alternates: {
    canonical: "/de",
    languages: {
      en: "/",
      de: "/de",
    },
  },
};

export default function Page() {
  return (
    <Resume
      data={RESUME_DATA_DE}
      labels={{
        commands: {
          menu: "Befehlsmenü",
          search: "Befehl oder Link suchen…",
          empty: "Keine Treffer.",
          actions: "Aktionen",
          print: "Webseite drucken",
        },
        download: "Lebenslauf herunterladen (PDF)",
        about: "Über mich",
        workExperience: "Berufserfahrung",
        education: "Ausbildung",
        skills: "Skills",
        projects: "Projekte",
        privacyPolicy: "Datenschutzerklärung",
        personalWebsite: "Persönliche Website",
      }}
      langSwitch={{
        href: "/",
        label: "EN",
        title: "English version",
      }}
    />
  );
}
