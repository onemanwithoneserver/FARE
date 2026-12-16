import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Rocket,
  BookOpen,
  Target,
  PenTool,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { getData } from "./data";
import {
  ACCENTS,
  EASE,
  FOCUS_RING,
  IconBadge,
  Section,
  SectionHeader,
  accentAt,
  accentGradient,
} from "../../Practice/ui";

const ICON_MAP: Record<string, LucideIcon> = {
  Rocket,
  BookOpen,
  Target,
  PenTool,
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const [activeTabId, setActiveTabId] = useState(data.tabs[0].id);

  const activeIndex = Math.max(
    0,
    data.tabs.findIndex((t) => t.id === activeTabId),
  );
  const activeTab = data.tabs[activeIndex];
  const activeAccent = accentAt(activeIndex + 1);
  const ActiveIcon = ICON_MAP[activeTab.icon] ?? Rocket;

  return (
    <Section tone="navy" orbs ariaLabel={data.title} mobile={false}>
      <SectionHeader
        eyebrow={data.overline}
        icon={Compass}
        accent={ACCENTS[1]}
        title={data.headline}
        description={data.title}
        dark
      />

      <div className="max-w-[1140px] mx-auto">
        <div
          role="tablist"
          aria-label={data.title}
          className="grid grid-cols-4 gap-3 mb-7 p-2 rounded-[16px] bg-white/[0.06] border border-white/12 backdrop-blur-md"
        >
          {data.tabs.map((tab, idx) => {
            const TabIcon = ICON_MAP[tab.icon] ?? Rocket;
            const tabAccent = accentAt(idx + 1);
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(tab.id)}
                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-[12px] text-left cursor-pointer transition-colors duration-200 ${FOCUS_RING} ${
                  isSelected
                    ? "text-[#0B1D3A]"
                    : "text-white/80 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="trainers07ActiveTab"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-[12px]"
                    style={{
                      background:
                        "linear-gradient(135deg, #E4C46A 0%, #D5AA45 55%, #C99A2E 100%)",
                      boxShadow: "0 12px 26px -10px rgba(201,154,46,0.55)",
                    }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 w-8 h-8 rounded-[8px] inline-flex items-center justify-center shrink-0"
                  style={{
                    background: isSelected
                      ? "#0B1D3A"
                      : accentGradient(tabAccent),
                    color: isSelected ? "#E4C46A" : "#FFFFFF",
                  }}
                >
                  <TabIcon size={16} strokeWidth={2.2} />
                </span>
                <span className="relative z-10 text-[13.5px] font-bold leading-snug">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="relative overflow-hidden rounded-[18px] bg-white/[0.06] border border-white/12 backdrop-blur-xl p-8 lg:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 left-8 right-8 h-[2px] rounded-b-full"
              style={{ background: accentGradient(ACCENTS[1], 90) }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-8 lg:gap-10 items-center">
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-3.5 mb-5">
                  <IconBadge
                    icon={ActiveIcon}
                    accent={activeAccent}
                    size="lg"
                    interactive={false}
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4C46A]">
                    0{activeIndex + 1} · {activeTab.label}
                  </span>
                </div>
                <h3 className="text-[28px] lg:text-[32px] font-black text-white leading-[1.15] tracking-[-0.02em] mb-3.5">
                  {activeTab.title}
                </h3>
                <p className="text-[16px] text-white/75 font-medium leading-[1.68]">
                  {activeTab.desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {activeTab.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="rounded-[12px] bg-white/[0.05] border border-white/10 hover:border-[#C99A2E]/50 hover:bg-white/[0.09] transition-all duration-300 p-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={2.3}
                      className="text-[#E4C46A] shrink-0 mt-0.5"
                    />
                    <span className="text-[14.5px] font-semibold text-white/95 leading-snug">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}
