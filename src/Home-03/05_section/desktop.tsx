import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import { ClosingQaIllustrationSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  Eyebrow,
  GlassButton,
  GoldBar,
  GoldButton,
  GoldText,
  MessageBubble,
} from "../common/primitives";
import { BG_NAVY, IN_VIEW, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

interface DesktopProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Desktop({ onOpenPlan }: DesktopProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [qaIdx, setQaIdx] = useState(0);
  const activeQa = data.exchanges[qaIdx] || data.exchanges[0];

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full pt-14 lg:pt-18 pb-0 text-white relative overflow-hidden font-['Outfit']"
      style={{ background: BG_NAVY }}
    >
      <AmbientBackdrop dark grid arcs />

      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 xl:gap-14 items-end">
        {/* Left Heading + CTA Column (No Subtitle) */}
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="self-center pb-14 lg:pb-18"
        >
          <div className="mb-4">
            <Eyebrow
              dark
              icon={<QuestionAnswerRoundedIcon sx={{ fontSize: 13 }} />}
              telugu={language === "te"}
            >
              {data.eyebrow}
            </Eyebrow>
          </div>

          <motion.h2
            variants={reveal}
            className={`font-black text-white tracking-[-0.03em] ${
              language === "te"
                ? "text-[2.05rem] lg:text-[2.75rem] leading-[1.3]"
                : "text-[2.35rem] lg:text-[3.15rem] leading-[1.1]"
            } mb-4`}
          >
            {data.headlineLead}
            <GoldText light>{data.headlineAccent}</GoldText>
          </motion.h2>

          <GoldBar center={false} />

          <motion.div variants={reveal} className="flex flex-wrap items-center gap-4 mt-8">
            <GoldButton href={FARE_LINKS.quiz}>{data.ctaLabel}</GoldButton>
            <GlassButton
              dark
              onClick={() => onOpenPlan("professionals")}
              icon={<EventNoteRoundedIcon sx={{ fontSize: 15 }} />}
            >
              {data.planCtaLabel}
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Right Interactive Q&A Stage with True Downward-Pointing Message Shapes */}
        <div className="flex flex-col">
          {/* Scenario Switcher Pills */}
          <div className="flex justify-end mb-4">
            <div className="inline-flex items-center gap-1 bg-white/[0.08] backdrop-blur-md border border-white/15 rounded-full p-1">
              {data.exchanges.map((ex, idx) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => setQaIdx(idx)}
                  className={`relative px-3.5 py-1 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                    qaIdx === idx
                      ? "text-[#0B1D3A]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {qaIdx === idx && (
                    <motion.span
                      layoutId="h3-qa-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#E4C46A]"
                    />
                  )}
                  <span className="relative z-10">{ex.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Non-overlapping 2-Column Speech Bubbles Aligned Above Each Speaker */}
          <AnimatePresence mode="wait">
            <motion.div
              key={qaIdx}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 items-start mb-3 px-2"
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <MessageBubble
                  variant="customer"
                  tail="down-left"
                  speaker={language === "te" ? "Customer ప్రశ్న" : "Customer"}
                >
                  {activeQa.questionBubble}
                </MessageBubble>
              </motion.div>

              <motion.div
                animate={reduce ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 5.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
                className="mt-5"
              >
                <MessageBubble
                  variant="agent"
                  tail="down-right"
                  speaker={language === "te" ? "FARE-Trained సమాధానం" : "Your Answer"}
                  icon={<VerifiedRoundedIcon sx={{ fontSize: 18, color: "#0B1D3A" }} />}
                >
                  {activeQa.answerBubble}
                </MessageBubble>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <ClosingQaIllustrationSvg className="w-full max-w-[520px] mx-auto h-auto block" />
        </div>
      </div>
    </section>
  );
}
