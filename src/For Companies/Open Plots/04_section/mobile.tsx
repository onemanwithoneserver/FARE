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

export default function Mobile() {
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

  return (
    <Section tone="tint" orbs ariaLabel={data.title} mobile>
      <SectionHeader
        eyebrow={data.overline}
        icon={Compass}
        accent={ACCENTS[1]}
        title={data.headline}
        description={data.subtitle}
        mobile
      />

      <div
        role="tablist"
        aria-label={data.title}
        className="grid grid-cols-2 gap-2 mb-5 p-1.5 rounded-[14px] bg-white border border-[#E6EBF3] shadow-sm"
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
              className={`flex items-center gap-2 px-3 py-2.5 rounded-[10px] text-left cursor-pointer transition-all duration-200 ${FOCUS_RING} ${
                isActive
                  ? "bg-[#0B1D3A] text-white shadow-sm"
                  : "text-[#0B1D3A]/80 bg-[#F8FAFD]"
              }`}
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center shrink-0"
                style={{
                  background: isActive
                    ? accentGradient(tabAccent)
                    : tabAccent.soft,
                  color: isActive ? "#FFFFFF" : tabAccent.ink,
                }}
              >
                <TabIcon size={14} strokeWidth={2.2} />
              </span>
              <span className="text-[12px] font-bold leading-tight">
                {tab.title}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: EASE }}
          className={`${CARD_BASE} overflow-hidden p-5`}
        >
          <AccentHairline accent={activeAccent} />

          <div className="flex items-start gap-3 pb-4 mb-4 border-b border-[#E6EBF3]">
            <IconBadge
              icon={ActiveIcon}
              accent={activeAccent}
              size="sm"
              interactive={false}
            />
            <div className="min-w-0">
              <span
                className="block text-[10px] font-bold uppercase tracking-[0.14em] mb-1"
                style={{ color: activeAccent.ink }}
              >
                {data.tabs.find((t) => t.id === activeTab)?.title}
              </span>
              <h3 className="text-[20px] font-black text-[#0B1D3A] leading-snug">
                {activeContent.title}
              </h3>
            </div>
          </div>

          <p className="text-[14px] text-[#475569] font-medium leading-relaxed mb-5">
            {activeContent.desc}
          </p>

          <div className="flex flex-col gap-4 mb-5">
            {activeContent.sections.map((sec, idx) => {
              const isShortTagList =
                sec.items.length >= 5 &&
                sec.items.every((it) => !it.includes(":"));
              return (
                <div
                  key={idx}
                  className="pl-3 border-l-2"
                  style={{ borderColor: activeAccent.to }}
                >
                  <h4
                    className="text-[11px] font-bold uppercase tracking-[0.15em] mb-2"
                    style={{ color: activeAccent.ink }}
                  >
                    {sec.heading}
                  </h4>
                  {isShortTagList ? (
                    <div className="flex flex-wrap gap-1.5">
                      {sec.items.map((item, i) => (
                        <Chip key={i} accent={activeAccent} mobile>
                          {item}
                        </Chip>
                      ))}
                    </div>
                  ) : (
                    <ul className="flex flex-col gap-2">
                      {sec.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[13.5px] font-medium leading-snug"
                        >
                          <CheckCircle2
                            size={14}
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

          {activeContent.journey && (
            <div className="pt-4 mb-5 border-t border-[#E6EBF3]">
              <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#64748B] mb-2.5">
                {data.journeyLabel}
              </span>
              <FlowStrip
                steps={splitFlow(activeContent.journey)}
                highlight={splitFlow(activeContent.journey).slice(-1)[0]}
                mobile
                className="justify-start"
              />
            </div>
          )}

          {activeContent.evaluateBasedOn && (
            <div className="pt-4 mb-5 border-t border-[#E6EBF3]">
              <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#64748B] mb-2.5">
                {data.evaluateLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeContent.evaluateBasedOn.split(" · ").map((tag, i) => (
                  <Chip key={i} accent={accentAt(i + 1)} mobile>
                    {tag}
                  </Chip>
                ))}
              </div>
            </div>
          )}

          <div
            className="rounded-[14px] p-5 text-white"
            style={{
              background:
                "radial-gradient(circle at 85% 15%, rgba(201,154,46,0.22), transparent 55%), linear-gradient(150deg, #16316A 0%, #0B1D3A 55%, #071A49 100%)",
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E4C46A] mb-2.5">
              <Sparkles size={12} strokeWidth={2.4} />
              <span>{data.title}</span>
            </div>
            <p className="text-[14.5px] font-semibold text-white/95 leading-snug mb-5">
              “{activeContent.footerText}”
            </p>
            <div className="flex flex-col gap-2">
              {activeContent.buttons.map((btn, idx) =>
                idx === 0 ? (
                  <PrimaryButton
                    key={idx}
                    variant="gold"
                    mobile
                    full
                    onClick={() => handleAction(btn, idx)}
                  >
                    {btn}
                  </PrimaryButton>
                ) : (
                  <SecondaryButton
                    key={idx}
                    dark
                    mobile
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
        </motion.div>
      </AnimatePresence>

      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </Section>
  );
}
