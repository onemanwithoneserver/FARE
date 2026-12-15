import type { PlanTabKey } from "../shared/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section07Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section07({ isMobile, onOpenPlan }: Section07Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
