import type { Language } from "../../context/LanguageContext";

export interface QaExchange {
  label: string;
  questionBubble: string;
  answerBubble: string;
}

export interface ClosingCtaSectionData {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  subtitle: string;
  ctaLabel: string;
  planCtaLabel: string;
  exchanges: QaExchange[];
}

const DATA: Record<Language, ClosingCtaSectionData> = {
  en: {
    eyebrow: "BE FIELD-READY",
    headlineLead: "Your next customer won’t ask for ",
    headlineAccent: "theory.",
    subtitle: "They will ask real questions. Practise your answers here first.",
    ctaLabel: "Start with a free quiz",
    planCtaLabel: "View launch plan",
    exchanges: [
      {
        label: "Approvals",
        questionBubble: "Is this layout HMDA approved?",
        answerBubble: "Yes. Here is the approval copy.",
      },
      {
        label: "Bank Loan",
        questionBubble: "Which banks have pre-approved this project?",
        answerBubble: "SBI, HDFC & ICICI — here is the APF number.",
      },
    ],
  },
  te: {
    eyebrow: "ఫీల్డ్ కోసం సిద్ధంగా ఉండండి",
    headlineLead: "మీ next customer అడిగేది ",
    headlineAccent: "theory కాదు.",
    subtitle: "Real questions అడుగుతారు. మీ answers ముందుగా ఇక్కడ practice చేయండి.",
    ctaLabel: "Free Quiz తో Start చేయండి",
    planCtaLabel: "Launch Plan చూడండి",
    exchanges: [
      {
        label: "Approvals",
        questionBubble: "ఈ layout కి HMDA approval ఉందా?",
        answerBubble: "ఉంది. Approval copy ఇదిగో.",
      },
      {
        label: "Bank Loan",
        questionBubble: "ఈ ప్రాజెక్ట్‌కి ఏ బ్యాంకులు లోన్ ఇస్తాయి?",
        answerBubble: "SBI, HDFC & ICICI — APF నంబర్ ఇక్కడ ఉంది.",
      },
    ],
  },
};

export function getData(language: Language): ClosingCtaSectionData {
  return DATA[language] || DATA.en;
}
