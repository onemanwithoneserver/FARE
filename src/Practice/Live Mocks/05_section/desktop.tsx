import { useState } from "react";
import { motion } from "motion/react";
import {
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Compass,
  Crown,
  Handshake,
  Headphones,
  TrendingUp,
  Users,
} from "lucide-react";
import { data } from "../data";
import {
  ACCENTS,
  AccentHairline,
  CARD_BASE,
  CARD_HOVER,
  HoverGlow,
  Section,
  SectionHeader,
  VIEWPORT,
  accentAt,
  fadeScale,
  staggerContainer,
} from "../../ui";

const CATEGORY_ICONS = [
  TrendingUp,
  Headphones,
  Handshake,
  Users,
  Crown,
  Briefcase,
];

export default function Desktop() {
  const s = data.browseScenarios;
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());

  const toggleExpand = (idx: number) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <Section tone="white" ariaLabel="Browse Scenarios">
      <SectionHeader
        eyebrow="Mock Scenarios"
        icon={Compass}
        accent={ACCENTS[8]}
        title={s.title}
        description={s.description}
      />

      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
      >
        {s.categories.map((cat, index) => {
          const a = accentAt(index);
          const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
          const isExpanded = expandedCards.has(index);
          const visibleItems = isExpanded ? cat.items : cat.items.slice(0, 5);
          const hiddenCount = cat.items.length - 5;

          return (
            <motion.div
              key={cat.title}
              variants={fadeScale}
              className={`${CARD_BASE} ${CARD_HOVER} p-6 flex flex-col relative overflow-hidden group`}
            >
              <AccentHairline accent={a} />
              <HoverGlow accent={a} />

              <div className="flex items-center justify-between gap-3 mb-5 border-b border-[#E6EBF3] pb-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0 shadow-sm text-white"
                    style={{
                      background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                    }}
                  >
                    <Icon size={16} strokeWidth={2.4} />
                  </div>
                  <h3 className="text-[16px] font-bold leading-tight text-[#0B1D3A] truncate">
                    {cat.title}
                  </h3>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 tabular-nums"
                  style={{ backgroundColor: a.soft, color: a.ink }}
                >
                  {cat.items.length}
                </span>
              </div>

              <ul className="space-y-3">
                {visibleItems.map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 mt-0.5"
                      style={{ color: a.to }}
                    />
                    <span className="text-[13.5px] text-[#475569] font-medium leading-snug">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {hiddenCount > 0 && (
                <div className="mt-5 pt-3 border-t border-[#E6EBF3]/60">
                  <button
                    type="button"
                    onClick={() => toggleExpand(index)}
                    className="text-[13px] font-bold transition-colors flex items-center justify-between w-full cursor-pointer hover:text-[#0B1D3A]"
                    style={{ color: a.to }}
                  >
                    <span>
                      {isExpanded ? "Show less" : `+${hiddenCount} more items`}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
