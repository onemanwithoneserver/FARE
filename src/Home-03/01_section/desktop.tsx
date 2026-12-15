import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, scrollToSection, type PlanTabKey } from "../common/types";
import { HeroTowersSvg, HyderabadSkylineSvg } from "../common/illustrations";
import {
  Eyebrow,
  GlassButton,
  GoldBar,
  GoldText,
  NavyButton,
  PointerGlowSection,
} from "../common/primitives";
import { reveal, sequence } from "../common/tokens";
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

  const activeChat = data.floatingChats[chatIdx] || data.floatingChats[0];

  return (
    <PointerGlowSection
      id="top"
      ariaLabel={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A] pt-6 lg:pt-8 pb-0"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 65%, #F4F7FC 100%)",
      }}
    >
      {/* Full Hyderabad Skyline Silhouette Anchored Flush Along the Bottom */}
      <HyderabadSkylineSvg className="absolute left-0 bottom-0 w-[56%] max-w-[820px] pointer-events-none z-[1] opacity-90" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(380px,0.9fr)_minmax(0,1.1fr)] items-end gap-8 xl:gap-10">
        {/* Left Copy Column — Kept Exactly as Current Design */}
        <motion.div
          variants={sequence}
          initial={reduce ? false : "hidden"}
          animate="visible"
          className="self-center flex flex-col items-start text-left py-10 lg:py-16"
        >
          <div className="mb-4">
            <Eyebrow
              icon={<WorkspacePremiumRoundedIcon sx={{ fontSize: 13 }} />}
              telugu={language === "te"}
            >
              {data.eyebrow}
            </Eyebrow>
          </div>

          <motion.h1
            variants={sequence}
            className={`font-black text-[#0B1D3A] tracking-[-0.035em] ${
              language === "te"
                ? "text-[2.3rem] xl:text-[3.15rem] leading-[1.32]"
                : "text-[2.8rem] lg:text-[3.45rem] xl:text-[4rem] leading-[1.08]"
            }`}
          >
            <motion.span variants={reveal} className="block">
              {data.headlineLines[0]}
            </motion.span>
            <motion.span variants={reveal} className="block mt-1">
              {data.headlineLines[1]}
            </motion.span>
            <motion.span variants={reveal} className="block mt-1">
              <GoldText>{data.headlineLines[2]}</GoldText>
            </motion.span>
          </motion.h1>

          <div className="mt-4 mb-5">
            <GoldBar center={false} />
          </div>

          <motion.p
            variants={reveal}
            className="text-[16px] xl:text-[17px] font-medium text-[#475569] leading-[1.68] max-w-[510px] mb-7"
          >
            {data.lead}
          </motion.p>

          {/* Dual CTA Row */}
          <motion.div variants={reveal} className="flex flex-wrap items-center gap-3.5">
            <NavyButton href={FARE_LINKS.quiz}>{data.primaryCta}</NavyButton>
            <GlassButton
              onClick={() => scrollToSection("how")}
              icon={<PlayArrowRoundedIcon sx={{ fontSize: 15 }} />}
            >
              {data.secondaryCta}
            </GlassButton>
          </motion.div>

          {/* Compact Inline Rollout Roadmap Trigger */}
          <motion.button
            variants={reveal}
            type="button"
            onClick={() => onOpenPlan("professionals")}
            whileHover={reduce ? undefined : { x: 2 }}
            className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white hover:bg-[#FBF5E7]/70 border border-[#DCE5F2] hover:border-[#C99A2E] text-[12.5px] font-semibold text-[#0B1D3A] shadow-[0_4px_14px_rgba(11,29,58,0.05)] transition-colors cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-[#C99A2E] shrink-0" />
            <span className="text-[#8A5A00] font-extrabold tracking-[0.06em] uppercase text-[11px]">
              {data.launchStrip.tag}
            </span>
            <span className="text-[#94A3B8]">·</span>
            <span className="inline-flex items-center gap-1 font-bold text-[#0B1D3A] group-hover:text-[#8A5A00] transition-colors">
              <EventAvailableRoundedIcon sx={{ fontSize: 14, color: "#C99A2E" }} />
              {data.launchStrip.cta}
              <ArrowForwardRoundedIcon
                sx={{ fontSize: 14 }}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </motion.button>
        </motion.div>

        {/* Right Side Open-Canvas Towers & Tower-Anchored Interactive Cards */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[660px] ml-auto self-end"
        >
          <HeroTowersSvg
            language={language}
            className="w-full h-auto block select-none"
          />

          {/* Card 1: Anchored on Tower 1 ("Learn") */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.45 }}
            className="absolute left-[0%] bottom-[2.5%] w-[31%] min-w-[178px] max-w-[214px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#E6ECF5] shadow-[0_14px_34px_-6px_rgba(11,29,58,0.16)] p-3 z-20"
          >
            <p className="font-extrabold text-[12px] xl:text-[12.5px] leading-[1.32] text-[#0B1D3A]">
              {data.floatingQuiz.question}
            </p>
            <div className="flex gap-1.5 mt-2.5">
              {data.floatingQuiz.options.map((opt, idx) => {
                const chosen = selectedQuizIdx === idx;
                const right = idx === data.floatingQuiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedQuizIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 rounded-[4px] py-1.5 text-[11.5px] font-extrabold border transition-all cursor-pointer ${
                      chosen && right
                        ? "bg-[#0F8B6D] border-[#0F8B6D] text-white flex-[1.35] shadow-xs"
                        : chosen
                          ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                          : "bg-white border-[#CBD5E1] text-[#0B1D3A] hover:border-[#C99A2E]"
                    }`}
                  >
                    <span>{opt}</span>
                    {chosen && right && <CheckRoundedIcon sx={{ fontSize: 13 }} />}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Card 2: Anchored on Tower 2 ("Practise") */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.45 }}
            onClick={() =>
              setChatIdx((prev) => (prev + 1) % data.floatingChats.length)
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setChatIdx((prev) => (prev + 1) % data.floatingChats.length);
              }
            }}
            title="Click to switch scenario"
            className="absolute left-[29%] top-[59.5%] w-[34%] min-w-[196px] max-w-[232px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#E6ECF5] hover:border-[#C99A2E]/60 shadow-[0_14px_34px_-6px_rgba(11,29,58,0.16)] p-2.5 z-20 cursor-pointer transition-colors"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={chatIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-2 text-[11.5px] xl:text-[12px] leading-[1.35]"
              >
                <p className="bg-[#EEF4FF] text-[#0B1D3A] rounded-[4px] rounded-bl-[2px] px-2.5 py-2 font-medium mr-2">
                  {activeChat.customer}
                </p>
                <p className="bg-[#FDF4E1] text-[#0B1D3A] rounded-[4px] rounded-br-[2px] px-2.5 py-2 font-semibold ml-3">
                  {activeChat.agent}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Card 3: Anchored on Tower 3 ("Earn") */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.45 }}
            className="absolute left-[60%] top-[39.5%] w-[31%] min-w-[172px] max-w-[210px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#E6ECF5] shadow-[0_14px_34px_-6px_rgba(11,29,58,0.16)] px-3.5 py-3 z-20"
          >
            <div className="flex items-center gap-1 font-extrabold text-[12.5px] xl:text-[13px] text-[#0B1D3A]">
              <span>{data.floatingApplication.title}</span>
              <CheckRoundedIcon sx={{ fontSize: 15, color: "#0B1D3A" }} />
            </div>
            <p className="text-[11.5px] xl:text-[12px] font-medium text-[#475569] leading-snug mt-0.5">
              {data.floatingApplication.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </PointerGlowSection>
  );
}
