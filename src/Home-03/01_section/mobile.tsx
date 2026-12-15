import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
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
} from "../common/primitives";
import { reveal, sequence } from "../common/tokens";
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
  const [chatIdx, setChatIdx] = useState<number>(0);
  const activeChat = data.floatingChats[chatIdx] || data.floatingChats[0];

  return (
    <section
      id="top"
      aria-label={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A] pt-8 pb-0 px-5"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 65%, #F4F7FC 100%)",
      }}
    >
      <HyderabadSkylineSvg className="absolute left-0 bottom-0 w-full pointer-events-none z-[1] opacity-65" />

      <motion.div
        variants={sequence}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-start text-left"
      >
        <div className="mb-3">
          <Eyebrow
            icon={<WorkspacePremiumRoundedIcon sx={{ fontSize: 12 }} />}
            telugu={language === "te"}
            mobile
          >
            {data.eyebrow}
          </Eyebrow>
        </div>

        <motion.h1
          variants={reveal}
          className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
            language === "te"
              ? "text-[1.85rem] leading-[1.34]"
              : "text-[2.2rem] leading-[1.1]"
          }`}
        >
          <span className="block">{data.headlineLines[0]}</span>
          <span className="block mt-0.5">{data.headlineLines[1]}</span>
          <span className="block mt-0.5">
            <GoldText>{data.headlineLines[2]}</GoldText>
          </span>
        </motion.h1>

        <div className="mt-3 mb-3.5">
          <GoldBar center={false} mobile />
        </div>

        <motion.p
          variants={reveal}
          className="text-[14.5px] font-medium text-[#475569] leading-[1.65]"
        >
          {data.lead}
        </motion.p>

        <motion.div variants={reveal} className="w-full flex flex-col gap-3 mt-5">
          <NavyButton href={FARE_LINKS.quiz} mobile full>
            {data.primaryCta}
          </NavyButton>
          <GlassButton
            onClick={() => scrollToSection("how")}
            icon={<PlayArrowRoundedIcon sx={{ fontSize: 14 }} />}
            mobile
            full
          >
            {data.secondaryCta}
          </GlassButton>
        </motion.div>

        <motion.button
          variants={reveal}
          type="button"
          onClick={() => onOpenPlan("professionals")}
          className="mt-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#DCE5F2] text-[12px] font-bold text-[#0B1D3A] shadow-xs cursor-pointer"
        >
          <EventAvailableRoundedIcon sx={{ fontSize: 15, color: "#C99A2E" }} />
          <span className="text-[#8A5A00]">{data.launchStrip.tag}</span>
          <span>· {data.launchStrip.cta} →</span>
        </motion.button>

        {/* Open-Canvas Towers with Compact Anchored Cards on Mobile */}
        <div className="relative w-full max-w-[360px] mx-auto mt-6">
          <HeroTowersSvg language={language} className="w-full h-auto block" />

          {/* Quiz Card on Learn Tower */}
          <div className="absolute left-0 bottom-[2%] w-[44%] bg-white rounded-[4px] border border-[#E6ECF5] shadow-[0_10px_24px_-4px_rgba(11,29,58,0.16)] p-2 z-20">
            <p className="font-extrabold text-[9.5px] leading-tight text-[#0B1D3A]">
              {data.floatingQuiz.question}
            </p>
            <div className="flex gap-1 mt-1.5">
              {data.floatingQuiz.options.map((opt, idx) => {
                const chosen = selectedQuizIdx === idx;
                const right = idx === data.floatingQuiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedQuizIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center rounded-[2px] py-1 text-[9.5px] font-extrabold border cursor-pointer ${
                      chosen && right
                        ? "bg-[#0F8B6D] border-[#0F8B6D] text-white"
                        : chosen
                          ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                          : "bg-white border-[#CBD5E1] text-[#0B1D3A]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Card on Practise Tower */}
          <div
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
            className="absolute left-[28%] top-[56%] w-[44%] bg-white rounded-[4px] border border-[#E6ECF5] shadow-[0_10px_24px_-4px_rgba(11,29,58,0.16)] p-1.5 z-20 cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={chatIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-1 text-[9px] leading-tight"
              >
                <p className="bg-[#EEF4FF] text-[#0B1D3A] rounded-[2px] px-1.5 py-1 font-medium">
                  {activeChat.customer}
                </p>
                <p className="bg-[#FDF4E1] text-[#0B1D3A] rounded-[2px] px-1.5 py-1 font-semibold ml-1.5">
                  {activeChat.agent}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Application Card on Earn Tower */}
          <div className="absolute right-[2%] top-[39%] w-[40%] bg-white rounded-[4px] border border-[#E6ECF5] shadow-[0_10px_24px_-4px_rgba(11,29,58,0.16)] px-2 py-1.5 z-20">
            <div className="flex items-center gap-0.5 font-extrabold text-[9.5px] text-[#0B1D3A]">
              <span>{data.floatingApplication.title}</span>
              <CheckRoundedIcon sx={{ fontSize: 11 }} />
            </div>
            <p className="text-[9px] font-medium text-[#475569] leading-tight mt-0.5">
              {data.floatingApplication.subtitle}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
