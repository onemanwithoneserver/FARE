import { motion } from "motion/react";
import { ChevronRight, ArrowRight, Waypoints } from "lucide-react";
import { getData, ICONS } from "./data";
import { useLanguage } from "../../../context/LanguageContext";
import { ACCENTS, AccentHairline, CARD_BASE, CARD_HOVER, HoverGlow, IconBadge, Section, SectionHeader, VIEWPORT, accentAt, fadeUp, staggerContainer } from "../../ui";

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" ariaLabel="Knowledge Path">
      <SectionHeader eyebrow={data.badge} icon={Waypoints} accent={ACCENTS[5]} title={data.title} />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto"
      >
        {data.paths.map((path, i) => {
          const a = accentAt(i);
          const Icon = ICONS[i % ICONS.length];
          
          return (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`${CARD_BASE} ${CARD_HOVER} p-10 flex flex-col h-full group relative overflow-hidden`}
            >
              <AccentHairline accent={a} />
              <HoverGlow accent={a} />
              
              <div className="flex items-center gap-4 mb-6">
                <IconBadge icon={Icon} accent={a} size="lg" />
                <h3 className="text-2xl font-black tracking-tight uppercase text-[#0B1D3A]">
                  {path.title}
                </h3>
              </div>
              
              <p className="text-[16px] text-[#475569] font-medium leading-relaxed mb-10 flex-grow">
                {path.text}
              </p>
              
              <button 
                className="mt-auto self-start text-[14px] font-bold uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all duration-300 cursor-pointer"
                style={{ color: a.to }}
              >
                {path.cta} 
                <span className="relative inline-flex items-center justify-center shrink-0 w-[1em] h-[1em]" style={{ fontSize: "16px" }}>
                  <ChevronRight size={16} strokeWidth={2.5} className="absolute inset-0 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-1" />
                  <ArrowRight size={16} strokeWidth={2.5} className="absolute inset-0 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto"
      >
        <div className="relative flex flex-col items-center justify-center bg-[#0B1D3A] px-8 py-7 lg:px-10 lg:py-8 rounded-[16px] border border-[#1A3668] luxury-shadow-lg overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C99A2E]" />

          <div className="inline-flex items-center gap-2 mb-5 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E4C46A]" />
            <h4 className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#E4C46A]">
              {data.more.title}
            </h4>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E4C46A]" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 relative z-10 max-w-[740px]">
            {data.more.text
              .split("·")
              .map((seg) => seg.trim())
              .filter(Boolean)
              .map((segment, idx) => (
                <motion.span
                  key={segment}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-white/[0.06] border border-white/12 hover:border-[#C99A2E]/65 hover:bg-white/[0.11] text-[13.5px] font-semibold text-white/95 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
                  <span>{segment}</span>
                </motion.span>
              ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}