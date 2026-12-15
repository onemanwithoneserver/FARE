import type { PlanTabKey } from "../common/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section01Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section01({ isMobile, onOpenPlan }: Section01Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
