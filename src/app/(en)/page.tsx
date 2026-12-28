import { Metadata } from "next/types";

import { Resume } from "@/components/resume";
import { RESUME_DATA } from "@/data/resume-data";

export const metadata: Metadata = {
  title: `${RESUME_DATA.name} | ${RESUME_DATA.about}`,
  description: RESUME_DATA.profile,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      de: "/de",
    },
  },
};

export default function Page() {
  return (
    <Resume
      data={RESUME_DATA}
      labels={{
        download: "Download CV (PDF)",
        about: "About",
        workExperience: "Work Experience",
        education: "Education",
        skills: "Skills",
        projects: "Projects",
        privacyPolicy: "Privacy Policy",
        personalWebsite: "Personal Website",
      }}
      langSwitch={{
        href: "/de",
        label: "DE",
        title: "Deutsche Version",
      }}
    />
  );
}
