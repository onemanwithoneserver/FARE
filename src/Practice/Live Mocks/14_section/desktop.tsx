import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Search,
  Compass,
  Users,
  UserCheck,
  Calendar,
  Video,
  Target,
  MessageSquare,
  Repeat,
} from "lucide-react";
import { data } from "../data";
import {
  ACCENTS,
  FOCUS_RING,
  IconBadge,
  Section,
  SectionHeader,
  accentAt,
} from "../../ui";

const ICONS = [
  Search,
  Compass,
  Users,
  UserCheck,
  Calendar,
  Video,
  Target,
  MessageSquare,
  Repeat,
];

const JOURNEY_DETAILS = [
  "Explore real-world sales, customer, CP, and leadership scenarios tailored to real estate.",
  "Inspect the customer situation, your role, the expert role, and core practice objectives.",
  "Discover practising industry professionals who run live mocks for that specific scenario.",
  "Compare experience, real estate segments, languages, availability, and transparent session pricing.",
  "Pick a focused 30, 45, or 60-minute live practice slot that fits your schedule.",
  "Receive instant calendar details and join your expert online via Google Meet.",
  "Respond to real objections and customer pushback live while the expert plays the stakeholder.",
  "Receive structured, practical feedback on communication, pitch clarity, and next improvements.",
  "Repeat the scenario or explore harder situations until your delivery feels effortless.",
];

export default function Desktop() {
  const s = data.learnerJourney;
  const reduce = useReducedMotion();
  const [cycleIdx, setCycleIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (reduce || hoveredIdx !== null) return;
    const id = window.setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % s.steps.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [hoveredIdx, reduce, s.steps.length]);

  const activeIdx = hoveredIdx ?? cycleIdx;
  const progressPct = (activeIdx / (s.steps.length - 1)) * 100;

  return (
    <Section tone="soft" ariaLabel="Learner Journey" className="!overflow-visible">
      <SectionHeader
        eyebrow="The Journey"
        icon={Compass}
        accent={ACCENTS[2]}
        title={s.title}
      />

      <div className="relative max-w-[1240px] mx-auto mt-16 mb-14 overflow-visible">
        <div
          aria-hidden="true"
          className="absolute top-[28px] left-[4%] right-[4%] h-[2px] bg-[#E2E8F0] rounded-full overflow-hidden"
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #0B1D3A, #C99A2E, #E4C46A)",
            }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: "spring", stiffness: 240, damping: 28 }}
          />
        </div>

        <ol className="relative z-20 grid grid-cols-9 gap-1.5 overflow-visible">
          {s.steps.map((step, i) => {
            const a = accentAt(i);
            const Icon = ICONS[i % ICONS.length];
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
                ? "left-[48px]"
                : i === 1
                  ? "left-[72px]"
                  : i === s.steps.length - 1
                    ? "right-[48px]"
                    : i === s.steps.length - 2
                      ? "right-[72px]"
                      : "left-1/2 -translate-x-1/2";

            return (
              <li
                key={step.step}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative flex flex-col items-center px-1 overflow-visible"
              >
                <button
                  type="button"
                  onFocus={() => setHoveredIdx(i)}
                  onBlur={() => setHoveredIdx(null)}
                  className={`flex flex-col items-center text-center cursor-pointer w-full rounded-[4px] py-1 ${FOCUS_RING}`}
                >
                  <div className="relative mb-4 bg-white p-1 rounded-full">
                    {isCurrent && !reduce && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.35], opacity: [0.55, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        className="absolute inset-0 rounded-full border-2 pointer-events-none"
                        style={{ borderColor: a.to }}
                      />
                    )}
                    <div
                      className={`relative transition-transform duration-300 ${
                        isCurrent ? "-translate-y-1.5 scale-105" : ""
                      }`}
                    >
                      <IconBadge
                        icon={Icon}
                        accent={isCurrent || isPast ? a : ACCENTS[0]}
                        size="md"
                        interactive={false}
                      />
                    </div>
                    <span
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center border border-white transition-colors duration-300 ${
                        isCurrent
                          ? "bg-[#C99A2E] text-[#0B1D3A]"
                          : "bg-[#0B1D3A] text-white"
                      }`}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3
                    className={`text-[11px] font-bold tracking-widest uppercase mb-1 transition-colors ${
                      isCurrent ? "text-[#8A5A00]" : "text-[#0B1D3A]/50"
                    }`}
                  >
                    {step.step}
                  </h3>
                  <p
                    className={`text-[13.5px] font-bold leading-snug text-center transition-colors ${
                      isCurrent ? "text-[#0B1D3A]" : "text-[#475569]"
                    }`}
                  >
                    {step.label}
                  </p>
                </button>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute top-full pt-3 z-50 w-[316px] max-w-[88vw] ${cardAlignClass}`}
                    >
                      <div className="relative bg-white rounded-[12px] border border-[#DCE5F2] border-t-[2px] border-t-[#C99A2E] shadow-[0_24px_56px_-12px_rgba(11,29,58,0.24),0_6px_16px_-4px_rgba(11,29,58,0.08)] text-left whitespace-normal break-words overflow-visible">
                        <span
                          aria-hidden="true"
                          className={`absolute -top-[7px] w-3 h-3 rotate-45 bg-[#F8FAFD] border-l-[2px] border-t-[2px] border-[#C99A2E] ${notchPosClass}`}
                        />
                        <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#F8FAFD] border-b border-[#E6ECF5] rounded-t-[10px]">
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#8A5A00]">
                            {step.step}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[10px] font-bold text-[#0B1D3A]/70 tabular-nums">
                            0{i + 1} / 0{s.steps.length}
                          </span>
                        </div>
                        <div className="p-4">
                          <h4 className="text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug mb-1.5">
                            {step.label}
                          </h4>
                          <p className="text-[13.5px] text-[#475569] font-medium leading-[1.6]">
                            {JOURNEY_DETAILS[i]}
                          </p>
                        </div>
                        <div className="px-4 py-2.5 bg-[#FBF5E7]/50 border-t border-[#E6ECF5] rounded-b-[11px] flex items-center gap-1">
                          {s.steps.map((dot, dIdx) => (
                            <span
                              key={dot.step}
                              className={`h-1 rounded-full transition-all duration-300 ${
                                dIdx === i
                                  ? "w-4 bg-[#C99A2E]"
                                  : dIdx < i
                                    ? "w-1.5 bg-[#0B1D3A]/40"
                                    : "w-1.5 bg-[#CBD5E1]"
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
    </Section>
  );
}
