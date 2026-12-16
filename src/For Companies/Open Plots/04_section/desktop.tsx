import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  Compass,
  BookOpen,
  BarChart2,
  Target,
  Users,
  CheckCircle2,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { getData } from "./data";
import VideoModal from "../../../Components/Forms/VideoModal";
import {
  ACCENTS,
  AccentHairline,
  CARD_BASE,
  Chip,
  EASE,
  FOCUS_RING,
  FlowStrip,
  HoverGlow,
  IconBadge,
  PrimaryButton,
  SecondaryButton,
  Section,
  SectionHeader,
  accentAt,
  accentGradient,
  splitFlow,
} from "../../../Practice/ui";

type TabId = "tab1" | "tab2" | "tab3" | "tab4";

type TabContentItem = {
  title: string;
  desc: string;
  sections: Array<{ heading: string; items: string[] }>;
  journey?: string;
  evaluateBasedOn?: string;
  footerText: string;
  buttons: string[];
};

const TAB_META: Record<TabId, { icon: LucideIcon; accentIndex: number }> = {
  tab1: { icon: BookOpen, accentIndex: 5 },
  tab2: { icon: BarChart2, accentIndex: 2 },
  tab3: { icon: Target, accentIndex: 1 },
  tab4: { icon: Users, accentIndex: 6 },
};

function renderFormattedItem(text: string) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
    return (
      <>
        <strong className="font-bold text-[#0B1D3A]">
          {text.slice(0, colonIdx + 1)}
        </strong>
        <span className="text-[#475569]">{text.slice(colonIdx + 1)}</span>
      </>
    );
  }
  return <span className="text-[#334155]">{text}</span>;
}

