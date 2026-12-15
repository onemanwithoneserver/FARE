import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  HoverArrow,
  SectionHeading,
} from "../common/primitives";
import { BG_SOFT, IN_VIEW } from "../common/tokens";
import { getData, type EcosystemCardData } from "./data";

export default function Desktop() {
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
        initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
        whileInView={{
          opacity: isDimmed ? 0.85 : 1,
          y: 0,
          scale: 1,
        }}
        viewport={IN_VIEW}
        whileHover={reduce ? undefined : { y: -4 }}
        transition={{
          opacity: { duration: 0.25 },
          y: { type: "spring", stiffness: 220, damping: 22 },
          scale: { type: "spring", stiffness: 220, damping: 22 },
        }}
        className={`${
          absolutePositioned
            ? `absolute w-[352px] h-[242px] ${card.positionClass}`
            : "relative w-full"
        } bg-white rounded-[4px] overflow-hidden flex flex-col scroll-mt-[110px] border transition-colors duration-300 ${
          isHi
            ? "border-[#C99A2E] shadow-[0_22px_48px_-12px_rgba(201,154,46,0.36)] z-30"
            : "border-[#DCE5F2] shadow-[0_14px_34px_-10px_rgba(11,29,58,0.13)] z-20"
        }`}
      >
        <AccentHairline />
        <div
          className="h-[104px] overflow-hidden shrink-0 relative flex items-center border-b border-[#E6ECF5]"
          style={{
            background:
              "radial-gradient(circle at 25% 20%, rgba(201,154,46,0.16), transparent 55%), linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #0D2654 100%)",
          }}
        >
          <EcosystemCardSceneSvg
            role={card.id}
            className={`w-full h-full object-contain transition-transform duration-500 ${
              isHi ? "scale-[1.04]" : ""
            }`}
          />
        </div>

        <div className="p-4 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-[17.5px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-tight">
              {card.title}
            </h3>
            <p className="mt-1 text-[13px] font-medium text-[#546175] leading-[1.38] line-clamp-2">
              {card.description}
            </p>
          </div>

          <div className="mt-2.5 flex justify-end">
            <a
              href={FARE_LINKS[card.id]}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative overflow-hidden w-fit inline-flex items-center justify-center gap-1.5 h-[36px] px-4 rounded-[4px] font-semibold text-[12px] text-white whitespace-nowrap bg-gradient-to-br from-[#16316A] to-[#0B1D3A] hover:from-[#1E3F85] hover:to-[#0F274D] shadow-[0_6px_14px_-4px_rgba(11,29,58,0.38)] transition-all"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 pointer-events-none"
              />
              <span className="relative">{card.primaryCta}</span>
              <span className="relative shrink-0">
                <HoverArrow size={14} nestedGroup />
              </span>
            </a>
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

                                                              
        <div className="hidden lg:flex justify-center">
          <div className="relative w-[1140px] h-[552px] shrink-0 origin-top lg:scale-[0.84] xl:scale-[0.95] 2xl:scale-100 lg:-mb-[88px] xl:-mb-[28px] 2xl:mb-0">
            <EcosystemLinesSvg
              activeRole={hoveredRole}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

                                                          
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={IN_VIEW}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[176px] h-[116px] z-10"
            >
                                                                
              {!reduce && (
                <>
                  <span
                    aria-hidden="true"
                    className="h3-hub-radar absolute inset-0 rounded-[4px] border border-[#C99A2E]/60 pointer-events-none"
                  />
                  <span
                    aria-hidden="true"
                    className="h3-hub-radar absolute inset-0 rounded-[4px] border border-[#C99A2E]/40 pointer-events-none"
                    style={{ animationDelay: "1.8s" }}
                  />
                </>
              )}

                                                      
              <div className="relative w-full h-full rounded-[4px] p-[2px] shadow-[0_22px_50px_-10px_rgba(7,26,73,0.48)] overflow-hidden">
                <motion.div
                  aria-hidden="true"
                  animate={reduce ? undefined : { rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[80%]"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent 0 55%, #C99A2E 78%, #F3D98B 88%, transparent 100%)",
                  }}
                />
                <div
                  className="relative w-full h-full rounded-[4px] flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, #16316A 0%, #0B1D3A 58%, #071A49 100%)",
                  }}
                >
                  <motion.img
                    src={logoTrimmed}
                    alt="FARE"
                    animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[116px] h-auto brightness-0 invert"
                  />
                </div>
              </div>
            </motion.div>

                                                  
            {data.cards.map((card) => renderCard(card, true))}

                                                                          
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

                                      
        <div className="lg:hidden flex flex-col items-center gap-5">
          <div
            className="w-[156px] h-[96px] rounded-[4px] border-[2px] border-[#C99A2E] flex items-center justify-center my-1 shadow-[0_14px_32px_-8px_rgba(7,26,73,0.4)]"
            style={{
              background:
                "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
            }}
          >
            <img
              src={logoTrimmed}
              alt="FARE"
              className="w-[104px] h-auto brightness-0 invert"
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
