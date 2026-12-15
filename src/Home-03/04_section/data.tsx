import type { Language } from "../../context/LanguageContext";

export interface AudienceCardItem {
  variant: "experienced" | "employee" | "student";
  leftTitle: string;
  conjunction: string;
  rightTitle: string;
  description: string;
}

export interface AudienceSectionData {
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  cards: AudienceCardItem[];
  ctaLabel: string;
  availabilityNote: string;
}

const DATA: Record<Language, AudienceSectionData> = {
  en: {
    headlineLead: "Designed for ",
    headlineAccent: "everyone.",
    subtitle: "Wherever you are in your real estate career, start from there.",
    cards: [
      {
        variant: "experienced",
        leftTitle: "Experienced",
        conjunction: "or",
        rightTitle: "fresher",
        description: "Start with the basics, then move up to the advanced level.",
      },
      {
        variant: "employee",
        leftTitle: "Employee",
        conjunction: "or",
        rightTitle: "freelancer",
        description: "Build the skills for your next role, or your next deal.",
      },
      {
        variant: "student",
        leftTitle: "Student",
        conjunction: "or",
        rightTitle: "career switcher",
        description: "Explore real estate and find the role that suits you.",
      },
    ],
    ctaLabel: "Start with a free quiz",
    availabilityNote: "Available in Telugu and English",
  },
  te: {
    headlineLead: "FARE, ",
    headlineAccent: "అందరి కోసం.",
    subtitle: "మీ Real Estate career లో మీరు ఎక్కడ ఉన్నా, అక్కడి నుంచే start చేయండి.",
    cards: [
      {
        variant: "experienced",
        leftTitle: "Experienced",
        conjunction: "లేదా",
        rightTitle: "Fresher",
        description: "Basics తో start చేసి, Advanced level కి వెళ్ళండి.",
      },
      {
        variant: "employee",
        leftTitle: "Employee",
        conjunction: "లేదా",
        rightTitle: "Freelancer",
        description: "మీ next role కి, లేదా next deal కి కావాల్సిన skills నేర్చుకోండి.",
      },
      {
        variant: "student",
        leftTitle: "Student",
        conjunction: "లేదా",
        rightTitle: "Career Switcher",
        description: "Real Estate ని explore చేయండి. మీకు సరిపోయే role తెలుసుకోండి.",
      },
    ],
    ctaLabel: "Free Quiz తో Start చేయండి",
    availabilityNote: "Telugu లో, English లో",
  },
};

export function getData(language: Language): AudienceSectionData {
  return DATA[language] || DATA.en;
}
