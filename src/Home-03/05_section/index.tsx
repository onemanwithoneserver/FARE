import type { PlanTabKey } from "../common/types";
import Desktop from "./desktop";
import Mobile from "./mobile";

interface Section06Props {
  isMobile: boolean;
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Section06({ isMobile, onOpenPlan }: Section06Props) {
  return isMobile ? (
    <Mobile onOpenPlan={onOpenPlan} />
  ) : (
    <Desktop onOpenPlan={onOpenPlan} />
  );
}
