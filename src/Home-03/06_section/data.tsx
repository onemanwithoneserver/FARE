import type { Language } from "../../context/LanguageContext";

export interface ClosingCtaSectionData {
  headline: string;
  subtitle: string;
  ctaLabel: string;
  questionBubble: string;
  answerBubble: string;
}

const DATA: Record<Language, ClosingCtaSectionData> = {
  en: {
    headline: "Your next customer won’t ask for theory.",
    subtitle: "They will ask real questions. Practise your answers here first.",
    ctaLabel: "Start with a free quiz",
    questionBubble: "Is this layout HMDA approved?",
    answerBubble: "Yes. Here is the approval copy.",
  },
  te: {
    headline: "మీ next customer theory అడగరు.",
    subtitle: "Real questions అడుగుతారు. మీ answers ముందుగా ఇక్కడ practice చేయండి.",
    ctaLabel: "Free Quiz తో Start చేయండి",
    questionBubble: "ఈ layout కి HMDA approval ఉందా?",
    answerBubble: "ఉంది. Approval copy ఇదిగో.",
  },
};

export function getData(language: Language): ClosingCtaSectionData {
  return DATA[language] || DATA.en;
}
