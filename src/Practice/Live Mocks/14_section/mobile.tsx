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
import { ACCENTS, IconBadge, Section, SectionHeader, accentAt } from "../../ui";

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

export default function Mobile() {
  const s = data.learnerJourney;
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % s.steps.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [paused, reduce, s.steps.length]);

  const activeStep = s.steps[activeIdx];
  const activeAccent = accentAt(activeIdx);

  return (
    <Section tone="soft" mobile ariaLabel="Learner Journey">
      <SectionHeader
        mobile
        eyebrow="The Journey"
        icon={Compass}
        accent={ACCENTS[2]}
        title={s.title}
      />

      <div className="grid grid-cols-3 gap-2 mb-4">
        {s.steps.map((step, i) => {
          const a = accentAt(i);
          const Icon = ICONS[i % ICONS.length];
          const isCurrent = activeIdx === i;
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => {
                setActiveIdx(i);
                setPaused(true);
              }}
              className={`relative flex flex-col items-center text-center p-2.5 rounded-[4px] border transition-all duration-200 cursor-pointer ${
                isCurrent
                  ? "bg-white border-[#C99A2E] shadow-[0_10px_24px_-8px_rgba(201,154,46,0.3)]"
                  : "bg-white/75 border-[#DCE5F2]"
              }`}
            >
              <div className="relative mb-1.5">
                <IconBadge
                  icon={Icon}
                  accent={isCurrent ? a : ACCENTS[0]}
                  size="xs"
                  interactive={false}
                />
                <span
                  className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center ${
                    isCurrent
                      ? "bg-[#C99A2E] text-[#0B1D3A]"
                      : "bg-[#0B1D3A] text-white"
                  }`}
                >
                  {i + 1}
                </span>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-[#64748B]">
                {step.step}
              </span>
              <span className="text-[11px] font-bold text-[#0B1D3A] leading-tight mt-0.5">
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-[12px] border border-[#DCE5F2] border-t-[2px] border-t-[#C99A2E] shadow-[0_14px_32px_-10px_rgba(11,29,58,0.14)] overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 px-4 py-2 bg-[#F8FAFD] border-b border-[#E6ECF5]">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8A5A00]">
              {activeStep.step}
            </span>
            <span
              className="px-2 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[10px] font-bold text-[#0B1D3A]/70 tabular-nums"
              style={{ borderLeftColor: activeAccent.to, borderLeftWidth: 2 }}
            >
              0{activeIdx + 1} / 0{s.steps.length}
            </span>
          </div>
          <div className="p-4">
            <h3 className="text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug mb-1">
              {activeStep.label}
            </h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed font-medium">
              {JOURNEY_DETAILS[activeIdx]}
            </p>
          </div>
          <div className="px-4 py-2 bg-[#FBF5E7]/50 border-t border-[#E6ECF5] flex items-center gap-1">
            {s.steps.map((dot, dIdx) => (
              <span
                key={dot.step}
                className={`h-1 rounded-full transition-all duration-300 ${
                  dIdx === activeIdx
                    ? "w-4 bg-[#C99A2E]"
                    : dIdx < activeIdx
                      ? "w-1.5 bg-[#0B1D3A]/40"
                      : "w-1.5 bg-[#CBD5E1]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
