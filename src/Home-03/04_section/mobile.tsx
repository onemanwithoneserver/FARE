import { useLayoutEffect, useRef, useState } from "react";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { FARE_LINKS } from "../common/types";
import { EcosystemCardSceneSvg } from "../common/illustrations";
import { AccentHairline, SectionHeading } from "../common/primitives";
import { BG_SOFT, IN_VIEW } from "../common/tokens";
import { getData } from "./data";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const reduce = useReducedMotion();
  const orderedCards = [...data.cards].sort(
    (a, b) => a.mobileOrder - b.mobileOrder
  );
  const railRef = useRef<HTMLDivElement>(null);
  const lastNodeRef = useRef<HTMLDivElement>(null);
  const [railHeight, setRailHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const rail = railRef.current;
    const node = lastNodeRef.current;
    if (!rail || !node) return;
    const measure = () => {
      const railTop = rail.getBoundingClientRect().top;
      const nodeRect = node.getBoundingClientRect();
      setRailHeight(nodeRect.top + nodeRect.height / 2 - railTop);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [language]);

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

                                     
      <div className="flex flex-col items-center">
        <motion.div
          initial={reduce ? false : { scale: 0.92, opacity: 0 }}
          whileInView={reduce ? undefined : { scale: 1, opacity: 1 }}
          viewport={IN_VIEW}
          transition={{ type: "spring", stiffness: 160, damping: 20 }}
          className="relative w-[152px] h-[92px] z-10"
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
          <div className="relative w-full h-full rounded-[4px] p-[2px] shadow-[0_14px_30px_-8px_rgba(7,26,73,0.4)] overflow-hidden">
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
                  "radial-gradient(circle at 35% 30%, #16316A 0%, #0B1D3A 58%, #071A49 100%)",
              }}
            >
              <motion.img
                src={logoTrimmed}
                alt="FARE"
                animate={reduce ? undefined : { scale: [1, 1.03, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-[98px] h-auto brightness-0 invert"
              />
            </div>
          </div>
        </motion.div>

        <svg
          className="w-full h-16 pointer-events-none"
          viewBox="0 0 360 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M180 0 V18 C180 44 8 28 8 64"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          {!reduce && (
            <>
              <path
                d="M180 0 V18 C180 44 8 28 8 64"
                fill="none"
                stroke="#C99A2E"
                strokeWidth="2"
                className="h3-flow"
                opacity="0.9"
              />
              <circle r="3.5" fill="#C99A2E">
                <animateMotion
                  dur="2.8s"
                  repeatCount="indefinite"
                  path="M180 0 V18 C180 44 8 28 8 64"
                />
              </circle>
            </>
          )}
        </svg>
      </div>


      <div ref={railRef} className="relative">
        <svg
          className="absolute left-[4px] top-0 w-2 pointer-events-none"
          style={railHeight === null ? { bottom: 12 } : { height: railHeight }}
          viewBox="0 0 8 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M4 0 V100" fill="none" stroke="#CBD5E1" strokeWidth="2" />
          {!reduce && (
            <>
              <path
                d="M4 0 V100"
                fill="none"
                stroke="#C99A2E"
                strokeWidth="2"
                className="h3-flow"
                opacity="0.9"
              />
              <circle r="3" fill="#C99A2E">
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  path="M4 0 V100"
                />
              </circle>
            </>
          )}
        </svg>
        <div className="relative flex flex-col gap-5 pl-7">
        {orderedCards.map((card, idx) => (
          <div key={card.id} className="relative">
            <motion.article
              id={card.id}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={IN_VIEW}
              whileHover={reduce ? undefined : { y: -4 }}
              whileTap={reduce ? undefined : { scale: 0.99 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 20,
                delay: idx * 0.08,
              }}
              className="relative bg-white border border-[#DCE5F2] hover:border-[#C99A2E] rounded-[4px] overflow-hidden shadow-[0_12px_28px_-8px_rgba(11,29,58,0.11)] hover:shadow-[0_22px_48px_-12px_rgba(201,154,46,0.32)] scroll-mt-[110px] transition-all duration-300"
            >
              <AccentHairline />
              <div
                className="w-full h-[108px] overflow-hidden flex items-center border-b border-[#E6ECF5]"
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
              </div>
            </motion.article>
            <div
              ref={idx === orderedCards.length - 1 ? lastNodeRef : undefined}
              className="relative mt-2 flex min-h-6 flex-wrap items-center gap-1.5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-1/2 w-2.5 h-2.5 -translate-y-1/2 rounded-full bg-[#C99A2E] border-2 border-white shadow-[0_0_0_1px_rgba(201,154,46,0.5)]"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[17px] top-1/2 h-[2px] w-[17px] -translate-y-1/2 bg-[#C99A2E]/70"
              />
              {card.connectedLabels.map((labelIdx) => (
                <motion.a
                  key={labelIdx}
                  href={FARE_LINKS[card.id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                  viewport={IN_VIEW}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="relative z-10 rounded-full border border-[#C99A2E]/45 bg-white px-2.5 py-1 text-[10px] font-bold text-[#8A5A00] shadow-xs transition-colors hover:border-[#C99A2E] hover:bg-[#FBF5E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  {data.connectors[labelIdx]?.text}
                </motion.a>
              ))}
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
