import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, scrollToSection, type PlanTabKey } from "../common/types";
import { HeroTowersSvg, HyderabadSkylineSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  ConicFrame,
  Eyebrow,
  GlassButton,
  GoldText,
  GoldUnderline,
  NavyButton,
  PointerGlowSection,
  TiltCard,
} from "../common/primitives";
import { BG_HERO, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

interface DesktopProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Desktop({ onOpenPlan }: DesktopProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();

  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(
    data.floatingQuiz.correctIndex
  );
  const [chatIdx, setChatIdx] = useState<number>(0);

  const isCorrect = selectedQuizIdx === data.floatingQuiz.correctIndex;
  const activeChat = data.floatingChats[chatIdx] || data.floatingChats[0];

  return (
    <PointerGlowSection
      id="top"
      ariaLabel={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A] h3-ambient py-10 lg:py-14"
      style={{ background: BG_HERO }}
    >
      <AmbientBackdrop arcs grid={false} />

      {/* Hyderabad skyline anchored cleanly on bottom-left */}
      <HyderabadSkylineSvg className="absolute left-0 bottom-0 w-[48%] pointer-events-none z-[1] opacity-75" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(380px,0.92fr)_minmax(0,1.15fr)] items-center gap-10 xl:gap-14">
        {/* Left Copy Column — Home-02 HeroIntro rhythm */}
        <motion.div
          variants={sequence}
          initial={reduce ? false : "hidden"}
          animate="visible"
          className="flex flex-col items-start text-left py-4"
        >
          <Eyebrow telugu={language === "te"}>{data.eyebrow}</Eyebrow>

          <motion.h1
            variants={sequence}
            className={`font-extrabold text-[#0B1D3A] tracking-[-0.045em] ${
              language === "te"
                ? "text-[2.45rem] xl:text-[3.35rem] leading-[1.34]"
                : "text-[2.95rem] lg:text-[3.65rem] xl:text-[4.25rem] leading-[1.08]"
            }`}
          >
            <motion.span variants={reveal} className="block">
              {data.headlineLines[0]}
            </motion.span>
            <motion.span variants={reveal} className="block mt-1">
              {data.headlineLines[1]}
            </motion.span>
            <motion.span variants={reveal} className="relative block w-fit mt-1 pb-1">
              <GoldText>{data.headlineLines[2]}</GoldText>
              <GoldUnderline width="45%" delay={0.4} />
            </motion.span>
          </motion.h1>

          <motion.p
            variants={reveal}
            className="text-[20px] xl:text-[23px] font-bold text-[#0B1D3A] mt-5 mb-2 leading-snug"
          >
            {data.subheadline}
          </motion.p>

          <motion.p
            variants={reveal}
            className="text-[16px] xl:text-[17px] font-medium text-[#546175] leading-[1.7] max-w-[520px] mb-6"
          >
            {data.lead}
          </motion.p>

          {/* Home-02 signature rotating conic-gold launch strip */}
          <motion.div variants={reveal} className="w-full max-w-[530px] mb-6">
            <ConicFrame
              radius={12}
              duration={6}
              innerClassName="bg-white/95 backdrop-blur-xl px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <motion.span
                    aria-hidden="true"
                    animate={reduce ? undefined : { scale: [1, 1.65], opacity: [0.45, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-[#C99A2E]"
                  />
                  <div className="relative w-9 h-9 rounded-full flex items-center justify-center text-white bg-gradient-to-br from-[#0B1D3A] to-[#1E3A6E] shadow-md">
                    <RocketLaunchRoundedIcon sx={{ fontSize: 17 }} />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold tracking-[0.16em] uppercase text-[#AA7A20]">
                      {data.launchStrip.tag}
                    </span>
                    <motion.span
                      animate={reduce ? undefined : { opacity: [1, 0.25, 1] }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="w-1.5 h-1.5 rounded-full bg-[#C99A2E]"
                    />
                  </div>
                  <p className="text-[13px] font-semibold text-[#0B1D3A] truncate">
                    {data.launchStrip.text}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenPlan("professionals")}
                className="shrink-0 px-3 py-1.5 rounded-[8px] bg-[#FBF5E7] hover:bg-[#F3E2BD] text-[#8A5A00] text-[12.5px] font-bold transition-colors cursor-pointer"
              >
                {data.launchStrip.cta}
              </button>
            </ConicFrame>
          </motion.div>

          {/* Home-02 Dual CTA Row */}
          <motion.div variants={reveal} className="flex flex-wrap items-center gap-4">
            <NavyButton href={FARE_LINKS.quiz}>{data.primaryCta}</NavyButton>
            <GlassButton
              onClick={() => scrollToSection("how")}
              icon={<PlayArrowRoundedIcon sx={{ fontSize: 16 }} />}
            >
              {data.secondaryCta}
            </GlassButton>
          </motion.div>
        </motion.div>

        {/* Right Interactive 3D Stage — Home-02 Safari-card polish */}
        <TiltCard
          max={4}
          spotlight="rgba(99,102,241,0.12)"
          className="relative rounded-[20px] bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_24px_60px_-14px_rgba(11,29,58,0.18)] overflow-hidden p-5 xl:p-6"
        >
          {/* Top Stage Chrome Bar */}
          <div className="relative z-20 flex items-center justify-between gap-3 pb-3 mb-2 border-b border-[#0B1D3A]/[0.07]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27C840]" />
              <span className="ml-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[#64748B] inline-flex items-center gap-1.5">
                <AutoAwesomeRoundedIcon sx={{ fontSize: 13, color: "#C99A2E" }} />
                {data.stageBadge}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E9FBF3] border border-[#10B981]/25 text-[#047857] text-[11px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              fare.training
            </div>
          </div>

          {/* Towers Illustration + Interactive Floating Cards */}
          <div className="relative @container">
            <HeroTowersSvg
              language={language}
              className="w-full h-auto block max-h-[520px] mx-auto"
            />

            {/* Interactive Card 1: Live RERA Quiz */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1 bottom-3 w-[235px] xl:w-[260px] bg-white/95 backdrop-blur-xl text-[#0B1D3A] rounded-[12px] border border-[#0B1D3A]/10 shadow-[0_14px_34px_rgba(11,29,58,0.16)] p-3.5 z-20"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#2563EB]">
                  <QuizRoundedIcon sx={{ fontSize: 13 }} />
                  {data.floatingQuiz.label}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FBF5E7] text-[#AA7A20]">
                  Try it
                </span>
              </div>
              <p className="font-bold text-[12.5px] leading-snug text-[#0B1D3A]">
                {data.floatingQuiz.question}
              </p>
              <div className="flex gap-1.5 mt-2">
                {data.floatingQuiz.options.map((opt, idx) => {
                  const chosen = selectedQuizIdx === idx;
                  const right = idx === data.floatingQuiz.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedQuizIdx(idx)}
                      className={`flex-1 inline-flex items-center justify-center gap-0.5 rounded-[7px] py-1.5 text-[12px] font-bold border transition-all cursor-pointer ${
                        chosen && right
                          ? "bg-[#059669] border-[#059669] text-white flex-[1.35] shadow-xs"
                          : chosen
                            ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                            : "bg-white border-[#CBD5E1] text-[#0B1D3A] hover:border-[#C99A2E]"
                      }`}
                    >
                      <span>{opt}</span>
                      {chosen && right && <CheckRoundedIcon sx={{ fontSize: 14 }} />}
                    </button>
                  );
                })}
              </div>
              <p
                className={`mt-2 text-[11px] font-semibold ${
                  isCorrect ? "text-[#047857]" : "text-[#BE123C]"
                }`}
              >
                {isCorrect
                  ? data.floatingQuiz.correctFeedback
                  : data.floatingQuiz.wrongFeedback}
              </p>
            </motion.div>

            {/* Interactive Card 2: Objection Simulator */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6.5, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute left-[34%] top-[46%] w-[245px] xl:w-[270px] bg-white/95 backdrop-blur-xl text-[#0B1D3A] rounded-[12px] border border-[#0B1D3A]/10 shadow-[0_14px_34px_rgba(11,29,58,0.16)] p-3.5 z-20"
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.14em] uppercase text-[#7C3AED]">
                  <ForumRoundedIcon sx={{ fontSize: 13 }} />
                  MOCK SIM
                </span>
                <div className="flex gap-1">
                  {data.floatingChats.map((sc, idx) => (
                    <button
                      key={sc.label}
                      type="button"
                      onClick={() => setChatIdx(idx)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                        chatIdx === idx
                          ? "bg-[#0B1D3A] text-white"
                          : "bg-[#F4F7FB] text-[#546175] hover:bg-[#E2E8F0]"
                      }`}
                    >
                      #{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={chatIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="text-[12px] leading-snug"
                >
                  <p className="bg-[#EEF4FF] text-[#0B1D3A] rounded-[10px] rounded-bl-[2px] px-2.5 py-1.5 font-medium">
                    {activeChat.customer}
                  </p>
                  <p className="bg-[#FBF5E7] border border-[#E4C46A]/50 text-[#0B1D3A] rounded-[10px] rounded-br-[2px] px-2.5 py-1.5 mt-1.5 ml-3 font-semibold">
                    {activeChat.agent}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Interactive Card 3: Live Opportunity Badge */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 6, delay: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-2 top-3 bg-white/95 backdrop-blur-xl text-[#0B1D3A] rounded-[12px] border border-[#0B1D3A]/10 shadow-[0_14px_34px_rgba(11,29,58,0.16)] px-3.5 py-2.5 z-20"
            >
              <div className="flex items-center gap-1.5 font-extrabold text-[12.5px] text-[#0B1D3A]">
                <CheckCircleRoundedIcon sx={{ fontSize: 16, color: "#059669" }} />
                <span>{data.floatingApplication.title}</span>
              </div>
              <p className="text-[11.5px] font-medium text-[#546175] mt-0.5">
                {data.floatingApplication.subtitle}
              </p>
            </motion.div>
          </div>
        </TiltCard>
      </div>
    </PointerGlowSection>
  );
}
