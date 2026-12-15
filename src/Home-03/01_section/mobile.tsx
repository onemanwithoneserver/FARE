import { useState } from "react";
import { motion } from "motion/react";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, scrollToSection, type PlanTabKey } from "../common/types";
import { HeroTowersSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  ConicFrame,
  Eyebrow,
  GlassButton,
  GoldText,
  GoldUnderline,
  NavyButton,
} from "../common/primitives";
import { BG_HERO, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

interface MobileProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Mobile({ onOpenPlan }: MobileProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(
    data.floatingQuiz.correctIndex
  );
  const isCorrect = selectedQuizIdx === data.floatingQuiz.correctIndex;

  return (
    <section
      id="top"
      aria-label={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A] pt-7 pb-0 px-5"
      style={{ background: BG_HERO }}
    >
      <AmbientBackdrop mobile arcs={false} />

      <motion.div
        variants={sequence}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-start text-left"
      >
        <Eyebrow telugu={language === "te"}>{data.eyebrow}</Eyebrow>

        <motion.h1
          variants={reveal}
          className={`font-extrabold text-[#0B1D3A] tracking-[-0.04em] ${
            language === "te"
              ? "text-[1.9rem] leading-[1.36]"
              : "text-[2.3rem] leading-[1.09]"
          }`}
        >
          <span className="block">{data.headlineLines[0]}</span>
          <span className="block mt-0.5">{data.headlineLines[1]}</span>
          <span className="relative block w-fit mt-0.5 pb-1">
            <GoldText>{data.headlineLines[2]}</GoldText>
            <GoldUnderline width="45%" />
          </span>
        </motion.h1>

        <motion.p
          variants={reveal}
          className="text-[18px] font-bold text-[#0B1D3A] mt-4 mb-1.5 leading-snug"
        >
          {data.subheadline}
        </motion.p>

        <motion.p
          variants={reveal}
          className="text-[14.5px] font-medium text-[#546175] leading-[1.65]"
        >
          {data.lead}
        </motion.p>

        {/* Compact Conic Launch Strip */}
        <motion.div variants={reveal} className="w-full mt-5">
          <ConicFrame
            radius={12}
            duration={7}
            innerClassName="bg-white/95 px-3.5 py-2.5 flex items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0B1D3A] to-[#1E3A6E] text-white inline-flex items-center justify-center shrink-0">
                <RocketLaunchRoundedIcon sx={{ fontSize: 15 }} />
              </div>
              <div className="min-w-0">
                <span className="block text-[9.5px] font-extrabold tracking-[0.14em] uppercase text-[#AA7A20]">
                  {data.launchStrip.tag}
                </span>
                <p className="text-[12px] font-semibold text-[#0B1D3A] truncate">
                  {data.launchStrip.text}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenPlan("professionals")}
              className="shrink-0 px-2.5 py-1 rounded-[7px] bg-[#FBF5E7] text-[#8A5A00] text-[11.5px] font-bold cursor-pointer"
            >
              {data.launchStrip.cta}
            </button>
          </ConicFrame>
        </motion.div>

        <motion.div variants={reveal} className="w-full flex flex-col gap-3 mt-5">
          <NavyButton href={FARE_LINKS.quiz} mobile full>
            {data.primaryCta}
          </NavyButton>
          <GlassButton
            onClick={() => scrollToSection("how")}
            icon={<PlayArrowRoundedIcon sx={{ fontSize: 15 }} />}
            mobile
            full
          >
            {data.secondaryCta}
          </GlassButton>
        </motion.div>

        {/* Interactive Mobile Quiz Card */}
        <motion.div
          variants={reveal}
          className="w-full mt-5 bg-white/95 backdrop-blur-md rounded-[14px] border border-[#0B1D3A]/10 p-4 shadow-[0_10px_28px_rgba(11,29,58,0.09)]"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#2563EB]">
              <QuizRoundedIcon sx={{ fontSize: 13 }} />
              {data.floatingQuiz.label}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#047857]">
              <CheckCircleRoundedIcon sx={{ fontSize: 13 }} />
              {data.floatingApplication.title}
            </span>
          </div>
          <p className="font-bold text-[13px] text-[#0B1D3A]">
            {data.floatingQuiz.question}
          </p>
          <div className="flex gap-2 mt-2.5">
            {data.floatingQuiz.options.map((opt, idx) => {
              const chosen = selectedQuizIdx === idx;
              const right = idx === data.floatingQuiz.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedQuizIdx(idx)}
                  className={`flex-1 inline-flex items-center justify-center gap-1 rounded-[7px] py-1.5 text-[12.5px] font-bold border cursor-pointer ${
                    chosen && right
                      ? "bg-[#059669] border-[#059669] text-white"
                      : chosen
                        ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                        : "bg-white border-[#CBD5E1] text-[#0B1D3A]"
                  }`}
                >
                  <span>{opt}</span>
                  {chosen && right && <CheckRoundedIcon sx={{ fontSize: 14 }} />}
                </button>
              );
            })}
          </div>
          <p
            className={`mt-2 text-[11.5px] font-semibold ${
              isCorrect ? "text-[#047857]" : "text-[#BE123C]"
            }`}
          >
            {isCorrect
              ? data.floatingQuiz.correctFeedback
              : data.floatingQuiz.wrongFeedback}
          </p>
        </motion.div>

        <div className="w-full max-w-[360px] mx-auto mt-4">
          <HeroTowersSvg language={language} className="w-full h-auto block" />
        </div>
      </motion.div>
    </section>
  );
}
