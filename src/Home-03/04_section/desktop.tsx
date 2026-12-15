import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import {
  EcosystemCardSceneSvg,
  EcosystemLinesSvg,
} from "../common/illustrations";
import { AmbientBackdrop, SectionHeading } from "../common/primitives";
import { BG_SOFT, IN_VIEW } from "../common/tokens";
import { getData, type EcosystemCardData } from "./data";

interface DesktopProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Desktop({ onOpenPlan }: DesktopProps) {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [hoveredRole, setHoveredRole] = useState<PlanTabKey | null>(null);

  const activeCardObj = data.cards.find((c) => c.id === hoveredRole);

  const renderCard = (card: EcosystemCardData, absolutePositioned: boolean) => {
    const isHi = hoveredRole === card.id;
    const isDimmed = hoveredRole !== null && !isHi;
    return (
      <motion.article
        key={card.id}
        id={card.id}
        onMouseEnter={() => setHoveredRole(card.id)}
        onMouseLeave={() => setHoveredRole(null)}
        whileHover={reduce ? undefined : { y: -4 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className={`${
          absolutePositioned
            ? `absolute w-[440px] h-[366px] ${card.positionClass}`
            : "w-full"
        } bg-white/95 backdrop-blur-xl rounded-[18px] overflow-hidden flex flex-col scroll-mt-[110px] border transition-all duration-300 ${
          isHi
            ? "border-[#C99A2E] shadow-[0_24px_54px_-14px_rgba(201,154,46,0.34)] z-30"
            : "border-white/90 shadow-[0_14px_38px_-12px_rgba(11,29,58,0.14)] z-20"
        } ${isDimmed ? "opacity-85" : "opacity-100"}`}
      >
        <div
          className="h-[176px] overflow-hidden shrink-0 relative"
          style={{
            background:
              "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
          }}
        >
          <EcosystemCardSceneSvg
            role={card.id}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHi ? "scale-[1.04]" : ""
            }`}
          />
        </div>

        <div className="p-5 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-[22px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-tight">
              {card.title}
            </h3>
            <p className="mt-1.5 text-[15px] font-medium text-[#546175] leading-[1.45] min-h-[2.8em]">
              {card.description}
            </p>
          </div>

          <div className="flex flex-wrap xl:flex-nowrap gap-2 mt-3.5">
            <a
              href={FARE_LINKS[card.id]}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative overflow-hidden flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[9px] font-semibold text-[14px] text-white whitespace-nowrap bg-[#0B1D3A] hover:bg-[#19385E] shadow-[0_6px_16px_-4px_rgba(11,29,58,0.35)] transition-all"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 pointer-events-none"
              />
              <span className="relative">{card.primaryCta}</span>
              <ArrowForwardRoundedIcon
                sx={{ fontSize: 16 }}
                className="relative transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
            </a>

            <button
              type="button"
              onClick={() => onOpenPlan(card.id)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-[9px] bg-[#F8FAFD] border border-[#0B1D3A]/12 hover:border-[#C99A2E] hover:bg-[#FBF5E7] text-[#0B1D3A] hover:text-[#8A5A00] font-semibold text-[14px] whitespace-nowrap transition-all cursor-pointer"
            >
              <EventNoteRoundedIcon sx={{ fontSize: 16, color: "#C99A2E" }} />
              <span>{card.secondaryCta}</span>
            </button>
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="join"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-16 lg:py-22 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_SOFT }}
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

        {/* Large Desktop Radial Network (xl+) */}
        <div className="hidden xl:flex justify-center">
          <div className="relative w-[1312px] h-[836px] shrink-0 origin-top xl:scale-[0.9] 2xl:scale-100 xl:-mb-[84px] 2xl:mb-0">
            <EcosystemLinesSvg
              activeRole={hoveredRole}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Central FARE Hub Orb with rotating conic gold halo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={IN_VIEW}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="absolute left-[518px] top-[280px] w-[276px] h-[276px] rounded-full p-[5px] z-10 shadow-[0_0_0_18px_rgba(201,154,46,0.14),0_28px_64px_-12px_rgba(7,26,73,0.48)] overflow-hidden"
            >
              <motion.div
                aria-hidden="true"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-[60%]"
                style={{
                  background:
                    "conic-gradient(from 0deg, #C99A2E 0%, #E8CA74 25%, #8A5A00 50%, #E4C46A 75%, #C99A2E 100%)",
                }}
              />
              <div
                className="relative w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 35% 30%, #16316A 0%, #0B1D3A 55%, #071A49 100%)",
                }}
              >
                <motion.img
                  src={logoTrimmed}
                  alt="FARE"
                  animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[194px] h-auto brightness-0 invert"
                />
              </div>
            </motion.div>

            {/* 4 Corner Role Cards */}
            {data.cards.map((card) => renderCard(card, true))}

            {/* 4 Floating Relationship Pills (highlight on card hover) */}
            {data.connectors.map((label, idx) => {
              const highlighted = activeCardObj?.connectedLabels.includes(idx);
              return (
                <span
                  key={idx}
                  style={{ left: label.left, top: label.top }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-1.5 font-bold text-[15px] whitespace-nowrap z-25 transition-all duration-300 ${
                    highlighted
                      ? "bg-[#0B1D3A] text-[#E4C46A] border border-[#C99A2E] scale-108 shadow-[0_10px_24px_rgba(11,29,58,0.28)]"
                      : "bg-white/95 backdrop-blur-md text-[#8A5A00] border border-[#C99A2E]/40 shadow-sm"
                  }`}
                >
                  {label.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Medium Desktop / Tablet Grid (< xl) */}
        <div className="xl:hidden flex flex-col items-center gap-6">
          <div
            className="w-[176px] h-[176px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-2"
            style={{
              background:
                "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
              boxShadow: "0 0 0 12px rgba(201,154,46,0.16)",
            }}
          >
            <img
              src={logoTrimmed}
              alt="FARE"
              className="w-[126px] h-auto brightness-0 invert"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {data.connectors.map((label, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1 rounded-full bg-white/90 border border-[#C99A2E]/40 text-[#8A5A00] text-[13px] font-bold shadow-xs"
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
