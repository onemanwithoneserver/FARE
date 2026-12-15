import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import { EcosystemCardSceneSvg } from "../common/illustrations";
import {
  GlassButton,
  NavyButton,
  SectionHeading,
} from "../common/primitives";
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
        lead={data.headlineLead}
        accent={data.headlineAccent}
        subtitle={data.subtitle}
        telugu={language === "te"}
        mobile
      />

      {/* Central FARE Hub */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-[144px] h-[144px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-2"
          style={{
            background:
              "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
            boxShadow: "0 0 0 10px rgba(201,154,46,0.16)",
          }}
        >
          <img
            src={logoTrimmed}
            alt="FARE"
            className="w-[102px] h-auto brightness-0 invert"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
          {data.connectors.map((label, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-full bg-white/90 border border-[#C99A2E]/40 text-[#8A5A00] text-[11.5px] font-bold"
            >
              {label.text}
            </span>
          ))}
        </div>
      </div>

      {/* Role Cards Stack */}
      <div className="flex flex-col gap-5">
        {orderedCards.map((card) => (
          <article
            key={card.id}
            id={card.id}
            className="bg-white/95 border border-white rounded-[16px] overflow-hidden shadow-[0_12px_30px_-8px_rgba(11,29,58,0.12)] scroll-mt-[110px]"
          >
            <div
              className="w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
              }}
            >
              <EcosystemCardSceneSvg role={card.id} className="w-full h-auto block" />
            </div>

            <div className="p-5">
              <h3 className="text-[19.5px] font-extrabold text-[#0B1D3A] leading-tight">
                {card.title}
              </h3>
              <p className="text-[14px] font-medium text-[#546175] leading-relaxed mt-1.5 mb-4">
                {card.description}
              </p>

              <div className="flex flex-col gap-2.5">
                <NavyButton href={FARE_LINKS[card.id]} mobile full>
                  {card.primaryCta}
                </NavyButton>
                <GlassButton
                  onClick={() => onOpenPlan(card.id)}
                  mobile
                  full
                  className="gap-1.5"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <EventNoteRoundedIcon sx={{ fontSize: 16, color: "#C99A2E" }} />
                    <span>{card.secondaryCta}</span>
                  </span>
                </GlassButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
