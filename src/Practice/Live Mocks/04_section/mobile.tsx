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

export default function Mobile() {
  const s = data.howItWorks;
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const flowSteps = s.coreFlow
    .split("→")
    .map((x) => x.trim())
    .filter(Boolean);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % s.steps.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused, reduce, s.steps.length]);

  const activeStep = s.steps[activeIdx];
  const activeAccent = accentAt(activeIdx);

  return (
    <Section tone="soft" mobile ariaLabel="How it works">
      <SectionHeader
        mobile
        eyebrow="How It Works"
        icon={Lightbulb}
        accent={ACCENTS[7]}
        title={s.title}
      />

      <div className="grid grid-cols-3 gap-2 mb-4">
        {s.steps.map((step, i) => {
          const a = accentAt(i);
          const isCurrent = activeIdx === i;
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => {
                setActiveIdx(i);
                setPaused(true);
              }}
              className={`relative flex flex-col items-center text-center p-3 rounded-[4px] border transition-all duration-200 cursor-pointer ${
                isCurrent
                  ? "bg-white border-[#C99A2E] shadow-[0_10px_24px_-8px_rgba(201,154,46,0.3)]"
                  : "bg-white/75 border-[#DCE5F2]"
              }`}
            >
              <div className="relative mb-2">
                <IconBadge
                  icon={ICONS[i]}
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
                  {step.step}
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#0B1D3A] leading-tight">
                {step.title}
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
          className="bg-white rounded-[12px] border border-[#DCE5F2] border-t-[2px] border-t-[#C99A2E] shadow-[0_14px_32px_-10px_rgba(11,29,58,0.14)] overflow-hidden mb-8"
        >
          <div className="flex items-center justify-between gap-2 px-4 py-2 bg-[#F8FAFD] border-b border-[#E6ECF5]">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8A5A00]">
              Step {activeStep.step}
            </span>
            <span
              className="px-2 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[10px] font-bold text-[#0B1D3A]/70 tabular-nums"
              style={{ borderLeftColor: activeAccent.to, borderLeftWidth: 2 }}
            >
              {activeStep.step} / 0{s.steps.length}
            </span>
          </div>
          <div className="p-4">
            <h3 className="text-[16px] font-extrabold text-[#0B1D3A] leading-snug mb-1">
              {activeStep.title}
            </h3>
            <p className="text-[13.5px] text-[#475569] leading-relaxed font-medium">
              {activeStep.desc}
            </p>
          </div>
          <div className="px-4 py-2 bg-[#FBF5E7]/50 border-t border-[#E6ECF5] flex items-center gap-1.5">
            {s.steps.map((dot, dIdx) => (
              <span
                key={dot.step}
                className={`h-1 rounded-full transition-all duration-300 ${
                  dIdx === activeIdx
                    ? "w-5 bg-[#C99A2E]"
                    : dIdx < activeIdx
                      ? "w-2 bg-[#0B1D3A]/40"
                      : "w-2 bg-[#CBD5E1]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <Reveal delay={0.2}>
        <FlowStrip steps={flowSteps} mobile />
      </Reveal>
    </Section>
  );
}
