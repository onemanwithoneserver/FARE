import type { Language } from "../../context/LanguageContext";

export interface NavItem {
  id: string;
  label: string;
}

export interface HeaderSectionData {
  logoAlt: string;
  homeAriaLabel: string;
  navAriaLabel: string;
  langAriaLabel: string;
  navLinks: NavItem[];
  languages: {
    te: string;
    en: string;
  };
}

const DATA: Record<Language, HeaderSectionData> = {
  en: {
    logoAlt: "FARE, Finishing Academy for Real Estate",
    homeAriaLabel: "FARE home",
    navAriaLabel: "Main",
    langAriaLabel: "Language",
    navLinks: [
      { id: "professionals", label: "For RE professionals" },
      { id: "companies", label: "For companies" },
      { id: "trainers", label: "For trainers" },
      { id: "experts", label: "For experts" },
    ],
    languages: {
      te: "తెలుగు",
      en: "English",
    },
  },
  te: {
    logoAlt: "FARE, Finishing Academy for Real Estate",
    homeAriaLabel: "FARE హోమ్",
    navAriaLabel: "ప్రధాన నావిగేషన్",
    langAriaLabel: "భాష",
    navLinks: [
      { id: "professionals", label: "RE Professionals కోసం" },
      { id: "companies", label: "Companies కోసం" },
      { id: "trainers", label: "Trainers కోసం" },
      { id: "experts", label: "Experts కోసం" },
    ],
    languages: {
      te: "తెలుగు",
      en: "English",
    },
  },
};

export function getData(language: Language): HeaderSectionData {
  return DATA[language] || DATA.en;
}
