import { motion } from "motion/react";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS } from "../common/types";
import { AudienceIllustrationSvg } from "../common/illustrations";
import {
  AccentHairline,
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
      className="w-full py-14 lg:py-18 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_HERO }}
    >
      <AmbientBackdrop grid arcs={false} />

      <div className="max-w-[1220px] mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          icon={<PeopleAltRoundedIcon sx={{ fontSize: 13 }} />}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          telugu={language === "te"}
          compact
        />

        {/* 3 Compact, Aligned Single-Screen Persona Cards */}
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {data.cards.map((card, idx) => (
            <TiltCard
              key={card.variant}
              max={5}
              spotlight="rgba(201,154,46,0.14)"
              className="rounded-[4px] bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/65 shadow-[0_14px_38px_-12px_rgba(11,29,58,0.11)] hover:shadow-[0_24px_54px_-14px_rgba(11,29,58,0.2)] transition-all duration-300 flex flex-col overflow-hidden"
            >
              <AccentHairline
                gradient={`linear-gradient(90deg, ${card.accentColor} 0%, #C99A2E 100%)`}
              />

              <div className="relative h-[178px] pt-4 px-5 bg-gradient-to-b from-[#F3F7FD] to-white flex items-end justify-center overflow-hidden border-b border-[#E6ECF5]">
                <span
                  className="absolute top-3.5 left-4 z-10 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold tracking-[0.15em] uppercase text-white shadow-xs"
                  style={{ backgroundColor: card.accentColor }}
                >
                  <AutoAwesomeRoundedIcon sx={{ fontSize: 11 }} />
                  {card.badge}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-4 text-[34px] font-black leading-none text-[#0B1D3A]/[0.05] select-none"
                >
                  0{idx + 1}
                </span>
                <AudienceIllustrationSvg
                  variant={card.variant}
                  className="h-[162px] w-auto block transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative z-10 p-5 lg:p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3
                    className={`font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug ${
                      language === "te"
                        ? "text-[19.5px] lg:text-[21px]"
                        : "text-[20px] lg:text-[22px]"
                    }`}
                  >
                    {card.leftTitle}{" "}
                    <span className="font-semibold text-[#AA7A20]">
                      {card.conjunction}
                    </span>{" "}
                    {card.rightTitle}
                  </h3>
                  <p className="text-[14.5px] font-medium text-[#546175] leading-[1.6] mt-2">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6ECF5] flex items-center gap-2 text-[12px] font-bold text-[#0B1D3A]/85">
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

        {/* Centered Bottom CTA Row */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="flex flex-wrap items-center justify-center gap-4 mt-9"
        >
          <NavyButton href={FARE_LINKS.quiz}>{data.ctaLabel}</NavyButton>

          <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#DCE5F2] shadow-[0_4px_12px_rgba(11,29,58,0.04)] text-[14px] font-semibold text-[#546175]">
            <TranslateRoundedIcon sx={{ fontSize: 17, color: "#C99A2E" }} />
            <span>{data.availabilityNote}</span>
          </span>
        </motion.div>
      </div>
    </section>
  );
}
