import { useState } from "react";
import Header from "../Home/00_header";
import Footer from "../Home/05_section";
import Section01 from "./01_section";
import Section02 from "./02_section";
import Section03 from "./03_section";
import Section04 from "./04_section";
import Section05 from "./05_section";
import LaunchPlanModal from "./common/LaunchPlanModal";
import type { PlanTabKey } from "./common/types";

export default function Home03({ isMobile }: { isMobile: boolean }) {
  const [planOpen, setPlanOpen] = useState(false);
  const [planTab, setPlanTab] = useState<PlanTabKey>("professionals");

  const handleOpenPlan = (tab: PlanTabKey) => {
    setPlanTab(tab);
    setPlanOpen(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8FAFD] text-[#0B1D3A] font-['Outfit'] overflow-x-clip">
      <Header isMobile={isMobile} />
      <Section01 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
      <Section02 isMobile={isMobile} />
      <Section03 isMobile={isMobile} />
      <Section04 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
      <Section05 isMobile={isMobile} onOpenPlan={handleOpenPlan} />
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
