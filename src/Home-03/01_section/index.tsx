import type { PlanTabKey } from "../common/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section02Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section02({ isMobile, onOpenPlan }: Section02Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
