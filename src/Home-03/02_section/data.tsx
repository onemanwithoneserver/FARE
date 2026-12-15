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
  preview: string;
  gradient: string;
  glow: string;
}

export interface FunnelStage {
  label: string;
  tip: string;
  color: string;
  clipPath: string;
  mobileWidthPercent: number;
}

export interface ExpertCategory {
  variant: "trainers" | "subject" | "working";
  tag: string;
  title: string;
  description: string;
}

export interface PracticeSectionData {
  eyebrow: string;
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
    plusTopics: string[];
  };
  toolsCard: {
    kicker: string;
    title: string;
    quiz: {
      question: string;
      options: string[];
      correctIndex: number;
      correctNote: string;
      wrongNote: string;
      tag: string;
      title: string;
      desc: string;
    };
    mock: {
      scenarios: Array<{ customerMsg: string; agentMsg: string }>;
      tag: string;
      title: string;
      desc: string;
    };
    workshops: {
      liveBadge: string;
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
    gradient: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
    glow: "rgba(37, 99, 235, 0.34)",
  },
  plotted: {
    gradient: "linear-gradient(135deg, #FB923C 0%, #EA580C 100%)",
    glow: "rgba(234, 88, 12, 0.34)",
  },
  commercial: {
    gradient: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
    glow: "rgba(2, 132, 199, 0.34)",
  },
  farm: {
    gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
    glow: "rgba(16, 185, 129, 0.34)",
  },
  fractional: {
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)",
    glow: "rgba(124, 58, 237, 0.34)",
  },
  reits: {
    gradient: "linear-gradient(135deg, #F43F5E 0%, #BE123C 100%)",
    glow: "rgba(244, 63, 94, 0.34)",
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
    eyebrow: "HOW FARE WORKS",
    headlineLead: "Less theory. ",
    headlineAccent: "More practice.",
    intro:
      "Content for every segment, tools to practise with, and experts to guide you.",
    contentCard: {
      kicker: "Content",
      title: "Every segment. Every stage of the sale.",
      description:
        "From your first lead to the final handover, find lessons for the property you sell and the skill you need.",
      segments: [
        {
          key: "residential",
          label: "Residential",
          preview: "Apartments, villas, UDS, carpet area & RERA compliance.",
          ...SEGMENT_STYLES.residential,
        },
        {
          key: "plotted",
          label: "Plotted development",
          preview: "HMDA / DTCP layouts, link documents, LRS & site visits.",
          ...SEGMENT_STYLES.plotted,
        },
        {
          key: "commercial",
          label: "Commercial",
          preview: "Grade-A office yields, lease lock-ins & ROI pitching.",
          ...SEGMENT_STYLES.commercial,
        },
        {
          key: "farm",
          label: "Farm and bulk land",
          preview: "Passbooks, survey numbers, conversion & title verification.",
          ...SEGMENT_STYLES.farm,
        },
        {
          key: "fractional",
          label: "Fractional ownership",
          preview: "SPV structures, rental distribution & investor Q&A.",
          ...SEGMENT_STYLES.fractional,
        },
        {
          key: "reits",
          label: "REITs",
          preview: "SEBI rules, dividend yields & portfolio positioning.",
          ...SEGMENT_STYLES.reits,
        },
      ],
      funnelLabel: "Skills for every stage — hover or tap a stage",
      funnelStages: [
        {
          label: "Market knowledge",
          tip: "Micro-markets, price trends, infra corridors & competing projects.",
          ...FUNNEL_META[0],
        },
        {
          label: "Buyer persona",
          tip: "Uncover end-user vs investor motivations in the first 3 minutes.",
          ...FUNNEL_META[1],
        },
        {
          label: "Lead generation",
          tip: "Build consistent referral, digital & channel-partner pipelines.",
          ...FUNNEL_META[2],
        },
        {
          label: "Performance marketing",
          tip: "Qualify Meta/Google leads fast and cut wasted site visits.",
          ...FUNNEL_META[3],
        },
        {
          label: "Follow-up",
          tip: "Structured WhatsApp, call & re-engagement cadences that convert.",
          ...FUNNEL_META[4],
        },
        {
          label: "Pitch and closing",
          tip: "Handle price, family & approval objections with confidence.",
          ...FUNNEL_META[5],
        },
        {
          label: "Handover",
          tip: "Smooth documentation, registration & post-sale referrals.",
          ...FUNNEL_META[6],
        },
      ],
      plusLabel: "Plus:",
      plusTopics: [
        "Approvals & Legal",
        "Home Loans & Tax",
        "Personal Branding",
        "Team Leadership",
      ],
    },
    toolsCard: {
      kicker: "Tools",
      title: "Practice first. Courses to support you.",
      quiz: {
        question:
          "How much of the buyers’ money must go into the RERA project account?",
        options: ["50%", "70%", "90%"],
        correctIndex: 1,
        correctNote: "Spot on — 70% must be deposited in the RERA escrow account.",
        wrongNote: "Try again — RERA mandates 70% in a separate project account.",
        tag: "Knowledge Bank",
        title: "Quizzes",
        desc: "Check what you know",
      },
      mock: {
        scenarios: [
          {
            customerMsg: "The price is too high.",
            agentMsg: "Let me show you what is included.",
          },
          {
            customerMsg: "Can we delay booking by a month?",
            agentMsg: "Happy to walk you through current phase availability.",
          },
        ],
        tag: "Skill Practice",
        title: "Mock simulations",
        desc: "Handle real customer situations",
      },
      workshops: {
        liveBadge: "COHORT LIVE",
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
          tag: "CERTIFIED",
          title: "Trainers",
          description: "Across every property segment",
        },
        {
          variant: "subject",
          tag: "SPECIALISTS",
          title: "Subject experts",
          description: "Deep knowledge of one skill",
        },
        {
          variant: "working",
          tag: "ON-GROUND",
          title: "Working professionals",
          description: "Practical insights from the field",
        },
      ],
    },
    closingLine: "When the real customer asks, you are ready.",
  },
  te: {
    eyebrow: "FARE ఎలా పనిచేస్తుంది",
    headlineLead: "Theory తక్కువ. ",
    headlineAccent: "Practice ఎక్కువ.",
    intro:
      "ప్రతి segment కి Content, practice కి Tools, guide చేయడానికి Experts.",
    contentCard: {
      kicker: "Content",
      title: "ప్రతి Segment. Sale లో ప్రతి Stage.",
      description:
        "First lead నుంచి final handover వరకు, మీరు అమ్మే property కి, మీకు కావాల్సిన skill కి lessons.",
      segments: [
        {
          key: "residential",
          label: "Residential",
          preview: "Apartments, Villas, UDS, Carpet area & RERA వివరాలు.",
          ...SEGMENT_STYLES.residential,
        },
        {
          key: "plotted",
          label: "Plotted Development",
          preview: "HMDA / DTCP layouts, link documents, LRS & site visits.",
          ...SEGMENT_STYLES.plotted,
        },
        {
          key: "commercial",
          label: "Commercial",
          preview: "Office yields, lease lock-ins & ROI pitch చేయడం.",
          ...SEGMENT_STYLES.commercial,
        },
        {
          key: "farm",
          label: "Farm & Bulk Land",
          preview: "Passbooks, survey numbers, conversion & title checks.",
          ...SEGMENT_STYLES.farm,
        },
        {
          key: "fractional",
          label: "Fractional Ownership",
          preview: "SPV structures, rental yield & investor Q&A.",
          ...SEGMENT_STYLES.fractional,
        },
        {
          key: "reits",
          label: "REITs",
          preview: "SEBI rules, dividend yields & portfolio positioning.",
          ...SEGMENT_STYLES.reits,
        },
      ],
      funnelLabel: "ప్రతి stage కి కావాల్సిన skills — stage మీద tap చేయండి",
      funnelStages: [
        {
          label: "Market Knowledge",
          tip: "Micro-markets, price trends, growth corridors & competition.",
          ...FUNNEL_META[0],
        },
        {
          label: "Buyer Persona",
          tip: "End-user vs investor అవసరాలను మొదటి 3 నిమిషాల్లో గుర్తించండి.",
          ...FUNNEL_META[1],
        },
        {
          label: "Lead Generation",
          tip: "Referrals, digital & channel partner pipeline నిర్మించండి.",
          ...FUNNEL_META[2],
        },
        {
          label: "Performance Marketing",
          tip: "Meta/Google leads ను త్వరగా qualify చేయండి.",
          ...FUNNEL_META[3],
        },
        {
          label: "Follow-up",
          tip: "Conversion పెంచే WhatsApp & call follow-up system.",
          ...FUNNEL_META[4],
        },
        {
          label: "Pitch & Closing",
          tip: "Price, family & approval objections ను నమ్మకంగా handle చేయండి.",
          ...FUNNEL_META[5],
        },
        {
          label: "Handover",
          tip: "Documentation, registration & post-sale referrals.",
          ...FUNNEL_META[6],
        },
      ],
      plusLabel: "ఇంకా:",
      plusTopics: [
        "Approvals & Legal",
        "Home Loans & Tax",
        "Personal Branding",
        "Team Leadership",
      ],
    },
    toolsCard: {
      kicker: "Tools",
      title: "ముందు Practice. Support కి Courses.",
      quiz: {
        question: "Buyers money లో ఎంత RERA project account లో ఉంచాలి?",
        options: ["50%", "70%", "90%"],
        correctIndex: 1,
        correctNote: "సరైన సమాధానం — RERA ప్రకారం 70% separate account లో ఉంచాలి.",
        wrongNote: "మళ్ళీ try చేయండి — RERA rule ప్రకారం 70%.",
        tag: "Knowledge Bank",
        title: "Quizzes",
        desc: "మీకు ఎంత తెలుసో check చేసుకోండి",
      },
      mock: {
        scenarios: [
          {
            customerMsg: "Price ఎక్కువగా ఉంది.",
            agentMsg: "ఇందులో ఏమేం వస్తాయో చూపిస్తాను.",
          },
          {
            customerMsg: "ఒక నెల తర్వాత book చేయొచ్చా?",
            agentMsg: "ఇప్పటి phase availability గురించి మీకు చూపిస్తాను.",
          },
        ],
        tag: "Skill Practice",
        title: "Mock Simulations",
        desc: "Real customer situations practice చేయండి",
      },
      workshops: {
        liveBadge: "COHORT LIVE",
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
          tag: "CERTIFIED",
          title: "Trainers",
          description: "అన్ని property segments లో",
        },
        {
          variant: "subject",
          tag: "SPECIALISTS",
          title: "Subject Experts",
          description: "ఒక్కో skill లో పూర్తి knowledge",
        },
        {
          variant: "working",
          tag: "ON-GROUND",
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
