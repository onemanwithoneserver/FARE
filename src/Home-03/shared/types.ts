export type PlanTabKey = "professionals" | "companies" | "trainers" | "experts";

export const FARE_LINKS: Record<"quiz" | PlanTabKey, string> = {
  quiz: "https://fare.training",
  professionals: "https://fare.training",
  companies: "https://fare.training",
  trainers: "https://fare.training",
  experts: "https://fare.training",
};

export interface AccentToken {
  name: string;
  from: string;
  to: string;
  glow: string;
  soft: string;
  ink: string;
}

/**
 * Matches the "re-companies" (Residential & Commercial) color palette:
 * Deep Navy (#0B1D3A / #071A49 / #0D2654 / #16316A), Metallic Gold (#C99A2E / #D5AA45 / #E4C46A),
 * Soft Surfaces (#FAFBFF / #F8FAFD / #EEF4FF), and multi-accent icon badges.
 */
export const RE_ACCENTS: Record<string, AccentToken> = {
  navy: {
    name: "navy",
    from: "#1E3A74",
    to: "#0B1D3A",
    glow: "rgba(11,29,58,0.38)",
    soft: "#EEF2F9",
    ink: "#0B1D3A",
  },
  gold: {
    name: "gold",
    from: "#E0B550",
    to: "#B8871F",
    glow: "rgba(201,154,46,0.42)",
    soft: "#FBF5E7",
    ink: "#8A5A00",
  },
  indigo: {
    name: "indigo",
    from: "#818CF8",
    to: "#4F46E5",
    glow: "rgba(79,70,229,0.38)",
    soft: "#EEF0FF",
    ink: "#4338CA",
  },
  sky: {
    name: "sky",
    from: "#38BDF8",
    to: "#0284C7",
    glow: "rgba(2,132,199,0.36)",
    soft: "#EAF6FE",
    ink: "#0369A1",
  },
  amber: {
    name: "amber",
    from: "#FB923C",
    to: "#D97706",
    glow: "rgba(217,119,6,0.38)",
    soft: "#FFF7E6",
    ink: "#B45309",
  },
  emerald: {
    name: "emerald",
    from: "#34D399",
    to: "#059669",
    glow: "rgba(5,150,105,0.36)",
    soft: "#E9FBF3",
    ink: "#047857",
  },
  violet: {
    name: "violet",
    from: "#A78BFA",
    to: "#7C3AED",
    glow: "rgba(124,58,237,0.36)",
    soft: "#F4EFFF",
    ink: "#6D28D9",
  },
  rose: {
    name: "rose",
    from: "#FB7185",
    to: "#E11D48",
    glow: "rgba(225,29,72,0.34)",
    soft: "#FFF0F3",
    ink: "#BE123C",
  },
};

export function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
