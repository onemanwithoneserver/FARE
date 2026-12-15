import { motion } from "motion/react";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { GoldBar, VIEWPORT, fadeUp } from "../../Practice/ui";
import { FARE_LINKS, type PlanTabKey } from "../shared/types";
import { EcosystemCardSceneSvg } from "../shared/illustrations";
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
      className="w-full py-12 px-5 bg-white font-['Outfit']"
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
              ? "text-[1.65rem] leading-[1.32]"
              : "text-[1.95rem] leading-[1.1]"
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

      {/* Central FARE Hub Orb */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-[152px] h-[152px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-3"
          style={{
            background:
              "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
            boxShadow: "0 0 0 10px rgba(201,154,46,0.16)",
          }}
        >
          <img
            src={logoTrimmed}
            alt="FARE"
            className="w-[108px] h-auto brightness-0 invert"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 mt-3">
          {data.connectors.map((label, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-full bg-[#FBF5E7] border border-[#E4C46A]/50 text-[#8A5A00] text-[11.5px] font-bold"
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
            className="bg-white border border-[#E6EBF3] rounded-[16px] overflow-hidden shadow-sm scroll-mt-[84px]"
          >
            <div
              className="w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
              }}
            >
              <EcosystemCardSceneSvg
                role={card.id}
                className="w-full h-auto block"
              />
            </div>

            <div className="p-5">
              <h3 className="text-[20px] font-black text-[#0B1D3A] leading-tight">
                {card.title}
              </h3>
              <p className="text-[14.5px] font-medium text-[#475569] leading-relaxed mt-1.5 mb-4">
                {card.description}
              </p>

              <div className="flex flex-col gap-2.5">
                <a
                  href={FARE_LINKS[card.id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-[8px] font-bold text-[14.5px] text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
                  }}
                >
                  <span>{card.primaryCta}</span>
                  <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenPlan(card.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-[8px] bg-white border border-[#CBD5E1] text-[#0B1D3A] font-bold text-[14.5px] cursor-pointer active:bg-[#FBF5E7]"
                >
                  <EventNoteRoundedIcon
                    sx={{ fontSize: 16, color: "#C99A2E" }}
                  />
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
