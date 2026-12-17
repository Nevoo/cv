import type { ComponentType, SVGProps } from "react";

export interface ResumeData {
  name: string;
  initials: string;
  location: string;
  locationLink: string;
  about: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  avatarUrl: string;
  personalWebsiteUrl: string;
  contact: {
    email: string | null;
    tel: string | null;
    social: {
      name: string;
      url: string;
      icon: ComponentType<SVGProps<SVGSVGElement>>;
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
}
