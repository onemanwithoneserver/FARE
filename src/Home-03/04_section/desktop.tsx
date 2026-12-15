import { motion } from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { useLanguage } from "../../context/LanguageContext";
import {
  CARD_BASE,
  CARD_HOVER,
  GoldBar,
  VIEWPORT,
  fadeUp,
  staggerContainer,
} from "../../Practice/ui";
import { FARE_LINKS } from "../shared/types";
import { AudienceIllustrationSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-20 lg:py-24 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{
        background:
          "linear-gradient(135deg, #FFFFFF 0%, #F8FAFD 45%, #EEF4FF 100%)",
      }}
    >
      {/* Subtle architectural grid & ambient glow matching re-companies */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#0B1D3A 1px, transparent 1px), linear-gradient(90deg, #0B1D3A 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-[10%] right-[-5%] w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(201,154,46,0.1)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[5%] left-[-5%] w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: "rgba(99,102,241,0.1)" }}
      />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Split Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <h2
              className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
                language === "te"
                  ? "text-[2.2rem] lg:text-[3.1rem] leading-[1.28]"
                  : "text-[2.4rem] lg:text-[3.5rem] leading-[1.08]"
              }`}
            >
              {data.headlineLead}
              <span className="gold-gradient-text">{data.headlineAccent}</span>
            </h2>
            <div className="mt-3">
              <GoldBar center={false} />
            </div>
          </div>

          <p className="text-[19px] lg:text-[21px] font-medium text-[#475569] leading-relaxed max-w-[440px]">
            {data.subtitle}
          </p>
        </motion.div>

        {/* 3 Audience Cards */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {data.cards.map((card) => (
            <motion.article
              key={card.variant}
              variants={fadeUp}
              className={`${CARD_BASE} ${CARD_HOVER} flex flex-col overflow-hidden`}
            >
              <div className="pt-5 px-5 bg-gradient-to-b from-[#FAFBFF] to-white">
                <AudienceIllustrationSvg
                  variant={card.variant}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t-[4px] border-[#C99A2E] p-6 lg:p-7 flex-1 bg-white">
                <h3
                  className={`font-black text-[#0B1D3A] leading-snug ${
                    language === "te"
                      ? "text-[22px] lg:text-[24px]"
                      : "text-[23px] lg:text-[26px]"
                  }`}
                >
                  {card.leftTitle}{" "}
                  <span className="font-semibold text-[#8A5A00]">
                    {card.conjunction}
                  </span>{" "}
                  {card.rightTitle}
                </h3>
                <p className="text-[16px] font-medium text-[#475569] leading-relaxed mt-2.5">
                  {card.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom CTA Row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-wrap items-center gap-6 mt-10"
        >
          <a
            href={FARE_LINKS.quiz}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[10px] font-bold text-[17px] text-white shadow-[0_10px_28px_-10px_rgba(11,29,58,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
            }}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent group-hover:animate-shimmer pointer-events-none"
            />
            <span className="relative z-10">{data.ctaLabel}</span>
            <ArrowForwardRoundedIcon
              sx={{ fontSize: 20 }}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#E6EBF3] shadow-sm text-[16px] font-semibold text-[#475569]">
            <TranslateRoundedIcon sx={{ fontSize: 19, color: "#C99A2E" }} />
            <span>{data.availabilityNote}</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
