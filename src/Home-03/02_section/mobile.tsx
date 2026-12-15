import { useState } from "react";
import { motion } from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, staggerContainer } from "../../Practice/ui";
import { FARE_LINKS, scrollToSection } from "../shared/types";
import { HeroTowersSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number>(
    data.floatingQuiz.correctIndex
  );

  return (
    <section
      id="top"
      aria-label={data.headlineLines.join(" ")}
      className="w-full relative overflow-hidden bg-[#FAFBFF] fare-noise-overlay font-['Outfit'] pt-8 pb-0 px-5"
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[4%] right-[-15%] w-[300px] h-[300px] rounded-full blur-[90px] animate-pulse-glow"
          style={{ background: "rgba(129,140,248,0.16)" }}
        />
        <div
          className="absolute bottom-[15%] left-[-15%] w-[260px] h-[260px] rounded-full blur-[80px] animate-pulse-glow"
          style={{ background: "rgba(201,154,46,0.12)", animationDelay: "1s" }}
        />
      </div>

      <motion.div
        variants={staggerContainer(0.06, 0.05)}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-start text-left"
      >
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E6EBF3] shadow-sm mb-4"
        >
          <span className="w-4 h-[2px] rounded-full bg-[#C99A2E] shrink-0" />
          <span
            className={`font-bold text-[#0B1D3A]/80 leading-snug ${
              language === "te"
                ? "text-[12.5px]"
                : "text-[10.5px] uppercase tracking-[0.11em]"
            }`}
          >
            {data.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
            language === "te"
              ? "text-[1.95rem] leading-[1.34]"
              : "text-[2.35rem] leading-[1.08]"
          }`}
        >
          <span className="block">{data.headlineLines[0]}</span>
          <span className="block">{data.headlineLines[1]}</span>
          <span className="block gold-gradient-text pb-0.5">
            {data.headlineLines[2]}
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-[19px] font-extrabold text-[#0B1D3A] mt-4 mb-1.5 leading-snug"
        >
          {data.subheadline}
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="text-[15px] font-medium text-[#475569] leading-[1.62]"
        >
          {data.lead}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="w-full flex flex-col items-stretch gap-3 mt-6"
        >
          <a
            href={FARE_LINKS.quiz}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] font-bold text-[15.5px] text-white shadow-[0_10px_24px_-8px_rgba(11,29,58,0.5)]"
            style={{
              background: "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
            }}
          >
            <span>{data.primaryCta}</span>
            <ArrowForwardRoundedIcon sx={{ fontSize: 19 }} />
          </a>

          <a
            href="#how"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("how");
            }}
            className="inline-flex items-center justify-center gap-1.5 py-2 font-bold text-[15px] text-[#0B1D3A] underline decoration-[#C99A2E] decoration-2 underline-offset-4"
          >
            <PlayCircleOutlineRoundedIcon
              sx={{ fontSize: 18, color: "#C99A2E" }}
            />
            <span>{data.secondaryCta}</span>
          </a>
        </motion.div>

        {/* Compact interactive preview strip on mobile */}
        <motion.div
          variants={fadeUp}
          className="w-full grid grid-cols-1 gap-2.5 mt-6"
        >
          <div className="bg-white rounded-[12px] border border-[#E6EBF3] p-3.5 shadow-sm">
            <p className="font-bold text-[13px] text-[#0B1D3A]">
              {data.floatingQuiz.question}
            </p>
            <div className="flex gap-2 mt-2">
              {data.floatingQuiz.options.map((opt, idx) => {
                const isSelected = selectedQuizIdx === idx;
                const isCorrect = idx === data.floatingQuiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedQuizIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center gap-1 rounded-[6px] py-1.5 text-[12.5px] font-bold border cursor-pointer ${
                      isSelected && isCorrect
                        ? "bg-[#059669] border-[#059669] text-white"
                        : isSelected
                          ? "bg-[#E11D48]/10 border-[#E11D48] text-[#BE123C]"
                          : "bg-white border-[#CBD5E1] text-[#0B1D3A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && isCorrect && (
                      <CheckRoundedIcon sx={{ fontSize: 14 }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 bg-white rounded-[12px] border border-[#E6EBF3] px-3.5 py-2.5 shadow-sm">
            <div>
              <div className="flex items-center gap-1 font-extrabold text-[13px] text-[#0B1D3A]">
                <span>{data.floatingApplication.title}</span>
                <CheckCircleRoundedIcon
                  sx={{ fontSize: 15, color: "#059669" }}
                />
              </div>
              <p className="text-[12px] text-[#475569] font-medium">
                {data.floatingApplication.subtitle}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FBF5E7] text-[#8A5A00] text-[11px] font-bold">
              FARE
            </span>
          </div>
        </motion.div>

        {/* Bottom-aligned Hero Towers illustration */}
        <div className="w-full max-w-[380px] mx-auto mt-4">
          <HeroTowersSvg language={language} className="w-full h-auto block" />
        </div>
      </motion.div>
    </section>
  );
}
