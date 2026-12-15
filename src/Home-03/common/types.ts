export type PlanTabKey = "professionals" | "companies" | "trainers" | "experts";

export const FARE_LINKS: Record<"quiz" | PlanTabKey, string> = {
  quiz: "https://onemanwithoneserver.github.io/FARE_GAME/#/fix-my-pipe/light",
  professionals: "https://fare.training",
  companies: "https://fare.training",
  trainers: "https://fare.training",
  experts: "https://fare.training",
};

export function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
}
