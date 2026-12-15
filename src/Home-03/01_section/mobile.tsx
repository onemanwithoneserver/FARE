import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, scrollToSection } from "../common/types";
import { HeroTowersSvg, HyderabadSkylineSvg } from "../common/illustrations";
import {
  Eyebrow,
  GlassButton,
  GoldBar,
  GoldText,
  MessageBubble,
  NavyButton,
} from "../common/primitives";
import { IN_VIEW, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(
    data.floatingQuiz.correctIndex
  );
  const [chatIdx, setChatIdx] = useState<number>(0);
  const activeChat = data.floatingChats[chatIdx] || data.floatingChats[0];
  const isQuizCorrect = selectedQuizIdx === data.floatingQuiz.correctIndex;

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
        initial={reduce ? false : "hidden"}
        whileInView="visible"
        viewport={IN_VIEW}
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

        <motion.div
          variants={reveal}
          className="w-full grid grid-cols-2 gap-2 mt-5"
        >
          <NavyButton
            href={FARE_LINKS.quiz}
            mobile
            full
            className="!px-2 !py-3 !text-[11px] !gap-1"
          >
            {data.primaryCta}
          </NavyButton>
          <GlassButton
            onClick={() => scrollToSection("how")}
            icon={<PlayArrowRoundedIcon sx={{ fontSize: 14 }} />}
            mobile
            full
            className="!px-2 !py-3 !text-[11px] !gap-1"
          >
            {data.secondaryCta}
          </GlassButton>
        </motion.div>

                                                                        
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[360px] mx-auto mt-6 pb-14"
        >
          <HeroTowersSvg language={language} className="w-full h-auto block" />

                                          
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
            viewport={IN_VIEW}
            transition={{
              opacity: { delay: 0.25, duration: 0.45 },
              y: { delay: 0.7, duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-0 bottom-0 w-[46%] bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_26px_-4px_rgba(11,29,58,0.18)] p-3 z-20"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="px-1.5 py-0.5 rounded-[2px] bg-[#EEF4FF] text-[#1D4ED8] text-[8px] font-extrabold tracking-[0.1em] uppercase">
                {data.floatingQuiz.label}
              </span>
              <span className="text-[8px] font-bold text-[#8A5A00]">Sec 13</span>
            </div>
            <p className="font-extrabold text-[9.5px] leading-tight text-[#0B1D3A]">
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
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 rounded-[2px] py-1 text-[9.5px] font-extrabold border cursor-pointer ${
                      chosen && right
                        ? "bg-[#059669] border-[#059669] text-white"
                        : chosen
                          ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                          : "bg-[#FAFCFF] border-[#CBD5E1] text-[#0B1D3A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {chosen && right && <CheckRoundedIcon sx={{ fontSize: 10 }} />}
                  </button>
                );
              })}
            </div>
            <p
              className={`mt-1.5 text-[8px] font-bold leading-tight ${
                isQuizCorrect ? "text-[#047857]" : "text-[#BE123C]"
              }`}
            >
              {isQuizCorrect
                ? data.floatingQuiz.correctFeedback
                : data.floatingQuiz.wrongFeedback}
            </p>
          </motion.div>

                                             
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
            viewport={IN_VIEW}
            transition={{
              opacity: { delay: 0.38, duration: 0.45 },
              y: { delay: 1.4, duration: 5.8, repeat: Infinity, ease: "easeInOut" },
            }}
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
            className="absolute left-0 top-[2%] w-[40%] bg-white rounded-[4px] border border-[#E6ECF5] shadow-[0_10px_24px_-4px_rgba(11,29,58,0.16)] p-1.5 z-20 cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={chatIdx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-1.5 px-1"
              >
                <MessageBubble
                  variant="customer"
                  tail="chat-left"
                  compact
                  className="mr-1.5 [&>div]:px-2 [&>div]:py-1 [&>div]:text-[9.5px]"
                >
                  {activeChat.customer}
                </MessageBubble>
                <MessageBubble
                  variant="agent"
                  tail="chat-right"
                  compact
                  className="ml-1.5 [&>div]:px-2 [&>div]:py-1 [&>div]:text-[9.5px]"
                >
                  {activeChat.agent}
                </MessageBubble>
              </motion.div>
            </AnimatePresence>
          </motion.div>

                                                
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
            viewport={IN_VIEW}
            transition={{
              opacity: { delay: 0.5, duration: 0.45 },
              y: { delay: 2.1, duration: 6.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute right-[2%] top-[52%] w-[40%] bg-white rounded-[4px] border border-[#E6ECF5] shadow-[0_10px_24px_-4px_rgba(11,29,58,0.16)] px-2 py-1.5 z-20"
          >
            <div className="flex items-center gap-0.5 font-extrabold text-[9.5px] text-[#0B1D3A]">
              <span>{data.floatingApplication.title}</span>
              <CheckRoundedIcon sx={{ fontSize: 11 }} />
            </div>
            <p className="text-[9px] font-medium text-[#475569] leading-tight mt-0.5">
              {data.floatingApplication.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
