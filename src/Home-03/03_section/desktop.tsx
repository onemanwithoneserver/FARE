import { motion } from "motion/react";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS } from "../common/types";
import { AudienceIllustrationSvg } from "../common/illustrations";
import {
  AmbientBackdrop,
  NavyButton,
  SectionHeading,
  TiltCard,
} from "../common/primitives";
import { BG_HERO, IN_VIEW, reveal, sequence } from "../common/tokens";
import { getData } from "./data";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-16 lg:py-22 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_HERO }}
    >
      <AmbientBackdrop grid arcs />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          subtitle={data.subtitle}
          telugu={language === "te"}
          split
        />

        {/* 3 Interactive 3D-Tilt Persona Cards */}
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {data.cards.map((card) => (
            <TiltCard
              key={card.variant}
              max={5}
              spotlight="rgba(201,154,46,0.14)"
              className="rounded-[20px] bg-white/95 backdrop-blur-xl border border-white/90 shadow-[0_18px_46px_-14px_rgba(11,29,58,0.14)] hover:shadow-[0_28px_60px_-16px_rgba(11,29,58,0.22)] transition-shadow duration-500 flex flex-col overflow-hidden"
            >
              <div className="relative pt-5 px-5 bg-gradient-to-b from-[#F4F7FB] to-white overflow-hidden">
                <span
                  className="absolute top-4 left-4 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-[0.15em] uppercase text-white shadow-sm"
                  style={{ backgroundColor: card.accentColor }}
                >
                  <AutoAwesomeRoundedIcon sx={{ fontSize: 12 }} />
                  {card.badge}
                </span>
                <AudienceIllustrationSvg
                  variant={card.variant}
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative z-10 border-t-[4px] border-[#C99A2E] p-6 lg:p-7 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3
                    className={`font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug ${
                      language === "te"
                        ? "text-[21px] lg:text-[23px]"
                        : "text-[22px] lg:text-[25px]"
                    }`}
                  >
                    {card.leftTitle}{" "}
                    <span className="font-semibold text-[#AA7A20]">
                      {card.conjunction}
                    </span>{" "}
                    {card.rightTitle}
                  </h3>
                  <p className="text-[15.5px] font-medium text-[#546175] leading-[1.65] mt-2.5">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[#0B1D3A]/[0.07] flex items-center gap-2 text-[12.5px] font-bold text-[#0B1D3A]/80">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: card.accentColor }}
                  />
                  <span>{card.pathTag}</span>
                </div>
              </div>
            </TiltCard>
          ))}
        </motion.div>

        {/* Bottom CTA Row */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="flex flex-wrap items-center gap-5 mt-10"
        >
          <NavyButton href={FARE_LINKS.quiz}>{data.ctaLabel}</NavyButton>

          <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0B1D3A]/10 shadow-xs text-[15px] font-semibold text-[#546175]">
            <TranslateRoundedIcon sx={{ fontSize: 18, color: "#C99A2E" }} />
            <span>{data.availabilityNote}</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
