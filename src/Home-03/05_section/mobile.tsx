import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
import { BG_NAVY } from "../common/tokens";
import { getData } from "./data";

interface MobileProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Mobile({ onOpenPlan }: MobileProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const [qaIdx, setQaIdx] = useState(0);
  const activeQa = data.exchanges[qaIdx] || data.exchanges[0];

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full pt-12 pb-0 px-5 text-white relative overflow-hidden font-['Outfit']"
      style={{ background: BG_NAVY }}
    >
      <AmbientBackdrop dark grid mobile arcs={false} />

      <div className="relative z-10">
        <Eyebrow dark telugu={language === "te"}>
          {data.eyebrow}
        </Eyebrow>

        <h2
          className={`font-extrabold text-white tracking-[-0.03em] ${
            language === "te"
              ? "text-[1.7rem] leading-[1.34]"
              : "text-[1.95rem] leading-[1.12]"
          }`}
        >
          {data.headlineLead}
          <span className="relative inline-block">
            <GoldText light>{data.headlineAccent}</GoldText>
            <GoldUnderline width="60%" />
          </span>
        </h2>

        <p className="text-[15px] font-medium text-white/75 leading-relaxed mt-3.5">
          {data.subtitle}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <GoldButton href={FARE_LINKS.quiz} mobile full>
            {data.ctaLabel}
          </GoldButton>
          <GlassButton
            dark
            mobile
            full
            onClick={() => onOpenPlan("professionals")}
            icon={<EventNoteRoundedIcon sx={{ fontSize: 15 }} />}
          >
            {data.planCtaLabel}
          </GlassButton>
        </div>

        {/* Scenario Switcher */}
        <div className="mt-7 flex justify-center">
          <div className="inline-flex items-center gap-1 bg-white/10 border border-white/15 rounded-full p-1">
            {data.exchanges.map((ex, idx) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => setQaIdx(idx)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                  qaIdx === idx ? "bg-[#E4C46A] text-[#0B1D3A]" : "text-white/80"
                }`}
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={qaIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-4 flex flex-col gap-2.5"
          >
            <div className="self-start max-w-[82%] bg-white text-[#0B1D3A] rounded-[12px] rounded-bl-[3px] px-3.5 py-2.5 font-bold text-[13.5px] leading-snug shadow-md">
              {activeQa.questionBubble}
            </div>
            <div className="self-end max-w-[84%] bg-[#E4C46A] text-[#0B1D3A] rounded-[12px] rounded-br-[3px] px-3.5 py-2.5 font-extrabold text-[13.5px] leading-snug shadow-md flex items-start gap-1.5">
              <VerifiedRoundedIcon sx={{ fontSize: 17, marginTop: "1px" }} />
              <span>{activeQa.answerBubble}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="w-full max-w-[350px] mx-auto mt-3">
          <ClosingQaIllustrationSvg className="w-full h-auto block" />
        </div>
      </div>
    </section>
  );
}
