import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  MousePointerClick,
  User,
  Calendar,
  Video,
  MessageCircle,
  CheckCircle,
  Lightbulb,
} from "lucide-react";
import { data } from "../data";
import {
  ACCENTS,
  FOCUS_RING,
  FlowStrip,
  IconBadge,
  Reveal,
  Section,
  SectionHeader,
  accentAt,
} from "../../ui";

const ICONS = [
  MousePointerClick,
  User,
  Calendar,
  Video,
  MessageCircle,
  CheckCircle,
];

export default function Desktop() {
  const s = data.howItWorks;
  const reduce = useReducedMotion();
  const [cycleIdx, setCycleIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const flowSteps = s.coreFlow
    .split("→")
    .map((x) => x.trim())
    .filter(Boolean);

  useEffect(() => {
    if (reduce || hoveredIdx !== null) return;
    const id = window.setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % s.steps.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [hoveredIdx, reduce, s.steps.length]);

  const activeIdx = hoveredIdx ?? cycleIdx;
  const progressPct = (activeIdx / (s.steps.length - 1)) * 100;

  return (
    <Section tone="soft" ariaLabel="How it works" className="!overflow-visible">
      <SectionHeader
        eyebrow="How It Works"
        icon={Lightbulb}
        accent={ACCENTS[7]}
        title={s.title}
      />

      <div className="relative mt-16 mb-16 max-w-[1140px] mx-auto overflow-visible">
        <div
          aria-hidden="true"
          className="absolute top-[28px] left-[8%] right-[8%] h-[2px] bg-[#E2E8F0] z-0 overflow-hidden rounded-full"
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #0B1D3A, #C99A2E, #E4C46A)",
            }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
          />
        </div>

        <ol className="relative z-20 grid grid-cols-6 gap-2 items-start overflow-visible">
          {s.steps.map((step, i) => {
            const a = accentAt(i);
            const isHovered = hoveredIdx === i;
            const isCurrent = activeIdx === i;
            const isPast = i < activeIdx;
            const cardAlignClass =
              i === 0
                ? "left-0"
                : i === 1
                  ? "-left-6"
                  : i === s.steps.length - 1
                    ? "right-0"
                    : i === s.steps.length - 2
                      ? "-right-6"
                      : "left-1/2 -translate-x-1/2";
            const notchPosClass =
              i === 0
                ? "left-[72px]"
                : i === 1
                  ? "left-[96px]"
                  : i === s.steps.length - 1
                    ? "right-[72px]"
                    : i === s.steps.length - 2
                      ? "right-[96px]"
                      : "left-1/2 -translate-x-1/2";

            return (
              <li
                key={step.step}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex flex-col items-center px-1.5 overflow-visible"
              >
                <button
                  type="button"
                  onFocus={() => setHoveredIdx(i)}
                  onBlur={() => setHoveredIdx(null)}
                  className={`flex flex-col items-center text-center cursor-pointer w-full rounded-[4px] py-1 transition-transform duration-300 ${FOCUS_RING}`}
                >
                  <div className="relative mb-4">
                    {isCurrent && !reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.38], opacity: [0.55, 0] }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-[12px] border-2 pointer-events-none"
                        style={{ borderColor: a.to }}
                      />
                    )}
                    <div
                      className={`relative transition-transform duration-300 ${
                        isCurrent ? "-translate-y-1.5 scale-105" : ""
                      }`}
                    >
                      <IconBadge
                        icon={ICONS[i]}
                        accent={isCurrent || isPast ? a : ACCENTS[0]}
                        size="md"
                        interactive={false}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-black z-20 transition-all duration-300 ${
                        isCurrent
                          ? "bg-[#C99A2E] border-[#C99A2E] text-[#0B1D3A] scale-110 shadow-[0_6px_14px_rgba(201,154,46,0.45)]"
                          : "bg-white border-[#E6EBF3] text-[#0B1D3A] shadow-xs"
                      }`}
                    >
                      {step.step}
                    </span>
                  </div>

                  <h3
                    className={`text-[15px] font-bold leading-snug text-center transition-colors duration-300 ${
                      isCurrent ? "text-[#0B1D3A]" : "text-[#475569]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <span
                    className={`mt-2 h-[2px] rounded-full transition-all duration-300 ${
                      isCurrent ? "w-8 bg-[#C99A2E]" : "w-0 bg-transparent"
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute top-full pt-3 z-50 w-[332px] max-w-[88vw] ${cardAlignClass}`}
                    >
                      <div className="relative bg-white rounded-[12px] border border-[#DCE5F2] border-t-[2px] border-t-[#C99A2E] shadow-[0_24px_56px_-12px_rgba(11,29,58,0.24),0_6px_16px_-4px_rgba(11,29,58,0.08)] text-left whitespace-normal break-words overflow-visible">
                        <span
                          aria-hidden="true"
                          className={`absolute -top-[7px] w-3 h-3 rotate-45 bg-[#F8FAFD] border-l-[2px] border-t-[2px] border-[#C99A2E] ${notchPosClass}`}
                        />
                        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#F8FAFD] border-b border-[#E6ECF5] rounded-t-[10px]">
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#8A5A00]">
                            Step {step.step}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[10px] font-bold text-[#0B1D3A]/70 tabular-nums">
                            {step.step} / 0{s.steps.length}
                          </span>
                        </div>
                        <div className="p-4">
                          <h4 className="text-[16px] font-extrabold text-[#0B1D3A] leading-snug mb-1.5">
                            {step.title}
                          </h4>
                          <p className="text-[13.5px] text-[#475569] font-medium leading-[1.65]">
                            {step.desc}
                          </p>
                        </div>
                        <div className="px-4 py-2.5 bg-[#FBF5E7]/50 border-t border-[#E6ECF5] rounded-b-[11px] flex items-center gap-1.5">
                          {s.steps.map((dot, dIdx) => (
                            <span
                              key={dot.step}
                              className={`h-1 rounded-full transition-all duration-300 ${
                                dIdx === i
                                  ? "w-5 bg-[#C99A2E]"
                                  : dIdx < i
                                    ? "w-2 bg-[#0B1D3A]/40"
                                    : "w-2 bg-[#CBD5E1]"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>

      <Reveal delay={0.3}>
        <FlowStrip steps={flowSteps} />
      </Reveal>
    </Section>
  );
}
