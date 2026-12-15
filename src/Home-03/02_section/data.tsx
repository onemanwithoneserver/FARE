import type { Language } from "../../context/LanguageContext";

export interface HeroSectionData {
  eyebrow: string;
  headlineLines: [string, string, string];
  subheadline: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  floatingQuiz: {
    question: string;
    options: string[];
    correctIndex: number;
  };
  floatingChat: {
    customer: string;
    agent: string;
  };
  floatingApplication: {
    title: string;
    subtitle: string;
  };
}

const DATA: Record<Language, HeroSectionData> = {
  en: {
    eyebrow: "For agents, channel partners, employees and freshers",
    headlineLines: ["Learn real estate.", "Practise it.", "Earn from it."],
    subheadline: "All on one platform.",
    lead: "Get the content, tools and experts to prepare you for real customers, and the opportunities to use what you learn. Available in Telugu and English.",
    primaryCta: "Start with a free quiz",
    secondaryCta: "See how it works",
    floatingQuiz: {
      question: "RERA: maximum advance before agreement?",
      options: ["5%", "10%", "20%"],
      correctIndex: 1,
    },
    floatingChat: {
      customer: "I will discuss at home and tell you.",
      agent: "Sure! What would you like to discuss?",
    },
    floatingApplication: {
      title: "Application sent",
      subtitle: "Freelance agent, Kompally",
    },
  },
  te: {
    eyebrow: "Agents, Channel Partners, Employees, Freshers కోసం",
    headlineLines: [
      "Real Estate నేర్చుకోండి.",
      "Practice చేయండి.",
      "సంపాదించండి.",
    ],
    subheadline: "అన్నీ ఒకే Platform లో.",
    lead: "Real customers తో మాట్లాడే ముందు ఇక్కడ practice చేయండి. Content, Tools, Experts, Opportunities అన్నీ మీకు ఒకే చోట. Telugu లో, English లో.",
    primaryCta: "Free Quiz తో Start చేయండి",
    secondaryCta: "ఎలా పనిచేస్తుందో చూడండి",
    floatingQuiz: {
      question: "RERA: Agreement కి ముందు maximum advance?",
      options: ["5%", "10%", "20%"],
      correctIndex: 1,
    },
    floatingChat: {
      customer: "ఇంట్లో మాట్లాడి చెప్తాను",
      agent: "తప్పకుండా! ఏ విషయం మాట్లాడాలి?",
    },
    floatingApplication: {
      title: "Application పంపారు",
      subtitle: "Freelance Agent, Kompally",
    },
  },
};

export function getData(language: Language): HeroSectionData {
  return DATA[language] || DATA.en;
}
