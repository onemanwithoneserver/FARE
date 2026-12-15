import { useState } from "react";
import Section01 from "./01_section";
import Section02 from "./02_section";
import Section03 from "./03_section";
import Section04 from "./04_section";
import Section05 from "./05_section";
import Section06 from "./06_section";
import Footer from "../Home/05_section";
import LaunchPlanModal from "./common/LaunchPlanModal";
import LaunchPlanStickyBar from "./common/LaunchPlanStickyBar";
import type { PlanTabKey } from "./common/types";

export default function Home03({ isMobile }: { isMobile: boolean }) {
  const [planOpen, setPlanOpen] = useState(false);
  const [planTab, setPlanTab] = useState<PlanTabKey>("professionals");

  const handleOpenPlan = (tab: PlanTabKey) => {
    setPlanTab(tab);
    setPlanOpen(true);
  };

  return (
    <div className="w-full min-h-full shrink-0 flex flex-col bg-[#F8FAFD] text-[#0B1D3A] font-['Outfit'] relative">
      <LaunchPlanStickyBar isMobile={isMobile} onOpenPlan={handleOpenPlan} />
      <Section01 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
      <div className="w-full flex flex-col">
        <Section02 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
        <Section03 isMobile={isMobile} />
        <Section04 isMobile={isMobile} />
        <Section05 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
        <Section06 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
      </div>
      <Footer isMobile={isMobile} />

      <LaunchPlanModal
        isOpen={planOpen}
        activeTab={planTab}
        onSelectTab={setPlanTab}
        onClose={() => setPlanOpen(false)}
        isMobile={isMobile}
      />
    </div>
  );
}
