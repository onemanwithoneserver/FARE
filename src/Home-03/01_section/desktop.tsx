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
  PointerGlowSection,
} from "../common/primitives";
import { IN_VIEW, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

export default function Desktop() {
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
    <PointerGlowSection
      id="top"
      ariaLabel={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A] pt-2"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 65%, #F4F7FC 100%)",
      }}
    >
                                                                               
      <HyderabadSkylineSvg className="absolute left-0 bottom-0 w-[56%] max-w-[820px] pointer-events-none z-[1] opacity-90" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(380px,0.9fr)_minmax(0,1.1fr)] items-end gap-8 xl:gap-10">
                                                                 
        <motion.div
          variants={sequence}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={IN_VIEW}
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

                              
          <motion.div variants={reveal} className="flex flex-wrap items-center gap-3.5">
            <NavyButton href={FARE_LINKS.quiz}>{data.primaryCta}</NavyButton>
            <GlassButton
              onClick={() => scrollToSection("how")}
              icon={<PlayArrowRoundedIcon sx={{ fontSize: 15 }} />}
            >
              {data.secondaryCta}
            </GlassButton>
          </motion.div>
        </motion.div>

                                                                                
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={IN_VIEW}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[640px] ml-auto self-end"
        >
          <HeroTowersSvg
            language={language}
            className="w-full h-auto block select-none"
          />

                                                       
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
            viewport={IN_VIEW}
            transition={{
              opacity: { delay: 0.25, duration: 0.45 },
              y: { delay: 0.7, duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-[0%] bottom-[2%] w-[31%] min-w-[180px] max-w-[214px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#DCE5F2] shadow-[0_16px_38px_-6px_rgba(11,29,58,0.18)] p-2 z-20"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-[#EEF4FF] text-[#1D4ED8] text-[9.5px] font-extrabold tracking-[0.12em] uppercase">
                {data.floatingQuiz.label}
              </span>
              <span className="text-[9.5px] font-bold text-[#8A5A00]">
                Sec 13
              </span>
            </div>
            <p className="font-extrabold text-[12px] xl:text-[12.5px] leading-[1.35] text-[#0B1D3A]">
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
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 rounded-[2px] py-1.5 text-[11.5px] font-extrabold border transition-all cursor-pointer ${
                      chosen && right
                        ? "bg-[#059669] border-[#059669] text-white flex-[1.35] shadow-[0_4px_12px_-2px_rgba(5,150,105,0.4)]"
                        : chosen
                          ? "bg-[#FFF0F3] border-[#E11D48] text-[#BE123C]"
                          : "bg-[#FAFCFF] border-[#CBD5E1] text-[#0B1D3A] hover:border-[#C99A2E] hover:bg-[#FBF5E7]/60"
                    }`}
                  >
                    <span>{opt}</span>
                    {chosen && right && <CheckRoundedIcon sx={{ fontSize: 13 }} />}
                  </button>
                );
              })}
            </div>
            <p
              className={`mt-2 text-[10.5px] font-bold leading-snug ${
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
            title="Click to switch scenario"
            className="absolute left-[33.5%] top-[58%] w-[33.5%] min-w-[196px] max-w-[232px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#E6ECF5] hover:border-[#C99A2E]/60 shadow-[0_14px_34px_-6px_rgba(11,29,58,0.16)] p-2.5 z-20 cursor-pointer transition-colors"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={chatIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-2 px-1.5"
              >
                <MessageBubble
                  variant="customer"
                  tail="chat-left"
                  compact
                  className="mr-2"
                >
                  {activeChat.customer}
                </MessageBubble>
                <MessageBubble
                  variant="agent"
                  tail="chat-right"
                  compact
                  className="ml-2"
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
            className="absolute left-[62%] top-[38.5%] w-[31%] min-w-[172px] max-w-[210px] bg-white text-[#0B1D3A] rounded-[4px] border border-[#E6ECF5] shadow-[0_14px_34px_-6px_rgba(11,29,58,0.16)] px-3.5 py-3 z-20"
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
