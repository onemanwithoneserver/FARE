import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
        <div className="mb-3">
          <Eyebrow
            dark
            mobile
            icon={<QuestionAnswerRoundedIcon sx={{ fontSize: 12 }} />}
            telugu={language === "te"}
          >
            {data.eyebrow}
          </Eyebrow>
        </div>

        <h2
          className={`font-black text-white tracking-[-0.025em] ${
            language === "te"
              ? "text-[1.65rem] leading-[1.34]"
              : "text-[1.9rem] leading-[1.12]"
          } mb-3`}
        >
          {data.headlineLead}
          <GoldText light>{data.headlineAccent}</GoldText>
        </h2>

        <GoldBar center={false} mobile />

        <div className="mt-6 flex flex-col gap-3">
          <GoldButton href={FARE_LINKS.quiz} mobile full>
            {data.ctaLabel}
          </GoldButton>
          <GlassButton
            dark
            mobile
            full
            onClick={() => onOpenPlan("professionals")}
            icon={<EventNoteRoundedIcon sx={{ fontSize: 14 }} />}
          >
            {data.planCtaLabel}
          </GlassButton>
        </div>

        {/* Scenario Switcher */}
        <div className="mt-7 flex justify-center">
          <div className="inline-flex items-center gap-1 bg-white/[0.08] border border-white/15 rounded-full p-1">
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
            className="mt-4 grid grid-cols-2 gap-2.5 items-start"
          >
            <MessageBubble
              variant="customer"
              tail="down-left"
              speaker="Customer"
              compact
            >
              {activeQa.questionBubble}
            </MessageBubble>
            <MessageBubble
              variant="agent"
              tail="down-right"
              speaker="Your Answer"
              compact
              className="mt-4"
              icon={<VerifiedRoundedIcon sx={{ fontSize: 15 }} />}
            >
              {activeQa.answerBubble}
            </MessageBubble>
          </motion.div>
        </AnimatePresence>

        <div className="w-full max-w-[330px] mx-auto mt-3">
          <ClosingQaIllustrationSvg className="w-full h-auto block" />
        </div>
      </div>
    </section>
  );
}
