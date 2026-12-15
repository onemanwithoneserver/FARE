import { motion } from "motion/react";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { GoldBar, VIEWPORT, fadeUp } from "../../Practice/ui";
import { FARE_LINKS, type PlanTabKey } from "../shared/types";
import {
  EcosystemCardSceneSvg,
  EcosystemLinesSvg,
} from "../shared/illustrations";
import { getData, type EcosystemCardData } from "./data";

interface DesktopProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Desktop({ onOpenPlan }: DesktopProps) {
  const { language } = useLanguage();
  const data = getData(language);

  const renderCard = (card: EcosystemCardData, absolutePositioned: boolean) => (
    <article
      key={card.id}
      id={card.id}
      className={`${
        absolutePositioned
          ? `absolute w-[440px] h-[366px] ${card.positionClass}`
          : "w-full"
      } bg-white border border-[#E6EBF3] rounded-[16px] overflow-hidden shadow-[0_8px_28px_rgba(11,29,58,0.08)] hover:shadow-[0_20px_44px_-16px_rgba(11,29,58,0.2)] transition-all duration-300 flex flex-col scroll-mt-[110px]`}
    >
      <div
        className="h-[176px] overflow-hidden shrink-0"
        style={{
          background:
            "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
        }}
      >
        <EcosystemCardSceneSvg
          role={card.id}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-[23px] font-black text-[#0B1D3A] leading-tight">
            {card.title}
          </h3>
          <p className="mt-1.5 text-[15.5px] font-medium text-[#475569] leading-[1.45] min-h-[2.85em]">
            {card.description}
          </p>
        </div>

        <div className="flex flex-wrap xl:flex-nowrap gap-2 mt-3.5">
          <a
            href={FARE_LINKS[card.id]}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[8px] font-bold text-[14.5px] text-white whitespace-nowrap shadow-[0_6px_16px_-6px_rgba(11,29,58,0.45)] transition-all hover:brightness-110"
            style={{
              background: "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
            }}
          >
            <span>{card.primaryCta}</span>
            <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
          </a>

          <button
            type="button"
            onClick={() => onOpenPlan(card.id)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[8px] bg-white border border-[#CBD5E1] hover:border-[#C99A2E] hover:bg-[#FBF5E7] text-[#0B1D3A] hover:text-[#8A5A00] font-bold text-[14.5px] whitespace-nowrap transition-all cursor-pointer"
          >
            <EventNoteRoundedIcon sx={{ fontSize: 16, color: "#C99A2E" }} />
            <span>{card.secondaryCta}</span>
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="join"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-20 lg:py-24 bg-white relative overflow-hidden font-['Outfit']"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Split Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-[760px]">
            <h2
              className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
                language === "te"
                  ? "text-[2rem] lg:text-[2.85rem] leading-[1.3]"
                  : "text-[2.4rem] lg:text-[3.4rem] leading-[1.08]"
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

        {/* Large Desktop Radial Hub-and-Spoke Layout (xl+) */}
        <div className="hidden xl:flex justify-center">
          <div className="relative w-[1312px] h-[836px] shrink-0 origin-top xl:scale-[0.9] 2xl:scale-100 xl:-mb-[84px] 2xl:mb-0">
            <EcosystemLinesSvg className="absolute inset-0 w-full h-full pointer-events-none" />

            {/* Central FARE Hub Orb */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6 }}
              className="absolute left-[518px] top-[280px] w-[276px] h-[276px] rounded-full border-[5px] border-[#C99A2E] flex items-center justify-center z-10"
              style={{
                background:
                  "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
                boxShadow:
                  "0 0 0 18px rgba(201,154,46,0.16), 0 24px 60px -12px rgba(7,26,73,0.45)",
              }}
            >
              <img
                src={logoTrimmed}
                alt="FARE"
                className="w-[196px] h-auto brightness-0 invert"
              />
            </motion.div>

            {/* 4 Corner Role Cards */}
            {data.cards.map((card) => renderCard(card, true))}

            {/* 4 Floating Relationship Labels */}
            {data.connectors.map((label, idx) => (
              <span
                key={idx}
                style={{ left: label.left, top: label.top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 bg-white border border-[#E4C46A]/50 shadow-sm rounded-full px-4 py-1.5 text-[#8A5A00] font-bold text-[16px] whitespace-nowrap z-20"
              >
                {label.text}
              </span>
            ))}
          </div>
        </div>

        {/* Tablet / Medium Desktop Fallback Grid (< xl) */}
        <div className="xl:hidden flex flex-col items-center gap-6">
          <div
            className="w-[184px] h-[184px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-2"
            style={{
              background:
                "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
              boxShadow: "0 0 0 12px rgba(201,154,46,0.16)",
            }}
          >
            <img
              src={logoTrimmed}
              alt="FARE"
              className="w-[132px] h-auto brightness-0 invert"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {data.connectors.map((label, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1 rounded-full bg-[#FBF5E7] border border-[#E4C46A]/50 text-[#8A5A00] text-[13.5px] font-bold"
              >
                {label.text}
              </span>
            ))}
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...data.cards]
              .sort((a, b) => a.mobileOrder - b.mobileOrder)
              .map((card) => renderCard(card, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
