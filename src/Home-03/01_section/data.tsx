import type { Language } from "../../context/LanguageContext";

export interface HeroChatScenario {
  label: string;
  customer: string;
  agent: string;
}

export interface HeroSectionData {
  eyebrow: string;
  headlineLines: [string, string, string];
  subheadline: string;
  lead: string;
  launchStrip: {
    tag: string;
    text: string;
    cta: string;
  };
  primaryCta: string;
  secondaryCta: string;
  stageBadge: string;
  floatingQuiz: {
    label: string;
    question: string;
    options: string[];
    correctIndex: number;
    correctFeedback: string;
    wrongFeedback: string;
  };
  floatingChats: HeroChatScenario[];
  floatingApplication: {
    title: string;
    subtitle: string;
    status: string;
  };
}

const DATA: Record<Language, HeroSectionData> = {
  en: {
    eyebrow: "For agents, channel partners, employees and freshers",
    headlineLines: ["Learn real estate.", "Practise it.", "Earn from it."],
    subheadline: "All on one platform.",
    lead: "Get the content, tools and experts to prepare you for real customers, and the opportunities to use what you learn. Available in Telugu and English.",
    launchStrip: {
      tag: "FIRST WAVE · 23 DEC 2026",
      text: "Free RE Fundamentals quizzes & profile launch",
      cta: "Launch Plan",
    },
    primaryCta: "Start with a free quiz",
    secondaryCta: "See how it works",
    stageBadge: "INTERACTIVE PREVIEW",
    floatingQuiz: {
      label: "LIVE QUIZ",
      question: "RERA: maximum advance before agreement?",
      options: ["5%", "10%", "20%"],
      correctIndex: 1,
      correctFeedback: "Correct! Max 10% under RERA Section 13.",
      wrongFeedback: "Not quite — RERA caps advance at 10%.",
    },
    floatingChats: [
      {
        label: "Family discussion",
        customer: "I will discuss at home and tell you.",
        agent: "Sure! What would you like to discuss?",
      },
      {
        label: "Price objection",
        customer: "Another venture nearby is ₹500/sq.yd less.",
        agent: "Let's compare approvals, road width & resale value.",
      },
    ],
    floatingApplication: {
      title: "Application sent",
      subtitle: "Freelance agent, Kompally",
      status: "Active",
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
    launchStrip: {
      tag: "మొదటి దశ · 23 DEC 2026",
      text: "Free RE Fundamentals quizzes & profile launch",
      cta: "Launch Plan",
    },
    primaryCta: "Free Quiz తో Start చేయండి",
    secondaryCta: "ఎలా పనిచేస్తుందో చూడండి",
    stageBadge: "INTERACTIVE PREVIEW",
    floatingQuiz: {
      label: "LIVE QUIZ",
      question: "RERA: Agreement కి ముందు maximum advance?",
      options: ["5%", "10%", "20%"],
      correctIndex: 1,
      correctFeedback: "సరైన సమాధానం! RERA ప్రకారం 10% max.",
      wrongFeedback: "మళ్ళీ try చేయండి — RERA limit 10%.",
    },
    floatingChats: [
      {
        label: "Family discussion",
        customer: "ఇంట్లో మాట్లాడి చెప్తాను",
        agent: "తప్పకుండా! ఏ విషయం మాట్లాడాలి?",
      },
      {
        label: "Price objection",
        customer: "పక్కన ఉన్న venture లో rate తక్కువ ఉంది.",
        agent: "Approvals, road width, resale value compare చేద్దాం.",
      },
    ],
    floatingApplication: {
      title: "Application పంపారు",
      subtitle: "Freelance Agent, Kompally",
      status: "Active",
    },
  },
};

export function getData(language: Language): HeroSectionData {
  return DATA[language] || DATA.en;
}
