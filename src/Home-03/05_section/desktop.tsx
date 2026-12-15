import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import { ClosingQaIllustrationSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  Eyebrow,
  GlassButton,
  GoldButton,
  GoldText,
  GoldUnderline,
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
      className="w-full pt-16 lg:pt-22 pb-0 text-white relative overflow-hidden font-['Outfit']"
      style={{ background: BG_NAVY }}
    >
      <AmbientBackdrop dark grid arcs />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-10 items-end">
        {/* Left Copy */}
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="self-center pb-14 lg:pb-20"
        >
          <Eyebrow dark telugu={language === "te"}>
            {data.eyebrow}
          </Eyebrow>

          <motion.h2
            variants={reveal}
            className={`font-extrabold text-white tracking-[-0.04em] ${
              language === "te"
                ? "text-[2.1rem] lg:text-[2.95rem] leading-[1.32]"
                : "text-[2.45rem] lg:text-[3.4rem] leading-[1.08]"
            }`}
          >
            {data.headlineLead}
            <span className="relative inline-block">
              <GoldText light>{data.headlineAccent}</GoldText>
              <GoldUnderline width="60%" />
            </span>
          </motion.h2>

          <motion.p
            variants={reveal}
            className="text-[18px] lg:text-[20px] font-medium text-white/75 leading-[1.68] max-w-[500px] mt-5"
          >
            {data.subtitle}
          </motion.p>

          <motion.div variants={reveal} className="flex flex-wrap items-center gap-4 mt-8">
            <GoldButton href={FARE_LINKS.quiz}>{data.ctaLabel}</GoldButton>
            <GlassButton
              dark
              onClick={() => onOpenPlan("professionals")}
              icon={<EventNoteRoundedIcon sx={{ fontSize: 16 }} />}
            >
              {data.planCtaLabel}
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Right Interactive Q&A Illustration */}
        <div className="relative pt-28">
          {/* Scenario Switcher Pills */}
          <div className="absolute top-0 right-0 flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/15 rounded-full p-1 z-20">
            {data.exchanges.map((ex, idx) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => setQaIdx(idx)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                  qaIdx === idx
                    ? "bg-[#E4C46A] text-[#0B1D3A]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {ex.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={qaIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[2%] top-6 max-w-[48%] bg-white text-[#0B1D3A] rounded-[14px] rounded-bl-[3px] px-4 py-3 font-bold text-[15.5px] lg:text-[17.5px] leading-snug shadow-[0_14px_32px_rgba(7,26,73,0.4)] z-10"
              >
                {activeQa.questionBubble}
              </motion.div>

              <motion.div
                animate={reduce ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 6, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[1%] top-16 max-w-[49%] bg-[#E4C46A] text-[#0B1D3A] rounded-[14px] rounded-br-[3px] px-4 py-3 font-extrabold text-[15.5px] lg:text-[17.5px] leading-snug shadow-[0_14px_32px_rgba(7,26,73,0.4)] z-10 flex items-start gap-2"
              >
                <VerifiedRoundedIcon
                  sx={{ fontSize: 20, color: "#0B1D3A", marginTop: "2px" }}
                />
                <span>{activeQa.answerBubble}</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          <ClosingQaIllustrationSvg className="w-full h-auto block" />
        </div>
      </div>
    </section>
  );
}
