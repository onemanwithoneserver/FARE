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

export default function Mobile() {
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
    <Section tone="navy" orbs ariaLabel={data.title} mobile>
      <SectionHeader
        eyebrow={data.overline}
        icon={Compass}
        accent={ACCENTS[1]}
        title={data.headline}
        description={data.title}
        dark
        mobile
      />

      <div
        role="tablist"
        aria-label={data.title}
        className="grid grid-cols-2 gap-2 mb-5 p-1.5 rounded-[14px] bg-white/[0.06] border border-white/12"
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
              className={`flex items-center gap-2 px-3 py-2.5 rounded-[10px] text-left cursor-pointer transition-all duration-200 ${FOCUS_RING} ${
                isSelected
                  ? "bg-gradient-to-r from-[#E4C46A] to-[#C99A2E] text-[#0B1D3A] shadow-sm"
                  : "bg-white/[0.04] text-white/80"
              }`}
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center shrink-0"
                style={{
                  background: isSelected ? "#0B1D3A" : accentGradient(tabAccent),
                  color: isSelected ? "#E4C46A" : "#FFFFFF",
                }}
              >
                <TabIcon size={14} strokeWidth={2.2} />
              </span>
              <span className="text-[12px] font-bold leading-tight">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="relative overflow-hidden rounded-[16px] bg-white/[0.06] border border-white/12 backdrop-blur-xl p-5"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full"
            style={{ background: accentGradient(ACCENTS[1], 90) }}
          />

          <div className="flex items-center gap-3 mb-4">
            <IconBadge
              icon={ActiveIcon}
              accent={activeAccent}
              size="sm"
              interactive={false}
            />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#E4C46A]">
                0{activeIndex + 1} · {activeTab.label}
              </span>
              <h3 className="text-[20px] font-black text-white leading-snug">
                {activeTab.title}
              </h3>
            </div>
          </div>

          <p className="text-[14px] text-white/75 font-medium leading-relaxed mb-5">
            {activeTab.desc}
          </p>

          <div className="flex flex-col gap-2.5">
            {activeTab.features.map((feat, idx) => (
              <div
                key={idx}
                className="rounded-[10px] bg-white/[0.05] border border-white/10 p-3.5 flex items-start gap-2.5"
              >
                <CheckCircle2
                  size={16}
                  strokeWidth={2.3}
                  className="text-[#E4C46A] shrink-0 mt-0.5"
                />
                <span className="text-[13.5px] font-semibold text-white/95 leading-snug">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
