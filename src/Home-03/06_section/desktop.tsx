import { motion, useReducedMotion } from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { useLanguage } from "../../context/LanguageContext";
import { GoldBar, VIEWPORT, fadeUp } from "../../Practice/ui";
import { FARE_LINKS } from "../shared/types";
import { ClosingQaIllustrationSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();

  return (
    <section
      aria-label={data.headline}
      className="w-full pt-20 lg:pt-24 pb-0 text-white relative overflow-hidden font-['Outfit']"
      style={{
        background:
          "radial-gradient(ellipse at 12% 18%, rgba(99,102,241,0.2) 0%, transparent 50%), radial-gradient(ellipse at 88% 82%, rgba(201,154,46,0.18) 0%, transparent 50%), linear-gradient(135deg, #071A49 0%, #0B1D3A 50%, #16316A 100%)",
      }}
    >
      {/* Subtle architectural grid matching re-companies dark sections */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 80%)",
        }}
      />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-10 items-end">
        {/* Left Copy */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="self-center pb-14 lg:pb-20"
        >
          <h2
            className={`font-black text-white tracking-[-0.03em] ${
              language === "te"
                ? "text-[2.15rem] lg:text-[3rem] leading-[1.3]"
                : "text-[2.45rem] lg:text-[3.45rem] leading-[1.08]"
            }`}
          >
            {data.headline}
          </h2>
          <div className="mt-4 mb-5">
            <GoldBar center={false} />
          </div>
          <p className="text-[19px] lg:text-[22px] font-medium text-[#CBD5E1] leading-relaxed max-w-[500px]">
            {data.subtitle}
          </p>

          <div className="mt-8">
            <a
              href={FARE_LINKS.quiz}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[10px] font-extrabold text-[17.5px] text-[#0B1D3A] shadow-[0_12px_32px_-8px_rgba(201,154,46,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.98]"
              style={{
                background:
                  "linear-gradient(135deg, #E4C46A 0%, #D5AA45 55%, #C99A2E 100%)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent group-hover:animate-shimmer pointer-events-none"
              />
              <span className="relative z-10">{data.ctaLabel}</span>
              <ArrowForwardRoundedIcon
                sx={{ fontSize: 20 }}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

        {/* Right Q&A Conversation Illustration */}
        <div className="relative pt-24">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[2%] top-2 max-w-[47%] bg-white text-[#0B1D3A] rounded-[14px] rounded-bl-[3px] px-4 py-3 font-bold text-[16px] lg:text-[18.5px] leading-snug shadow-[0_12px_28px_rgba(7,26,73,0.35)] z-10"
          >
            {data.questionBubble}
          </motion.div>

          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{
              duration: 6,
              delay: 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[1%] top-11 max-w-[48%] bg-[#E4C46A] text-[#0B1D3A] rounded-[14px] rounded-br-[3px] px-4 py-3 font-extrabold text-[16px] lg:text-[18.5px] leading-snug shadow-[0_12px_28px_rgba(7,26,73,0.35)] z-10 flex items-start gap-2"
          >
            <VerifiedRoundedIcon
              sx={{ fontSize: 20, color: "#0B1D3A", marginTop: "2px" }}
            />
            <span>{data.answerBubble}</span>
          </motion.div>

          <ClosingQaIllustrationSvg className="w-full h-auto block" />
        </div>
      </div>
    </section>
  );
}