export default function Desktop() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentMode = location.pathname.startsWith("/mobile")
    ? "mobile"
    : "desktop";
  const { language } = useLanguage();
  const data = getData(language);
  const [activeTab, setActiveTab] = useState<TabId>("tab1");
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const activeContent = data.tabContent[activeTab] as TabContentItem;
  const meta = TAB_META[activeTab];
  const activeAccent = accentAt(meta.accentIndex);
  const ActiveIcon = meta.icon;

  const handleAction = (btn: string, idx: number) => {
    if (idx === 1 || btn.toLowerCase().includes("how it works")) {
      setIsVideoModalOpen(true);
      return;
    }
    if (
      btn.toLowerCase().includes("trainer directory") ||
      btn.includes("ట్రైనర్ డైరెక్టరీ")
    ) {
      navigate(`/${currentMode}/trainer-directory`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isMultiColumnGroups = activeContent.sections.length >= 4;

  return (
    <Section tone="tint" orbs ariaLabel={data.title} mobile={false}>
      <SectionHeader
        eyebrow={data.overline}
        icon={Compass}
        accent={ACCENTS[1]}
        title={data.headline}
        description={data.subtitle}
      />

      <div className="max-w-[1200px] mx-auto">
        <div
          role="tablist"
          aria-label={data.title}
          className="grid grid-cols-4 gap-3 mb-7 p-2 rounded-[16px] bg-white/90 backdrop-blur-md border border-[#E6EBF3] shadow-[0_10px_28px_-14px_rgba(11,29,58,0.12)]"
        >
          {data.tabs.map((tab) => {
            const tabId = tab.id as TabId;
            const tabMeta = TAB_META[tabId];
            const tabAccent = accentAt(tabMeta.accentIndex);
            const TabIcon = tabMeta.icon;
            const isActive = activeTab === tabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tabId)}
                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-[12px] text-left cursor-pointer transition-colors duration-300 ${FOCUS_RING} ${
                  isActive
                    ? "text-white"
                    : "text-[#0B1D3A]/80 hover:bg-[#F8FAFD] hover:text-[#0B1D3A]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="op04ActiveTab"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-[12px]"
                    style={{
                      background:
                        "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
                      boxShadow: "0 12px 24px -10px rgba(11,29,58,0.45)",
                    }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 w-9 h-9 rounded-[10px] inline-flex items-center justify-center shrink-0"
                  style={{
                    background: isActive
                      ? accentGradient(tabAccent)
                      : tabAccent.soft,
                    color: isActive ? "#FFFFFF" : tabAccent.ink,
                  }}
                >
                  <TabIcon size={17} strokeWidth={2.2} />
                </span>
                <span className="relative z-10 text-[14px] font-bold leading-snug">
                  {tab.title}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
            className={`${CARD_BASE} overflow-hidden p-8 lg:p-10`}
          >
            <AccentHairline accent={activeAccent} />
            <HoverGlow accent={activeAccent} />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(310px,0.75fr)] gap-8 lg:gap-10 items-start">
              <div className="flex flex-col">
                <div className="flex items-start gap-4 pb-6 mb-6 border-b border-[#E6EBF3]">
                  <IconBadge
                    icon={ActiveIcon}
                    accent={activeAccent}
                    size="md"
                    interactive={false}
                  />
                  <div className="min-w-0">
                    <span
                      className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: activeAccent.ink }}
                    >
                      {data.tabs.find((t) => t.id === activeTab)?.title}
                    </span>
                    <h3 className="text-[24px] lg:text-[28px] font-black text-[#0B1D3A] leading-[1.18] tracking-[-0.015em]">
                      {activeContent.title}
                    </h3>
                    <p className="text-[15.5px] text-[#475569] font-medium leading-[1.65] mt-2.5">
                      {activeContent.desc}
                    </p>
                  </div>
                </div>

                {isMultiColumnGroups ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-6">
                    {activeContent.sections.map((sec, idx) => (
                      <div
                        key={idx}
                        className="pl-3.5 border-l-2"
                        style={{ borderColor: activeAccent.to }}
                      >
                        <h4
                          className="text-[12px] font-bold uppercase tracking-[0.14em] mb-2.5"
                          style={{ color: activeAccent.ink }}
                        >
                          {sec.heading}
                        </h4>
                        <ul className="flex flex-col gap-1.5">
                          {sec.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-[14px] font-medium text-[#334155] leading-snug"
                            >
                              <CheckCircle2
                                size={14}
                                strokeWidth={2.4}
                                className="shrink-0 mt-0.5"
                                style={{ color: activeAccent.to }}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {activeContent.sections.map((sec, idx) => {
                      const isShortTagList =
                        sec.items.length >= 5 &&
                        sec.items.every((it) => !it.includes(":"));
                      return (
                        <div key={idx}>
                          <h4
                            className="text-[12px] font-bold uppercase tracking-[0.16em] mb-3 flex items-center gap-2"
                            style={{ color: activeAccent.ink }}
                          >
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ background: activeAccent.to }}
                            />
                            {sec.heading}
                          </h4>
                          {isShortTagList ? (
                            <div className="flex flex-wrap gap-2">
                              {sec.items.map((item, i) => (
                                <Chip key={i} accent={activeAccent}>
                                  {item}
                                </Chip>
                              ))}
                            </div>
                          ) : (
                            <ul className="flex flex-col gap-2.5">
                              {sec.items.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-[14.5px] font-medium leading-snug"
                                >
                                  <CheckCircle2
                                    size={16}
                                    strokeWidth={2.4}
                                    className="shrink-0 mt-0.5"
                                    style={{ color: activeAccent.to }}
                                  />
                                  <span>{renderFormattedItem(item)}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeContent.journey && (
                  <div className="mt-7 pt-6 border-t border-[#E6EBF3]">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B] mb-3">
                      {data.journeyLabel}
                    </span>
                    <FlowStrip
                      steps={splitFlow(activeContent.journey)}
                      highlight={splitFlow(activeContent.journey).slice(-1)[0]}
                      className="justify-start"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-5">
                {activeContent.evaluateBasedOn && (
                  <div className="rounded-[14px] bg-[#F8FAFD] border border-[#E6EBF3] p-5">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B] mb-3">
                      {data.evaluateLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeContent.evaluateBasedOn
                        .split(" · ")
                        .map((tag, i) => (
                          <Chip key={i} accent={accentAt(i + 1)}>
                            {tag}
                          </Chip>
                        ))}
                    </div>
                  </div>
                )}

                <div
                  className="rounded-[16px] p-6 lg:p-7 text-white relative overflow-hidden flex flex-col justify-between min-h-[220px]"
                  style={{
                    background:
                      "radial-gradient(circle at 85% 15%, rgba(201,154,46,0.22), transparent 55%), linear-gradient(150deg, #16316A 0%, #0B1D3A 55%, #071A49 100%)",
                  }}
                >
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E4C46A] mb-4">
                    <Sparkles size={13} strokeWidth={2.4} />
                    <span>{data.title}</span>
                  </div>
                  <p className="text-[17px] font-semibold text-white/95 leading-[1.55] mb-7">
                    “{activeContent.footerText}”
                  </p>
                  <div className="flex flex-col gap-2.5 mt-auto">
                    {activeContent.buttons.map((btn, idx) =>
                      idx === 0 ? (
                        <PrimaryButton
                          key={idx}
                          variant="gold"
                          full
                          onClick={() => handleAction(btn, idx)}
                        >
                          {btn}
                        </PrimaryButton>
                      ) : (
                        <SecondaryButton
                          key={idx}
                          dark
                          full
                          icon={PlayCircle}
                          onClick={() => handleAction(btn, idx)}
                        >
                          {btn}
                        </SecondaryButton>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </Section>
  );
}
