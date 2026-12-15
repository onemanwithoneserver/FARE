import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import { useLanguage } from "../../context/LanguageContext";
import { EASE, fadeUp, staggerContainer } from "../../Practice/ui";
import { FARE_LINKS, scrollToSection } from "../shared/types";
import { HeroTowersSvg, HyderabadSkylineSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(
    data.floatingQuiz.correctIndex
  );

  return (
    <section
      id="top"
      aria-label={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden bg-[#FAFBFF] fare-noise-overlay font-['Outfit']"
    >
      {/* Ambient glows & architectural grid matching re-companies */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[4%] right-[8%] w-[640px] h-[640px] rounded-full blur-[140px] animate-pulse-glow"
          style={{ background: "rgba(129,140,248,0.16)" }}
        />
        <div
          className="absolute bottom-[6%] left-[2%] w-[460px] h-[460px] rounded-full blur-[120px] animate-pulse-glow"
          style={{
            background: "rgba(201,154,46,0.11)",
            animationDelay: "1.2s",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#0B1D3A 1px, transparent 1px), linear-gradient(90deg, #0B1D3A 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(90deg, black 0%, transparent 65%)",
            WebkitMaskImage: "linear-gradient(90deg, black 0%, transparent 65%)",
          }}
        />
      </div>

      {/* Hyderabad skyline silhouette */}
      <HyderabadSkylineSvg className="absolute left-0 bottom-0 w-[52%] pointer-events-none z-[1] opacity-90" />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-end gap-8">
        {/* Left Copy Column */}
        <motion.div
          variants={staggerContainer(0.08, 0.08)}
          initial="hidden"
          animate="show"
          className="self-center py-14 lg:py-20 flex flex-col items-start text-left"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 pl-2.5 pr-4 py-1.5 rounded-full bg-white border border-[#E6EBF3] shadow-sm mb-6"
          >
            <span className="w-5 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A] shrink-0" />
            <span
              className={`font-bold text-[#0B1D3A]/80 leading-snug ${
                language === "te"
                  ? "text-[14px] tracking-normal"
                  : "text-[11.5px] uppercase tracking-[0.14em]"
              }`}
            >
              {data.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className={`font-black text-[#0B1D3A] tracking-[-0.035em] ${
              language === "te"
                ? "text-[2.6rem] xl:text-[3.4rem] leading-[1.32]"
                : "text-[3rem] lg:text-[3.75rem] xl:text-[4.45rem] leading-[1.06]"
            }`}
          >
            <span className="block">{data.headlineLines[0]}</span>
            <span className="block">{data.headlineLines[1]}</span>
            <span className="block gold-gradient-text pb-1">
              {data.headlineLines[2]}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-[22px] xl:text-[26px] font-extrabold text-[#0B1D3A] mt-5 mb-2.5 leading-snug"
          >
            {data.subheadline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-[17px] xl:text-[18px] font-medium text-[#475569] leading-[1.68] max-w-[540px]"
          >
            {data.lead}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-6 mt-8"
          >
            <a
              href={FARE_LINKS.quiz}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[10px] font-bold text-[17px] text-white shadow-[0_10px_28px_-10px_rgba(11,29,58,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
              style={{
                background:
                  "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:animate-shimmer pointer-events-none"
              />
              <span className="relative z-10">{data.primaryCta}</span>
              <ArrowForwardRoundedIcon
                sx={{ fontSize: 20 }}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#how"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("how");
              }}
              className="group inline-flex items-center gap-2 py-2.5 font-bold text-[17px] text-[#0B1D3A] border-b-2 border-[#C99A2E] hover:text-[#8A5A00] transition-colors"
            >
              <PlayCircleOutlineRoundedIcon
                sx={{ fontSize: 20, color: "#C99A2E" }}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span>{data.secondaryCta}</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Illustration & Floating Interactive Cards */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative z-10 mt-6 lg:mt-8 @container"
        >
          <HeroTowersSvg
            language={language}
            className="w-full h-auto block overflow-visible"
          />

          {/* Floating Card 1: Interactive RERA Quiz */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden @min-[520px]:block absolute left-[-1%] top-[78%] w-[31%] bg-white/95 backdrop-blur-md text-[#0B1D3A] rounded-[12px] border border-[#E6EBF3] shadow-[0_14px_32px_rgba(11,29,58,0.14)] p-[2.1cqw]"
          >
            <p className="font-bold text-[2.25cqw] leading-[1.32] text-[#0B1D3A]">
              {data.floatingQuiz.question}
            </p>
            <div className="flex gap-1.5 mt-2">
              {data.floatingQuiz.options.map((opt, idx) => {
                const isSelected = selectedQuizIdx === idx;
                const isCorrect = idx === data.floatingQuiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedQuizIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 rounded-[6px] py-1 px-1 font-bold text-[2.15cqw] border transition-all cursor-pointer whitespace-nowrap ${
                      isSelected && isCorrect
                        ? "bg-[#059669] border-[#059669] text-white flex-[1.35]"
                        : isSelected
                          ? "bg-[#E11D48]/10 border-[#E11D48] text-[#BE123C]"
                          : "bg-white border-[#CBD5E1] text-[#0B1D3A] hover:border-[#C99A2E]"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && isCorrect && (
                      <CheckRoundedIcon sx={{ fontSize: "2.3cqw" }} />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Floating Card 2: Objection Handling Chat */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{
              duration: 7,
              delay: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="hidden @min-[520px]:block absolute left-[28.5%] top-[58%] w-[34%] bg-white/95 backdrop-blur-md text-[#0B1D3A] rounded-[12px] border border-[#E6EBF3] shadow-[0_14px_32px_rgba(11,29,58,0.14)] p-[2cqw] text-[2.25cqw] leading-[1.32]"
          >
            <p className="bg-[#EEF4FF] text-[#0B1D3A] rounded-[10px] rounded-bl-[2px] px-2.5 py-1.5 font-medium">
              {data.floatingChat.customer}
            </p>
            <p className="bg-[#FBF5E7] border border-[#E4C46A]/40 text-[#0B1D3A] rounded-[10px] rounded-br-[2px] px-2.5 py-1.5 mt-1.5 ml-3 font-semibold">
              {data.floatingChat.agent}
            </p>
          </motion.div>

          {/* Floating Card 3: Application Sent */}
          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{
              duration: 6.5,
              delay: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="hidden @min-[520px]:block absolute left-[61.5%] top-[39.5%] w-[32%] bg-white/95 backdrop-blur-md text-[#0B1D3A] rounded-[12px] border border-[#E6EBF3] shadow-[0_14px_32px_rgba(11,29,58,0.14)] p-[2.1cqw]"
          >
            <div className="flex items-center gap-1.5 font-extrabold text-[2.3cqw] text-[#0B1D3A]">
              <span>{data.floatingApplication.title}</span>
              <CheckCircleRoundedIcon
                sx={{ fontSize: "2.6cqw", color: "#059669" }}
              />
            </div>
            <p className="text-[2.15cqw] font-medium text-[#475569] mt-0.5">
              {data.floatingApplication.subtitle}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
