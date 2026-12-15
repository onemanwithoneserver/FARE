import type { Language } from "../../context/LanguageContext";

export type SegmentIconKey =
  | "residential"
  | "plotted"
  | "commercial"
  | "farm"
  | "fractional"
  | "reits";

export interface SegmentItem {
  key: SegmentIconKey;
  label: string;
  gradient: string;
  glow: string;
}

export interface FunnelStage {
  label: string;
  color: string;
  clipPath: string;
  mobileWidthPercent: number;
}

export interface ExpertCategory {
  variant: "trainers" | "subject" | "working";
  title: string;
  description: string;
}

export interface PracticeSectionData {
  headlineLead: string;
  headlineAccent: string;
  intro: string;
  contentCard: {
    kicker: string;
    title: string;
    description: string;
    segments: SegmentItem[];
    funnelLabel: string;
    funnelStages: FunnelStage[];
    plusLabel: string;
    plusText: string;
  };
  toolsCard: {
    kicker: string;
    title: string;
    quiz: {
      question: string;
      options: string[];
      correctIndex: number;
      tag: string;
      title: string;
      desc: string;
    };
    mock: {
      customerMsg: string;
      agentMsg: string;
      tag: string;
      title: string;
      desc: string;
    };
    workshops: {
      tag: string;
      title: string;
      desc: string;
    };
    lmsBanner: {
      title: string;
      subtitle: string;
    };
  };
  expertsCard: {
    kicker: string;
    title: string;
    items: ExpertCategory[];
  };
  closingLine: string;
}

const SEGMENT_STYLES: Record<
  SegmentIconKey,
  { gradient: string; glow: string }
> = {
  residential: {
    gradient: "linear-gradient(135deg, #4F46E5, #1D4ED8)",
    glow: "rgba(79,70,229,0.34)",
  },
  plotted: {
    gradient: "linear-gradient(135deg, #FB923C, #D97706)",
    glow: "rgba(217,119,6,0.34)",
  },
  commercial: {
    gradient: "linear-gradient(135deg, #38BDF8, #0284C7)",
    glow: "rgba(2,132,199,0.34)",
  },
  farm: {
    gradient: "linear-gradient(135deg, #34D399, #059669)",
    glow: "rgba(5,150,105,0.34)",
  },
  fractional: {
    gradient: "linear-gradient(135deg, #A78BFA, #7C3AED)",
    glow: "rgba(124,58,237,0.34)",
  },
  reits: {
    gradient: "linear-gradient(135deg, #FB7185, #E11D48)",
    glow: "rgba(225,29,72,0.34)",
  },
};

const FUNNEL_META = [
  { color: "#0B1D3A", clipPath: "polygon(0 0%,100% 3%,100% 97%,0 100%)", mobileWidthPercent: 100 },
  { color: "#122A52", clipPath: "polygon(0 3%,100% 6%,100% 94%,0 97%)", mobileWidthPercent: 94 },
  { color: "#16316A", clipPath: "polygon(0 6%,100% 9%,100% 91%,0 94%)", mobileWidthPercent: 88 },
  { color: "#1E3A74", clipPath: "polygon(0 9%,100% 12%,100% 88%,0 91%)", mobileWidthPercent: 82 },
  { color: "#2A519A", clipPath: "polygon(0 12%,100% 15%,100% 85%,0 88%)", mobileWidthPercent: 76 },
  { color: "#8A5A00", clipPath: "polygon(0 15%,100% 18%,100% 82%,0 85%)", mobileWidthPercent: 70 },
  { color: "#B8871F", clipPath: "polygon(0 18%,100% 21%,100% 79%,0 82%)", mobileWidthPercent: 64 },
];

