import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS } from "../common/types";
import { ClosingQaIllustrationSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  Eyebrow,
  GoldBar,
  GoldButton,
  GoldText,
  MessageBubble,
} from "../common/primitives";
import { BG_NAVY, IN_VIEW, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [qaIdx, setQaIdx] = useState(0);
  const activeQa = data.exchanges[qaIdx] || data.exchanges[0];

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full pt-10 lg:pt-12 pb-0 text-white relative overflow-hidden font-['Outfit']"
      style={{ background: BG_NAVY }}
    >
      <AmbientBackdrop dark grid arcs />

      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 xl:gap-14 items-end">
                                                       
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="self-center pb-14 lg:pb-18"
        >
          <div className="mb-4 inline-flex items-center gap-2.5">
            <Eyebrow
              dark
              icon={
                <span className="relative inline-flex items-center justify-center">
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.75], opacity: [0.55, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full bg-[#E4C46A]"
                    />
                  )}
                  <QuestionAnswerRoundedIcon sx={{ fontSize: 13 }} className="relative z-10" />
                </span>
              }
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
            <span className="relative inline-block">
              <GoldText light>{data.headlineAccent}</GoldText>
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scaleX: [0.25, 1, 0.25], opacity: [0.4, 0.95, 0.4] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#E4C46A] origin-left"
                />
              )}
            </span>
          </motion.h2>

          <GoldBar center={false} />

          <motion.div variants={reveal} className="relative flex flex-wrap items-center gap-4 mt-8 w-fit">
            {!reduce && (
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.25, 0.6, 0.25], scale: [0.98, 1.04, 0.98] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-1.5 rounded-[4px] bg-[#E4C46A]/25 blur-md pointer-events-none"
              />
            )}
            <GoldButton href={FARE_LINKS.quiz} className="relative z-10">
              {data.ctaLabel}
            </GoldButton>
          </motion.div>

                                                      
          <motion.div
            variants={reveal}
            className="mt-6 flex flex-wrap items-center gap-2 text-[12px] font-semibold text-white/75"
          >
            {["HMDA & RERA", "Price Objections", "Bank APF"].map((tag, i) => (
              <motion.span
                key={tag}
                animate={
                  reduce
                    ? undefined
                    : {
                        borderColor: [
                          "rgba(255,255,255,0.14)",
                          "rgba(228,196,106,0.55)",
                          "rgba(255,255,255,0.14)",
                        ],
                        color: [
                          "rgba(255,255,255,0.7)",
                          "rgba(228,196,106,1)",
                          "rgba(255,255,255,0.7)",
                        ],
                      }
                }
                transition={{
                  duration: 3.6,
                  delay: i * 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E4C46A]" />
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

                                                                                      
        <div className="flex flex-col">
                                         
          <div className="flex justify-end mb-2.5">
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

                                                                                    
          <AnimatePresence mode="wait">
            <motion.div
              key={qaIdx}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 items-start px-2 relative z-10"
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
                className="mt-2.5"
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

          <ClosingQaIllustrationSvg className="w-full max-w-[500px] mx-auto -mt-5 h-auto block" />
        </div>
      </div>
    </section>
  );
}
