import type { Language } from "../../context/LanguageContext";

export interface FooterLinkItem {
  id: string;
  label: string;
}

export interface FooterSectionData {
  logoAlt: string;
  homeAriaLabel: string;
  taglineLines: [string, string];
  joinHeading: string;
  joinLinks: FooterLinkItem[];
  launchPlanHeading: string;
  launchPlanCta: string;
  contactHeading: string;
  websiteLabel: string;
  websiteUrl: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  hours: string;
  copyright: string;
}

const DATA: Record<Language, FooterSectionData> = {
  en: {
    logoAlt: "FARE, Finishing Academy for Real Estate",
    homeAriaLabel: "FARE home",
    taglineLines: ["Better People", "Build Better Real Estate"],
    joinHeading: "Join FARE",
    joinLinks: [
      { id: "professionals", label: "For RE professionals" },
      { id: "companies", label: "For companies" },
      { id: "trainers", label: "For trainers" },
      { id: "experts", label: "For experts" },
    ],
    launchPlanHeading: "Launch plan",
    launchPlanCta: "See what opens when",
    contactHeading: "Contact",
    websiteLabel: "fare.training",
    websiteUrl: "https://fare.training",
    email: "hello@yardstack.in",
    phoneDisplay: "+91 950 243 7979",
    phoneHref: "tel:+919502437979",
    hours: "Mon to Fri, 9:30 AM to 6:30 PM",
    copyright: "© 2026 FARE by YardStack, Hyderabad",
  },
  te: {
    logoAlt: "FARE, Finishing Academy for Real Estate",
    homeAriaLabel: "FARE హోమ్",
    taglineLines: ["Better People", "Build Better Real Estate"],
    joinHeading: "FARE లో Join అవ్వండి",
    joinLinks: [
      { id: "professionals", label: "RE Professionals కోసం" },
      { id: "companies", label: "Companies కోసం" },
      { id: "trainers", label: "Trainers కోసం" },
      { id: "experts", label: "Experts కోసం" },
    ],
    launchPlanHeading: "Launch Plan",
    launchPlanCta: "ఏది ఎప్పుడు open అవుతుందో చూడండి",
    contactHeading: "Contact",
    websiteLabel: "fare.training",
    websiteUrl: "https://fare.training",
    email: "hello@yardstack.in",
    phoneDisplay: "+91 950 243 7979",
    phoneHref: "tel:+919502437979",
    hours: "Mon నుంచి Fri, 9:30 AM నుంచి 6:30 PM",
    copyright: "© 2026 FARE by YardStack, Hyderabad",
  },
};

export function getData(language: Language): FooterSectionData {
  return DATA[language] || DATA.en;
}
