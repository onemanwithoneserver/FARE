import type { Language } from "../../context/LanguageContext";
import type { PlanTabKey } from "../common/types";

export interface EcosystemCardData {
  id: PlanTabKey;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  positionClass: string;
  mobileOrder: number;
  connectedLabels: number[];
}

export interface EcosystemConnectorLabel {
  text: string;
  left: string;
  top: string;
}

export interface EcosystemSectionData {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  cards: EcosystemCardData[];
  connectors: EcosystemConnectorLabel[];
}

const CARD_LAYOUT: Record<
  PlanTabKey,
  { positionClass: string; mobileOrder: number; connectedLabels: number[] }
> = {
  companies: { positionClass: "left-0 top-0", mobileOrder: 2, connectedLabels: [0, 2] },
  professionals: { positionClass: "right-0 top-0", mobileOrder: 1, connectedLabels: [0, 3] },
  trainers: { positionClass: "left-0 bottom-0", mobileOrder: 3, connectedLabels: [1, 2] },
  experts: { positionClass: "right-0 bottom-0", mobileOrder: 4, connectedLabels: [1, 3] },
};

const DATA: Record<Language, EcosystemSectionData> = {
  en: {
    eyebrow: "ONE CONNECTED NETWORK",
    headlineLead: "The ecosystem you need ",
    headlineAccent: "to learn, earn and grow.",
    subtitle:
      "Real estate professionals, companies, trainers and subject experts, all connected on FARE.",
    cards: [
      {
        id: "companies",
        title: "Companies",
        description: "Train your team, post jobs and find the right trainer.",
        primaryCta: "Register your company free",
        secondaryCta: "View launch plan",
        ...CARD_LAYOUT.companies,
      },
      {
        id: "professionals",
        title: "RE Professionals",
        description:
          "Learn, practise and apply for jobs and freelance opportunities.",
        primaryCta: "Create your free profile",
        secondaryCta: "View launch plan",
        ...CARD_LAYOUT.professionals,
      },
      {
        id: "trainers",
        title: "Trainers & Coaches",
        description:
          "Get listed and respond to companies looking for training.",
        primaryCta: "Register free as a trainer",
        secondaryCta: "View launch plan",
        ...CARD_LAYOUT.trainers,
      },
      {
        id: "experts",
        title: "Subject Experts",
        description: "Guide learners with what you know from real deals.",
        primaryCta: "Apply free as an expert",
        secondaryCta: "View launch plan",
        ...CARD_LAYOUT.experts,
      },
    ],
    connectors: [
      { text: "Jobs and opportunities", left: "50%", top: "8.4%" },
      { text: "Learning and practice", left: "50%", top: "91.6%" },
      { text: "Training requirements", left: "16.75%", top: "50%" },
      { text: "Real market experience", left: "83.25%", top: "50%" },
    ],
  },
  te: {
    eyebrow: "అన్నీ ఒకే నెట్‌వర్క్‌లో",
    headlineLead: "నేర్చుకోవడానికి, సంపాదించడానికి, ",
    headlineAccent: "grow అవ్వడానికి కావాల్సిన ecosystem.",
    subtitle:
      "RE Professionals, Companies, Trainers, Subject Experts అందరూ FARE లో connected.",
    cards: [
      {
        id: "companies",
        title: "Companies",
        description:
          "మీ team ని train చేయండి. Jobs post చేయండి. సరైన trainer ని కనుగొనండి.",
        primaryCta: "Free Company Registration",
        secondaryCta: "Launch Plan",
        ...CARD_LAYOUT.companies,
      },
      {
        id: "professionals",
        title: "RE Professionals",
        description:
          "నేర్చుకోండి, practice చేయండి. Jobs కి, freelance opportunities కి apply చేయండి.",
        primaryCta: "Free Profile Create చేయండి",
        secondaryCta: "Launch Plan",
        ...CARD_LAYOUT.professionals,
      },
      {
        id: "trainers",
        title: "Trainers & Coaches",
        description:
          "మీ profile list చేయండి. Companies training requirements కి respond అవ్వండి.",
        primaryCta: "Free Trainer Registration",
        secondaryCta: "Launch Plan",
        ...CARD_LAYOUT.trainers,
      },
      {
        id: "experts",
        title: "Subject Experts",
        description:
          "Real deals లో మీరు నేర్చుకున్నది learners కి నేర్పించండి.",
        primaryCta: "Free Expert Registration",
        secondaryCta: "Launch Plan",
        ...CARD_LAYOUT.experts,
      },
    ],
    connectors: [
      { text: "Jobs, Opportunities", left: "50%", top: "8.4%" },
      { text: "Learning, Practice", left: "50%", top: "91.6%" },
      { text: "Training Requirements", left: "16.75%", top: "50%" },
      { text: "Real Market Experience", left: "83.25%", top: "50%" },
    ],
  },
};

export function getData(language: Language): EcosystemSectionData {
  return DATA[language] || DATA.en;
}
