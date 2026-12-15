import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS } from "../common/types";
import { AudienceIllustrationSvg } from "../common/illustrations";
import { AccentHairline, NavyButton, SectionHeading } from "../common/primitives";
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
        icon={<PeopleAltRoundedIcon sx={{ fontSize: 12 }} />}
        lead={data.headlineLead}
        accent={data.headlineAccent}
        telugu={language === "te"}
        mobile
      />

      <div className="flex flex-col gap-4">
        {data.cards.map((card, idx) => (
          <article
            key={card.variant}
            className="relative bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_28px_-8px_rgba(11,29,58,0.1)] overflow-hidden"
          >
            <AccentHairline
              gradient={`linear-gradient(90deg, ${card.accentColor} 0%, #C99A2E 100%)`}
            />
            <div className="relative h-[156px] pt-3 px-4 bg-[#F3F7FD] flex items-end justify-center border-b border-[#E6ECF5]">
              <span
                className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-[0.14em] uppercase text-white"
                style={{ backgroundColor: card.accentColor }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 10 }} />
                {card.badge}
              </span>
              <span
                aria-hidden="true"
                className="absolute top-2 right-3.5 text-[28px] font-black leading-none text-[#0B1D3A]/[0.05] select-none"
              >
                0{idx + 1}
              </span>
              <AudienceIllustrationSvg
                variant={card.variant}
                className="h-[142px] w-auto block"
              />
            </div>
            <div className="p-4">
              <h3 className="text-[18.5px] font-extrabold text-[#0B1D3A] leading-snug">
                {card.leftTitle}{" "}
                <span className="font-semibold text-[#AA7A20]">
                  {card.conjunction}
                </span>{" "}
                {card.rightTitle}
              </h3>
              <p className="text-[13.5px] font-medium text-[#546175] leading-relaxed mt-1.5">
                {card.description}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#E6ECF5] flex items-center gap-2 text-[11.5px] font-bold text-[#0B1D3A]/85">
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

      <div className="mt-6 flex flex-col items-stretch gap-3">
        <NavyButton href={FARE_LINKS.quiz} mobile full>
          {data.ctaLabel}
        </NavyButton>
        <span className="inline-flex items-center justify-center gap-2 py-1.5 text-[13px] font-semibold text-[#546175]">
          <TranslateRoundedIcon sx={{ fontSize: 16, color: "#C99A2E" }} />
          <span>{data.availabilityNote}</span>
        </span>
      </div>
    </section>
  );
}
