import { motion } from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { useLanguage } from "../../context/LanguageContext";
import { GoldBar, VIEWPORT, fadeUp } from "../../Practice/ui";
import { FARE_LINKS } from "../shared/types";
import { AudienceIllustrationSvg } from "../shared/illustrations";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-12 px-5 font-['Outfit'] relative overflow-hidden"
      style={{
        background:
          "linear-gradient(155deg, #FFFFFF 0%, #F8FAFD 40%, #EEF4FF 100%)",
      }}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mb-6"
      >
        <h2
          className={`font-black text-[#0B1D3A] tracking-[-0.025em] ${
            language === "te"
              ? "text-[1.75rem] leading-[1.32]"
              : "text-[2rem] leading-[1.1]"
          }`}
        >
          {data.headlineLead}
          <span className="gold-gradient-text">{data.headlineAccent}</span>
        </h2>
        <div className="mt-2.5 mb-3">
          <GoldBar center={false} mobile />
        </div>
        <p className="text-[15px] font-medium text-[#475569] leading-relaxed">
          {data.subtitle}
        </p>
      </motion.div>

      <div className="flex flex-col gap-5">
        {data.cards.map((card) => (
          <article
            key={card.variant}
            className="bg-white rounded-[16px] border border-[#E6EBF3] shadow-sm overflow-hidden"
          >
            <div className="pt-4 px-4 bg-[#FAFBFF]">
              <AudienceIllustrationSvg
                variant={card.variant}
                className="w-full max-w-[320px] mx-auto h-auto block"
              />
            </div>
            <div className="border-t-[4px] border-[#C99A2E] p-5">
              <h3 className="text-[20px] font-black text-[#0B1D3A] leading-snug">
                {card.leftTitle}{" "}
                <span className="font-semibold text-[#8A5A00]">
                  {card.conjunction}
                </span>{" "}
                {card.rightTitle}
              </h3>
              <p className="text-[14.5px] font-medium text-[#475569] leading-relaxed mt-2">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-7 flex flex-col items-stretch gap-3">
        <a
          href={FARE_LINKS.quiz}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] font-bold text-[15.5px] text-white shadow-[0_10px_24px_-8px_rgba(11,29,58,0.5)]"
          style={{
            background: "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
          }}
        >
          <span>{data.ctaLabel}</span>
          <ArrowForwardRoundedIcon sx={{ fontSize: 19 }} />
        </a>

        <span className="inline-flex items-center justify-center gap-2 py-2 text-[14px] font-semibold text-[#475569]">
          <TranslateRoundedIcon sx={{ fontSize: 18, color: "#C99A2E" }} />
          <span>{data.availabilityNote}</span>
        </span>
      </div>
    </section>
  );
}
