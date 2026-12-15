import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS, type PlanTabKey } from "../common/types";
import {
  EcosystemCardSceneSvg,
  EcosystemLinesSvg,
} from "../common/illustrations";
import {
  AccentHairline,
  AmbientBackdrop,
  SectionHeading,
} from "../common/primitives";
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
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`${
          absolutePositioned
            ? `absolute w-[352px] h-[212px] ${card.positionClass}`
            : "relative w-full"
        } bg-white rounded-[4px] overflow-hidden flex flex-col scroll-mt-[110px] border transition-all duration-300 ${
          isHi
            ? "border-[#C99A2E] shadow-[0_22px_48px_-12px_rgba(201,154,46,0.36)] z-30"
            : "border-[#DCE5F2] shadow-[0_14px_34px_-10px_rgba(11,29,58,0.13)] z-20"
        } ${isDimmed ? "opacity-85" : "opacity-100"}`}
      >
        <AccentHairline />
        <div
          className="h-[78px] overflow-hidden shrink-0 relative flex items-center"
          style={{
            background:
              "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
          }}
        >
          <EcosystemCardSceneSvg
            role={card.id}
            className={`w-full h-full object-contain transition-transform duration-500 ${
              isHi ? "scale-[1.05]" : ""
            }`}
          />
        </div>

        <div className="p-3.5 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-[17.5px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-tight">
              {card.title}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#546175] leading-[1.38] line-clamp-2">
              {card.description}
            </p>
          </div>

          <div className="flex items-center gap-1.5 mt-2.5">
            <a
              href={FARE_LINKS[card.id]}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative overflow-hidden flex-1 inline-flex items-center justify-center gap-1 h-[34px] px-2.5 rounded-[4px] font-semibold text-[11.5px] text-white whitespace-nowrap bg-gradient-to-br from-[#16316A] to-[#0B1D3A] hover:from-[#1E3F85] hover:to-[#0F274D] shadow-[0_6px_14px_-4px_rgba(11,29,58,0.38)] transition-all"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 pointer-events-none"
              />
              <span className="relative">{card.primaryCta}</span>
              <ArrowForwardRoundedIcon
                sx={{ fontSize: 13 }}
                className="relative shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
            </a>

            <button
              type="button"
              onClick={() => onOpenPlan(card.id)}
              className="shrink-0 inline-flex items-center justify-center gap-1 h-[34px] px-2.5 rounded-[4px] bg-[#F8FAFD] border border-[#DCE5F2] hover:border-[#C99A2E] hover:bg-[#FBF5E7] text-[#0B1D3A] hover:text-[#8A5A00] font-semibold text-[11.5px] whitespace-nowrap transition-all cursor-pointer"
            >
              <EventNoteRoundedIcon sx={{ fontSize: 13, color: "#C99A2E" }} />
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
      className="w-full py-12 lg:py-16 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_SOFT }}
    >
      <AmbientBackdrop grid arcs={false} />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          icon={<HubRoundedIcon sx={{ fontSize: 13 }} />}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          telugu={language === "te"}
          compact
        />

        {/* Single-Screen Circular Orbital Ecosystem (lg+) */}
        <div className="hidden lg:flex justify-center">
          <div className="relative w-[1140px] h-[520px] shrink-0 origin-top lg:scale-[0.84] xl:scale-[0.95] 2xl:scale-100 lg:-mb-[84px] xl:-mb-[26px] 2xl:mb-0">
            <EcosystemLinesSvg
              activeRole={hoveredRole}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Central FARE Hub Circle */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={IN_VIEW}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[144px] h-[144px] rounded-full p-[4px] z-10 shadow-[0_0_0_12px_rgba(201,154,46,0.14),0_22px_48px_-10px_rgba(7,26,73,0.48)] overflow-hidden"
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
                    "radial-gradient(circle at 35% 30%, #16316A 0%, #0B1D3A 58%, #071A49 100%)",
                }}
              >
                <motion.img
                  src={logoTrimmed}
                  alt="FARE"
                  animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-[100px] h-auto brightness-0 invert"
                />
              </div>
            </motion.div>

            {/* 4 Compact Aligned Corner Cards */}
            {data.cards.map((card) => renderCard(card, true))}

            {/* 4 Orbital Pills Seated Directly at 12, 3, 6, 9 o'clock */}
            {data.connectors.map((label, idx) => {
              const highlighted = activeCardObj?.connectedLabels.includes(idx);
              return (
                <span
                  key={idx}
                  style={{ left: label.left, top: label.top }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3.5 py-1 font-bold text-[12.5px] whitespace-nowrap z-25 transition-all duration-300 ${
                    highlighted
                      ? "bg-[#0B1D3A] text-[#E4C46A] border border-[#C99A2E] scale-105 shadow-[0_10px_22px_rgba(11,29,58,0.3)]"
                      : "bg-white text-[#8A5A00] border border-[#C99A2E]/45 shadow-[0_4px_12px_rgba(11,29,58,0.06)]"
                  }`}
                >
                  {label.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Tablet Fallback (< lg) */}
        <div className="lg:hidden flex flex-col items-center gap-5">
          <div
            className="w-[136px] h-[136px] rounded-full border-[4px] border-[#C99A2E] flex items-center justify-center my-1"
            style={{
              background:
                "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
              boxShadow: "0 0 0 10px rgba(201,154,46,0.16)",
            }}
          >
            <img
              src={logoTrimmed}
              alt="FARE"
              className="w-[96px] h-auto brightness-0 invert"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {data.connectors.map((label, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-white border border-[#C99A2E]/40 text-[#8A5A00] text-[12px] font-bold shadow-xs"
              >
                {label.text}
              </span>
            ))}
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[...data.cards]
              .sort((a, b) => a.mobileOrder - b.mobileOrder)
              .map((card) => renderCard(card, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
