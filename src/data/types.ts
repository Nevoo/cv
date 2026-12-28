export interface ResumeData {
  name: string;
  initials: string;
  location: string;
  pdf: string;
  about: string;
  profile: string;
  summary: string;
  avatarUrl: string;
  personalWebsiteUrl: string;
  contact: {
    email: string | null;
    tel: string | null;
    social: {
      name: "GitHub" | "LinkedIn" | "YouTube";
      url: string;
    }[];
  };
  education: {
    school: string;
    degree: string;
    start: string;
    end: string;
  }[];
  work: {
    company: string;
    link?: string;
    badges: string[];
    title: string;
    start: string;
    end: string;
    description: string;
    highlights?: string[];
  }[];
  skills: string[];
  projects: {
    title: string;
    techStack: string[];
    kind?: "personal" | "client";
    period?: string;
    details?: string[];
    description: string;
    link?: {
      label: string;
      href: string;
    };
  }[];
}

export interface ResumeLabels {
  about: string;
  workExperience: string;
  education: string;
  skills: string;
  projects: string;
  privacyPolicy: string;
  personalWebsite: string;
  download: string;
  commands?: {
    menu: string;
    search: string;
    empty: string;
    actions: string;
    print: string;
  };
}
