import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import { useLanguage } from "../../context/LanguageContext";
import { AudienceIllustrationSvg } from "../common/illustrations";
import { AccentHairline, SectionHeading } from "../common/primitives";
import { BG_HERO, IN_VIEW } from "../common/tokens";
import { getData } from "./data";

const HALO_COLORS: Record<"experienced" | "employee" | "student", string> = {
  experienced: "#D8E7FF",
  employee: "#D8F6EA",
  student: "#E6E0FF",
};

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const [focusMap, setFocusMap] = useState<
    Record<string, "left" | "right" | null>
  >({});

  const toggleFocus = (variant: string, side: "left" | "right") => {
    setFocusMap((prev) => ({
      ...prev,
      [variant]: prev[variant] === side ? null : side,
    }));
  };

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
        {data.cards.map((card, idx) => {
          const focus = focusMap[card.variant] ?? null;
          return (
            <motion.article
              key={card.variant}
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={IN_VIEW}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
              className="relative bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_28px_-8px_rgba(11,29,58,0.1)] overflow-hidden"
            >
              <AccentHairline color={card.accentColor} />
              <div className="relative h-[206px] pt-3 px-4 bg-[#F3F7FD] flex items-end justify-center border-b border-[#E6ECF5]">
                <button
                  type="button"
                  aria-label={card.leftTitle}
                  onClick={() => toggleFocus(card.variant, "left")}
                  className="absolute inset-y-0 left-0 w-1/2 z-10 cursor-pointer bg-transparent"
                />
                <button
                  type="button"
                  aria-label={card.rightTitle}
                  onClick={() => toggleFocus(card.variant, "right")}
                  className="absolute inset-y-0 right-0 w-1/2 z-10 cursor-pointer bg-transparent"
                />
                <span
                  className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-[0.14em] uppercase text-white pointer-events-none"
                  style={{ backgroundColor: card.accentColor }}
                >
                  <AutoAwesomeRoundedIcon sx={{ fontSize: 10 }} />
                  {card.badge}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-3.5 text-[28px] font-black leading-none text-[#0B1D3A]/[0.05] select-none pointer-events-none"
                >
                  0{idx + 1}
                </span>
                <AudienceIllustrationSvg
                  variant={card.variant}
                  activeFocus={focus}
                  accentHalo={HALO_COLORS[card.variant]}
                  className="h-[188px] w-auto block pointer-events-none"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[18.5px] font-extrabold text-[#0B1D3A] leading-snug">
                  <button
                    type="button"
                    onClick={() => toggleFocus(card.variant, "left")}
                    className={`cursor-pointer ${
                      focus === "left"
                        ? "text-[#2563EB] underline decoration-[#C99A2E] underline-offset-4"
                        : ""
                    }`}
                  >
                    {card.leftTitle}
                  </button>{" "}
                  <span className="font-semibold text-[#AA7A20]">
                    {card.conjunction}
                  </span>{" "}
                  <button
                    type="button"
                    onClick={() => toggleFocus(card.variant, "right")}
                    className={`cursor-pointer ${
                      focus === "right"
                        ? "text-[#2563EB] underline decoration-[#C99A2E] underline-offset-4"
                        : ""
                    }`}
                  >
                    {card.rightTitle}
                  </button>
                </h3>
                <p className="text-[13.5px] font-medium text-[#546175] leading-relaxed mt-1.5">
                  {card.description}
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#E6ECF5] flex items-center justify-between gap-2 text-[11.5px] font-bold text-[#0B1D3A]/85">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <span>{card.pathTag}</span>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => toggleFocus(card.variant, "left")}
                      className={`w-5 h-5 rounded-[2px] text-[10px] font-extrabold border cursor-pointer ${
                        focus === "left"
                          ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                          : "bg-[#F8FAFD] border-[#DCE5F2] text-[#546175]"
                      }`}
                    >
                      1
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFocus(card.variant, "right")}
                      className={`w-5 h-5 rounded-[2px] text-[10px] font-extrabold border cursor-pointer ${
                        focus === "right"
                          ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                          : "bg-[#F8FAFD] border-[#DCE5F2] text-[#546175]"
                      }`}
                    >
                      2
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
