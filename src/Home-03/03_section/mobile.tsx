import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS } from "../common/types";
import { AudienceIllustrationSvg } from "../common/illustrations";
import { NavyButton, SectionHeading } from "../common/primitives";
import { BG_HERO } from "../common/tokens";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-12 px-5 font-['Outfit'] relative overflow-hidden"
      style={{ background: BG_HERO }}
    >
      <SectionHeading
        eyebrow={data.eyebrow}
        lead={data.headlineLead}
        accent={data.headlineAccent}
        subtitle={data.subtitle}
        telugu={language === "te"}
        mobile
      />

      <div className="flex flex-col gap-5">
        {data.cards.map((card) => (
          <article
            key={card.variant}
            className="bg-white/95 rounded-[16px] border border-white shadow-[0_12px_30px_-8px_rgba(11,29,58,0.1)] overflow-hidden"
          >
            <div className="relative pt-4 px-4 bg-[#F4F7FB]">
              <span
                className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold tracking-[0.14em] uppercase text-white"
                style={{ backgroundColor: card.accentColor }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 11 }} />
                {card.badge}
              </span>
              <AudienceIllustrationSvg
                variant={card.variant}
                className="w-full max-w-[300px] mx-auto h-auto block"
              />
            </div>
            <div className="border-t-[4px] border-[#C99A2E] p-5">
              <h3 className="text-[19px] font-extrabold text-[#0B1D3A] leading-snug">
                {card.leftTitle}{" "}
                <span className="font-semibold text-[#AA7A20]">
                  {card.conjunction}
                </span>{" "}
                {card.rightTitle}
              </h3>
              <p className="text-[14px] font-medium text-[#546175] leading-relaxed mt-1.5">
                {card.description}
              </p>
              <div className="mt-3.5 pt-2.5 border-t border-[#0B1D3A]/[0.07] flex items-center gap-2 text-[12px] font-bold text-[#0B1D3A]/80">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: card.accentColor }}
                />
                <span>{card.pathTag}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-7 flex flex-col items-stretch gap-3">
        <NavyButton href={FARE_LINKS.quiz} mobile full>
          {data.ctaLabel}
        </NavyButton>
        <span className="inline-flex items-center justify-center gap-2 py-2 text-[13.5px] font-semibold text-[#546175]">
          <TranslateRoundedIcon sx={{ fontSize: 17, color: "#C99A2E" }} />
          <span>{data.availabilityNote}</span>
        </span>
      </div>
    </section>
  );
}
