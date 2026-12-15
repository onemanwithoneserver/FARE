import { useState } from "react";
import { motion } from "motion/react";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import { useLanguage } from "../../context/LanguageContext";
import { AudienceIllustrationSvg } from "../common/illustrations";
import {
  AccentHairline,
  AmbientBackdrop,
  SectionHeading,
  TiltCard,
} from "../common/primitives";
import { BG_HERO, IN_VIEW, sequence } from "../common/tokens";
import { getData } from "./data";

const HALO_COLORS: Record<"experienced" | "employee" | "student", string> = {
  experienced: "#D8E7FF",
  employee: "#D8F6EA",
  student: "#E6E0FF",
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const [focusMap, setFocusMap] = useState<
    Record<string, "left" | "right" | null>
  >({});

  const setCardFocus = (variant: string, side: "left" | "right" | null) => {
    setFocusMap((prev) => ({ ...prev, [variant]: side }));
  };

  return (
    <section
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-14 lg:py-18 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_HERO }}
    >
      <AmbientBackdrop grid arcs={false} />

      <div className="max-w-[1220px] mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          icon={<PeopleAltRoundedIcon sx={{ fontSize: 13 }} />}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          telugu={language === "te"}
          compact
        />

                                                                                       
        <motion.div
          variants={sequence}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {data.cards.map((card, idx) => {
            const focus = focusMap[card.variant] ?? null;
            return (
              <TiltCard
                key={card.variant}
                max={5}
                spotlight="rgba(201,154,46,0.14)"
                className="rounded-[4px] bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/65 shadow-[0_14px_38px_-12px_rgba(11,29,58,0.11)] hover:shadow-[0_24px_54px_-14px_rgba(11,29,58,0.2)] transition-all duration-300 flex flex-col overflow-hidden"
              >
                <AccentHairline color={card.accentColor} />

                                                                                                   
                <div
                  onMouseLeave={() => setCardFocus(card.variant, null)}
                  className="relative h-[238px] pt-4 px-5 bg-gradient-to-b from-[#F3F7FD] to-white flex items-end justify-center overflow-hidden border-b border-[#E6ECF5]"
                >
                  <button
                    type="button"
                    aria-label={card.leftTitle}
                    onMouseEnter={() => setCardFocus(card.variant, "left")}
                    onClick={() =>
                      setCardFocus(
                        card.variant,
                        focus === "left" ? null : "left"
                      )
                    }
                    className="absolute inset-y-0 left-0 w-1/2 z-10 cursor-pointer bg-transparent"
                  />
                  <button
                    type="button"
                    aria-label={card.rightTitle}
                    onMouseEnter={() => setCardFocus(card.variant, "right")}
                    onClick={() =>
                      setCardFocus(
                        card.variant,
                        focus === "right" ? null : "right"
                      )
                    }
                    className="absolute inset-y-0 right-0 w-1/2 z-10 cursor-pointer bg-transparent"
                  />

                  <span
                    className="absolute top-3.5 left-4 z-20 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold tracking-[0.15em] uppercase text-white shadow-xs pointer-events-none"
                    style={{ backgroundColor: card.accentColor }}
                  >
                    <AutoAwesomeRoundedIcon sx={{ fontSize: 11 }} />
                    {card.badge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-4 text-[34px] font-black leading-none text-[#0B1D3A]/[0.05] select-none pointer-events-none"
                  >
                    0{idx + 1}
                  </span>
                  <AudienceIllustrationSvg
                    variant={card.variant}
                    activeFocus={focus}
                    accentHalo={HALO_COLORS[card.variant]}
                    className="h-[218px] w-auto block pointer-events-none"
                  />
                </div>

                <div className="relative z-10 p-5 lg:p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                                                            
                    <h3
                      className={`font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug ${
                        language === "te"
                          ? "text-[19.5px] lg:text-[21px]"
                          : "text-[20px] lg:text-[22px]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setCardFocus(
                            card.variant,
                            focus === "left" ? null : "left"
                          )
                        }
                        className={`cursor-pointer transition-colors ${
                          focus === "left"
                            ? "text-[#2563EB] underline decoration-[#C99A2E] underline-offset-4"
                            : "hover:text-[#1D4ED8]"
                        }`}
                      >
                        {card.leftTitle}
                      </button>{" "}
                      <span className="font-semibold text-[#AA7A20]">
                        {card.conjunction}
                      </span>{" "}
                      <button
                        type="button"
                        onClick={() =>
                          setCardFocus(
                            card.variant,
                            focus === "right" ? null : "right"
                          )
                        }
                        className={`cursor-pointer transition-colors ${
                          focus === "right"
                            ? "text-[#2563EB] underline decoration-[#C99A2E] underline-offset-4"
                            : "hover:text-[#1D4ED8]"
                        }`}
                      >
                        {card.rightTitle}
                      </button>
                    </h3>
                    <p className="text-[14.5px] font-medium text-[#546175] leading-[1.6] mt-2">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6ECF5] flex items-center justify-between gap-2 text-[12px] font-bold text-[#0B1D3A]/85">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: card.accentColor }}
                      />
                      <span>{card.pathTag}</span>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setCardFocus(
                            card.variant,
                            focus === "left" ? null : "left"
                          )
                        }
                        className={`w-5 h-5 rounded-[2px] text-[10px] font-extrabold border transition-colors cursor-pointer ${
                          focus === "left"
                            ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                            : "bg-[#F8FAFD] border-[#DCE5F2] text-[#546175] hover:border-[#C99A2E]"
                        }`}
                      >
                        1
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCardFocus(
                            card.variant,
                            focus === "right" ? null : "right"
                          )
                        }
                        className={`w-5 h-5 rounded-[2px] text-[10px] font-extrabold border transition-colors cursor-pointer ${
                          focus === "right"
                            ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                            : "bg-[#F8FAFD] border-[#DCE5F2] text-[#546175] hover:border-[#C99A2E]"
                        }`}
                      >
                        2
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