const DATA: Record<Language, PracticeSectionData> = {
  en: {
    headlineLead: "Less theory. ",
    headlineAccent: "More practice.",
    intro: "Content for every segment, tools to practise with, and experts to guide you.",
    contentCard: {
      kicker: "Content",
      title: "Every segment. Every stage of the sale.",
      description:
        "From your first lead to the final handover, find lessons for the property you sell and the skill you need.",
      segments: [
        { key: "residential", label: "Residential", ...SEGMENT_STYLES.residential },
        { key: "plotted", label: "Plotted development", ...SEGMENT_STYLES.plotted },
        { key: "commercial", label: "Commercial", ...SEGMENT_STYLES.commercial },
        { key: "farm", label: "Farm and bulk land", ...SEGMENT_STYLES.farm },
        { key: "fractional", label: "Fractional ownership", ...SEGMENT_STYLES.fractional },
        { key: "reits", label: "REITs", ...SEGMENT_STYLES.reits },
      ],
      funnelLabel: "Skills for every stage",
      funnelStages: [
        { label: "Market knowledge", ...FUNNEL_META[0] },
        { label: "Buyer persona", ...FUNNEL_META[1] },
        { label: "Lead generation", ...FUNNEL_META[2] },
        { label: "Performance marketing", ...FUNNEL_META[3] },
        { label: "Follow-up", ...FUNNEL_META[4] },
        { label: "Pitch and closing", ...FUNNEL_META[5] },
        { label: "Handover", ...FUNNEL_META[6] },
      ],
      plusLabel: "Plus:",
      plusText:
        "approvals and legal, home loans and tax, personal branding, and team leadership",
    },
    toolsCard: {
      kicker: "Tools",
      title: "Practice first. Courses to support you.",
      quiz: {
        question: "How much of the buyers’ money must go into the RERA project account?",
        options: ["50%", "70%", "90%"],
        correctIndex: 1,
        tag: "Knowledge Bank",
        title: "Quizzes",
        desc: "Check what you know",
      },
      mock: {
        customerMsg: "The price is too high.",
        agentMsg: "Let me show you what is included.",
        tag: "Skill Practice",
        title: "Mock simulations",
        desc: "Handle real customer situations",
      },
      workshops: {
        tag: "FARE LMS",
        title: "Workshops",
        desc: "Practise together, hands-on",
      },
      lmsBanner: {
        title: "Programs and courses",
        subtitle: "Live courses + Pre-recorded courses",
      },
    },
    expertsCard: {
      kicker: "Experts",
      title: "Learn from those who teach, and those who sell.",
      items: [
        {
          variant: "trainers",
          title: "Trainers",
          description: "Across every property segment",
        },
        {
          variant: "subject",
          title: "Subject experts",
          description: "Deep knowledge of one skill",
        },
        {
          variant: "working",
          title: "Working professionals",
          description: "Practical insights from the field",
        },
      ],
    },
    closingLine: "When the real customer asks, you are ready.",
  },
  te: {
    headlineLead: "Theory తక్కువ. ",
    headlineAccent: "Practice ఎక్కువ.",
    intro: "ప్రతి segment కి Content, practice కి Tools, guide చేయడానికి Experts.",
    contentCard: {
      kicker: "Content",
      title: "ప్రతి Segment. Sale లో ప్రతి Stage.",
      description:
        "First lead నుంచి final handover వరకు, మీరు అమ్మే property కి, మీకు కావాల్సిన skill కి lessons.",
      segments: [
        { key: "residential", label: "Residential", ...SEGMENT_STYLES.residential },
        { key: "plotted", label: "Plotted Development", ...SEGMENT_STYLES.plotted },
        { key: "commercial", label: "Commercial", ...SEGMENT_STYLES.commercial },
        { key: "farm", label: "Farm & Bulk Land", ...SEGMENT_STYLES.farm },
        { key: "fractional", label: "Fractional Ownership", ...SEGMENT_STYLES.fractional },
        { key: "reits", label: "REITs", ...SEGMENT_STYLES.reits },
      ],
      funnelLabel: "ప్రతి stage కి కావాల్సిన skills",
      funnelStages: [
        { label: "Market Knowledge", ...FUNNEL_META[0] },
        { label: "Buyer Persona", ...FUNNEL_META[1] },
        { label: "Lead Generation", ...FUNNEL_META[2] },
        { label: "Performance Marketing", ...FUNNEL_META[3] },
        { label: "Follow-up", ...FUNNEL_META[4] },
        { label: "Pitch & Closing", ...FUNNEL_META[5] },
        { label: "Handover", ...FUNNEL_META[6] },
      ],
      plusLabel: "ఇంకా:",
      plusText:
        "Approvals & Legal, Home Loans & Tax, Personal Branding, Team Leadership",
    },
    toolsCard: {
      kicker: "Tools",
      title: "ముందు Practice. Support కి Courses.",
      quiz: {
        question: "Buyers money లో ఎంత RERA project account లో ఉంచాలి?",
        options: ["50%", "70%", "90%"],
        correctIndex: 1,
        tag: "Knowledge Bank",
        title: "Quizzes",
        desc: "మీకు ఎంత తెలుసో check చేసుకోండి",
      },
      mock: {
        customerMsg: "Price ఎక్కువగా ఉంది.",
        agentMsg: "ఇందులో ఏమేం వస్తాయో చూపిస్తాను.",
        tag: "Skill Practice",
        title: "Mock Simulations",
        desc: "Real customer situations practice చేయండి",
      },
      workshops: {
        tag: "FARE LMS",
        title: "Workshops",
        desc: "అందరితో కలిసి hands-on practice",
      },
      lmsBanner: {
        title: "Programs, Courses",
        subtitle: "Live Courses + Pre-recorded Courses",
      },
    },
    expertsCard: {
      kicker: "Experts",
      title: "నేర్పించేవారి నుంచి, అమ్మేవారి నుంచి నేర్చుకోండి.",
      items: [
        {
          variant: "trainers",
          title: "Trainers",
          description: "అన్ని property segments లో",
        },
        {
          variant: "subject",
          title: "Subject Experts",
          description: "ఒక్కో skill లో పూర్తి knowledge",
        },
        {
          variant: "working",
          title: "Working Professionals",
          description: "Field నుంచి practical insights",
        },
      ],
    },
    closingLine: "Real customer అడిగినప్పుడు, మీరు ready.",
  },
};

export function getData(language: Language): PracticeSectionData {
  return DATA[language] || DATA.en;
}
