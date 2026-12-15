import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import { EcosystemCardSceneSvg } from "../common/illustrations";
import { AccentHairline, SectionHeading } from "../common/primitives";
import { BG_SOFT } from "../common/tokens";
import { getData } from "./data";

interface MobileProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Mobile({ onOpenPlan }: MobileProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const orderedCards = [...data.cards].sort(
    (a, b) => a.mobileOrder - b.mobileOrder
  );

  return (
    <section
      id="join"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-12 px-5 font-['Outfit']"
      style={{ background: BG_SOFT }}
    >
      <SectionHeading
        eyebrow={data.eyebrow}
        icon={<HubRoundedIcon sx={{ fontSize: 12 }} />}
        lead={data.headlineLead}
        accent={data.headlineAccent}
        telugu={language === "te"}
        mobile
      />

      {/* Central FARE Hub Circle */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-[126px] h-[126px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-1"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #16316A 0%, #0B1D3A 58%, #071A49 100%)",
            boxShadow: "0 0 0 10px rgba(201,154,46,0.16)",
          }}
        >
          <img
            src={logoTrimmed}
            alt="FARE"
            className="w-[88px] h-auto brightness-0 invert"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
          {data.connectors.map((label, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-full bg-white border border-[#C99A2E]/40 text-[#8A5A00] text-[11px] font-bold"
            >
              {label.text}
            </span>
          ))}
        </div>
      </div>

      {/* Compact Aligned Role Cards Stack */}
      <div className="flex flex-col gap-3.5">
        {orderedCards.map((card) => (
          <article
            key={card.id}
            id={card.id}
            className="relative bg-white border border-[#DCE5F2] rounded-[4px] overflow-hidden shadow-[0_12px_28px_-8px_rgba(11,29,58,0.11)] scroll-mt-[110px]"
          >
            <AccentHairline />
            <div
              className="w-full h-[76px] overflow-hidden flex items-center"
              style={{
                background:
                  "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
              }}
            >
              <EcosystemCardSceneSvg
                role={card.id}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-4">
              <h3 className="text-[17.5px] font-extrabold text-[#0B1D3A] leading-tight">
                {card.title}
              </h3>
              <p className="text-[13px] font-medium text-[#546175] leading-relaxed mt-1 mb-3">
                {card.description}
              </p>

              <div className="flex items-center gap-2">
                <a
                  href={FARE_LINKS[card.id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1 h-[36px] px-2.5 rounded-[4px] bg-gradient-to-br from-[#16316A] to-[#0B1D3A] text-white font-semibold text-[12px] whitespace-nowrap shadow-xs"
                >
                  <span className="truncate">{card.primaryCta}</span>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenPlan(card.id)}
                  className="shrink-0 inline-flex items-center justify-center gap-1 h-[36px] px-2.5 rounded-[4px] bg-[#F8FAFD] border border-[#DCE5F2] text-[#0B1D3A] font-semibold text-[12px] whitespace-nowrap cursor-pointer"
                >
                  <EventNoteRoundedIcon sx={{ fontSize: 14, color: "#C99A2E" }} />
                  <span>{card.secondaryCta}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
