import HubRoundedIcon from "@mui/icons-material/HubRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS } from "../common/types";
import { EcosystemCardSceneSvg } from "../common/illustrations";
import { AccentHairline, HoverArrow, SectionHeading } from "../common/primitives";
import { BG_SOFT } from "../common/tokens";
import { getData } from "./data";

export default function Mobile() {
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

                                     
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-[152px] h-[92px] rounded-[4px] border-[2px] border-[#C99A2E] flex items-center justify-center my-1 shadow-[0_14px_30px_-8px_rgba(7,26,73,0.4)]"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #16316A 0%, #0B1D3A 58%, #071A49 100%)",
          }}
        >
          <img
            src={logoTrimmed}
            alt="FARE"
            className="w-[98px] h-auto brightness-0 invert"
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

                                              
      <div className="flex flex-col gap-3.5">
        {orderedCards.map((card) => (
          <article
            key={card.id}
            id={card.id}
            className="relative bg-white border border-[#DCE5F2] rounded-[4px] overflow-hidden shadow-[0_12px_28px_-8px_rgba(11,29,58,0.11)] scroll-mt-[110px]"
          >
            <AccentHairline />
            <div
              className="w-full h-[96px] overflow-hidden flex items-center border-b border-[#E6ECF5]"
              style={{
                background:
                  "radial-gradient(circle at 25% 20%, rgba(201,154,46,0.16), transparent 55%), linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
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

              <div className="mt-3 flex justify-end">
                <a
                  href={FARE_LINKS[card.id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-fit inline-flex items-center justify-center gap-1.5 h-[38px] px-4 rounded-[4px] bg-gradient-to-br from-[#16316A] to-[#0B1D3A] text-white font-semibold text-[12.5px] whitespace-nowrap shadow-xs"
                >
                  <span>{card.primaryCta}</span>
                  <HoverArrow size={14} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
