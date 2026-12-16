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
import RETrainersForm from "../../Components/Forms/Mobile/RETrainersForm";
import {
  ACCENTS,
  AccentHairline,
  CARD_BASE,
  Chip,
  EASE,
  FOCUS_RING,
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

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const safeIdx = activeIdx < data.categories.length ? activeIdx : 0;
  const activeCategory = data.categories[safeIdx];
  const activeAccent = accentAt(safeIdx + 1);
  const ActiveIcon = ICON_MAP[activeCategory.icon] ?? Sparkles;

  return (
    <Section tone="white" ariaLabel={data.title} mobile>
      <SectionHeader
        eyebrow={data.overline}
        icon={Sparkles}
        accent={ACCENTS[2]}
        title={data.headline}
        description={data.subtitle}
        mobile
      />

      <div className="flex flex-col gap-6">
        <div
          role="tablist"
          aria-label={data.title}
          className="grid grid-cols-2 gap-2 p-1.5 rounded-[14px] bg-[#F8FAFD] border border-[#E6EBF3]"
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
                className={`flex items-center gap-2 px-2.5 py-2.5 rounded-[10px] text-left cursor-pointer transition-all duration-200 ${FOCUS_RING} ${
                  isSelected
                    ? "bg-[#0B1D3A] text-white shadow-sm"
                    : "bg-white text-[#0B1D3A]/80 border border-[#E6EBF3]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-6 h-6 rounded-[6px] inline-flex items-center justify-center shrink-0"
                  style={{
                    background: isSelected ? accentGradient(a) : a.soft,
                    color: isSelected ? "#FFFFFF" : a.ink,
                  }}
                >
                  <Icon size={13} strokeWidth={2.2} />
                </span>
                <span className="text-[11.5px] font-bold leading-tight truncate">
                  {cat.title}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={safeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className={`${CARD_BASE} p-5 overflow-hidden`}
          >
            <AccentHairline accent={activeAccent} />

            <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#E6EBF3]">
              <IconBadge
                icon={ActiveIcon}
                accent={activeAccent}
                size="sm"
                interactive={false}
              />
              <h3 className="text-[18px] font-black text-[#0B1D3A] leading-snug">
                {activeCategory.title}
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {activeCategory.subcategories.map((sub, sIdx) => (
                <div key={sIdx}>
                  {sub.label && (
                    <h4
                      className="text-[10.5px] font-bold uppercase tracking-[0.15em] mb-2.5 flex items-center gap-1.5"
                      style={{ color: activeAccent.ink }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: activeAccent.to }}
                      />
                      {sub.label}
                    </h4>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {sub.skills.map((skill, kIdx) => (
                      <Chip key={kIdx} accent={activeAccent} mobile>
                        {skill}
                      </Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div
          className="rounded-[14px] p-6 text-white text-center relative overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 18% 20%, rgba(99,102,241,0.22), transparent 55%), radial-gradient(ellipse at 85% 80%, rgba(201,154,46,0.22), transparent 55%), linear-gradient(150deg, #0D2654 0%, #0B1D3A 55%, #071A49 100%)",
          }}
        >
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E4C46A] mb-2">
            <Sparkles size={12} strokeWidth={2.4} />
            <span>{data.footerLine1}</span>
          </span>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65 mb-3">
            {data.footerLine2}
          </p>
          <p className="text-[15px] font-semibold text-white/95 leading-relaxed mb-5">
            {data.footerCta}
          </p>
          <PrimaryButton
            variant="gold"
            mobile
            full
            onClick={() => setIsModalOpen(true)}
          >
            {data.title}
          </PrimaryButton>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {isModalOpen && <RETrainersForm />}
      </Modal>
    </Section>
  );
}
