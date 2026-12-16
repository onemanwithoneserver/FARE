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

export default function Mobile() {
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
    <Section tone="white" mobile ariaLabel="Browse Scenarios">
      <SectionHeader
        mobile
        eyebrow="Mock Scenarios"
        icon={Compass}
        accent={ACCENTS[8]}
        title={s.title}
        description={s.description}
      />

      <motion.div
        variants={staggerContainer(0.05)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="flex flex-col gap-4"
      >
        {s.categories.map((cat, index) => {
          const a = accentAt(index);
          const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length];
          const isExpanded = expandedCards.has(index);
          const visibleItems = isExpanded ? cat.items : cat.items.slice(0, 4);
          const hiddenCount = cat.items.length - 4;

          return (
            <motion.div
              key={cat.title}
              variants={fadeScale}
              className="bg-white rounded-[16px] border border-[#E6EBF3] p-5 relative overflow-hidden flex flex-col"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full"
                style={{
                  background: `linear-gradient(90deg, ${a.from}, ${a.to})`,
                }}
              />

              <div className="flex items-center justify-between gap-2.5 mb-4 border-b border-[#E6EBF3] pb-3 pt-1">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0 shadow-sm text-white"
                    style={{
                      background: `linear-gradient(135deg, ${a.from}, ${a.to})`,
                    }}
                  >
                    <Icon size={14} strokeWidth={2.4} />
                  </div>
                  <h3 className="text-[14.5px] font-bold leading-tight text-[#0B1D3A] truncate">
                    {cat.title}
                  </h3>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 tabular-nums"
                  style={{ backgroundColor: a.soft, color: a.ink }}
                >
                  {cat.items.length}
                </span>
              </div>

              <ul className="space-y-2.5">
                {visibleItems.map((item) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      size={14}
                      className="shrink-0 mt-0.5"
                      style={{ color: a.to }}
                    />
                    <span className="text-[13px] text-[#475569] font-medium leading-snug">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {hiddenCount > 0 && (
                <div className="mt-4 pt-2.5 border-t border-[#E6EBF3]/60">
                  <button
                    type="button"
                    onClick={() => toggleExpand(index)}
                    className="text-[12.5px] font-bold transition-colors flex items-center justify-between w-full cursor-pointer"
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
