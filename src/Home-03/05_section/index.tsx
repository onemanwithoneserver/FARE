import type { PlanTabKey } from "../shared/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section05Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section05({ isMobile, onOpenPlan }: Section05Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
