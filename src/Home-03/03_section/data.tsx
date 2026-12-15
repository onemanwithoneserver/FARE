import type { Language } from "../../context/LanguageContext";

export interface AudienceCardItem {
  variant: "experienced" | "employee" | "student";
  badge: string;
  accentColor: string;
  leftTitle: string;
  conjunction: string;
  rightTitle: string;
  description: string;
  pathTag: string;
}

export interface AudienceSectionData {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  cards: AudienceCardItem[];
  ctaLabel: string;
  availabilityNote: string;
}

const DATA: Record<Language, AudienceSectionData> = {
  en: {
    eyebrow: "BUILT FOR EVERY STAGE",
    headlineLead: "Designed for ",
    headlineAccent: "everyone.",
    subtitle: "Wherever you are in your real estate career, start from there.",
    cards: [
      {
        variant: "experienced",
        badge: "LEVEL UP",
        accentColor: "#2563EB",
        leftTitle: "Experienced",
        conjunction: "or",
        rightTitle: "fresher",
        description: "Start with the basics, then move up to the advanced level.",
        pathTag: "Basics → Advanced mastery",
      },
      {
        variant: "employee",
        badge: "GROW FASTER",
        accentColor: "#059669",
        leftTitle: "Employee",
        conjunction: "or",
        rightTitle: "freelancer",
        description: "Build the skills for your next role, or your next deal.",
        pathTag: "Next role · Next deal",
      },
      {
        variant: "student",
        badge: "START SMART",
        accentColor: "#7C3AED",
        leftTitle: "Student",
        conjunction: "or",
        rightTitle: "career switcher",
        description: "Explore real estate and find the role that suits you.",
        pathTag: "Explore · Choose your path",
      },
    ],
    ctaLabel: "Start with a free quiz",
    availabilityNote: "Available in Telugu and English",
  },
  te: {
    eyebrow: "ప్రతి దశకూ సరిపోయేలా",
    headlineLead: "FARE, ",
    headlineAccent: "అందరి కోసం.",
    subtitle:
      "మీ Real Estate career లో మీరు ఎక్కడ ఉన్నా, అక్కడి నుంచే start చేయండి.",
    cards: [
      {
        variant: "experienced",
        badge: "LEVEL UP",
        accentColor: "#2563EB",
        leftTitle: "Experienced",
        conjunction: "లేదా",
        rightTitle: "Fresher",
        description: "Basics తో start చేసి, Advanced level కి వెళ్ళండి.",
        pathTag: "Basics → Advanced level",
      },
      {
        variant: "employee",
        badge: "GROW FASTER",
        accentColor: "#059669",
        leftTitle: "Employee",
        conjunction: "లేదా",
        rightTitle: "Freelancer",
        description:
          "మీ next role కి, లేదా next deal కి కావాల్సిన skills నేర్చుకోండి.",
        pathTag: "Next role · Next deal",
      },
      {
        variant: "student",
        badge: "START SMART",
        accentColor: "#7C3AED",
        leftTitle: "Student",
        conjunction: "లేదా",
        rightTitle: "Career Switcher",
        description:
          "Real Estate ని explore చేయండి. మీకు సరిపోయే role తెలుసుకోండి.",
        pathTag: "Explore · సరైన role ఎంచుకోండి",
      },
    ],
    ctaLabel: "Free Quiz తో Start చేయండి",
    availabilityNote: "Telugu లో, English లో",
  },
};

export function getData(language: Language): AudienceSectionData {
  return DATA[language] || DATA.en;
}
