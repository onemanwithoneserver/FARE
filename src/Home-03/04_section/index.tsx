import type { PlanTabKey } from "../common/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section04Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section04({ isMobile, onOpenPlan }: Section04Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
