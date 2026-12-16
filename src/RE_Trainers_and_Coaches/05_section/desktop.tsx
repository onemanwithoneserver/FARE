import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  TrendingUp,
  MessageCircle,
  Monitor,
  Shield,
  Heart,
  Megaphone,
  Database,
  Settings,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { getData } from "./data";
import Modal from "../../Components/Forms/Modal";
import RETrainersForm from "../../Components/Forms/Desktop/RETrainersForm";
import {
  ACCENTS,
  AccentHairline,
  CARD_BASE,
  Chip,
  EASE,
  FOCUS_RING,
  HoverGlow,
  IconBadge,
  PrimaryButton,
  Section,
  SectionHeader,
  accentAt,
  accentGradient,
} from "../../Practice/ui";

const ICON_MAP: Record<string, LucideIcon> = {
  TrendingUp,
  MessageCircle,
  Monitor,
  Shield,
  Heart,
  Megaphone,
  Database,
  Settings,
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const safeIdx = activeIdx < data.categories.length ? activeIdx : 0;
  const activeCategory = data.categories[safeIdx];
  const activeAccent = accentAt(safeIdx + 1);
  const ActiveIcon = ICON_MAP[activeCategory.icon] ?? Sparkles;

  return (
    <Section tone="white" ariaLabel={data.title} mobile={false}>
      <SectionHeader
        eyebrow={data.overline}
        icon={Sparkles}
        accent={ACCENTS[2]}
        title={data.headline}
        description={data.subtitle}
      />

      <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6 items-start">
          <div
            role="tablist"
            aria-label={data.title}
            className="flex flex-col gap-1.5 p-2 rounded-[16px] bg-[#F8FAFD] border border-[#E6EBF3]"
          >
            {data.categories.map((cat, idx) => {
              const Icon = ICON_MAP[cat.icon] ?? Sparkles;
              const a = accentAt(idx + 1);
              const isSelected = safeIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative flex items-center gap-3 px-3.5 py-3 rounded-[12px] text-left cursor-pointer transition-colors duration-200 ${FOCUS_RING} ${
                    isSelected
                      ? "text-white"
                      : "text-[#0B1D3A]/80 hover:bg-white hover:text-[#0B1D3A]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="trainers05ActiveCat"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-[12px]"
                      style={{
                        background:
                          "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
                        boxShadow: "0 10px 22px -10px rgba(11,29,58,0.45)",
                      }}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-8 h-8 rounded-[8px] inline-flex items-center justify-center shrink-0"
                    style={{
                      background: isSelected ? accentGradient(a) : a.soft,
                      color: isSelected ? "#FFFFFF" : a.ink,
                    }}
                  >
                    <Icon size={15} strokeWidth={2.2} />
                  </span>
                  <span className="relative z-10 text-[14px] font-bold leading-snug">
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={safeIdx}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={`${CARD_BASE} p-8 lg:p-9 overflow-hidden min-h-[380px] flex flex-col justify-between`}
            >
              <AccentHairline accent={activeAccent} />
              <HoverGlow accent={activeAccent} />

              <div className="relative z-10">
                <div className="flex items-center gap-4 pb-6 mb-6 border-b border-[#E6EBF3]">
                  <IconBadge
                    icon={ActiveIcon}
                    accent={activeAccent}
                    size="md"
                    interactive={false}
                  />
                  <div>
                    <span
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] mb-1"
                      style={{ color: activeAccent.ink }}
                    >
                      {data.overline}
                    </span>
                    <h3 className="text-[24px] lg:text-[28px] font-black text-[#0B1D3A] leading-tight">
                      {activeCategory.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {activeCategory.subcategories.map((sub, sIdx) => (
                    <div key={sIdx}>
                      {sub.label && (
                        <h4
                          className="text-[11.5px] font-bold uppercase tracking-[0.16em] mb-3 flex items-center gap-2"
                          style={{ color: activeAccent.ink }}
                        >
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ background: activeAccent.to }}
                          />
                          {sub.label}
                        </h4>
                      )}
                      <div className="flex flex-wrap gap-2.5">
                        {sub.skills.map((skill, kIdx) => (
                          <Chip key={kIdx} accent={activeAccent}>
                            {skill}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          className="rounded-[16px] p-8 lg:p-10 text-white text-center relative overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 18% 20%, rgba(99,102,241,0.22), transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(201,154,46,0.22), transparent 55%), linear-gradient(150deg, #0D2654 0%, #0B1D3A 55%, #071A49 100%)",
          }}
        >
          <div className="relative z-10 max-w-[780px] mx-auto flex flex-col items-center">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E4C46A] mb-3">
              <Sparkles size={13} strokeWidth={2.4} />
              <span>{data.footerLine1}</span>
            </span>
            <p className="text-[14px] font-bold uppercase tracking-[0.16em] text-white/65 mb-4">
              {data.footerLine2}
            </p>
            <h3 className="text-[20px] lg:text-[23px] font-bold text-white leading-relaxed mb-7">
              {data.footerCta}
            </h3>
            <PrimaryButton
              variant="gold"
              onClick={() => setIsModalOpen(true)}
            >
              {data.title}
            </PrimaryButton>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {isModalOpen && <RETrainersForm />}
      </Modal>
    </Section>
  );
}
