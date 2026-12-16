import { motion } from "motion/react";
import { ChevronRight, ArrowRight, Waypoints } from "lucide-react";
import { getData, ICONS } from "./data";
import { useLanguage } from "../../../context/LanguageContext";
import { ACCENTS, IconBadge, Section, SectionHeader, VIEWPORT, accentAt, fadeUp, staggerContainer } from "../../ui";

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" mobile ariaLabel="Knowledge Path">
      <SectionHeader mobile eyebrow={data.badge} icon={Waypoints} accent={ACCENTS[5]} title={data.title} />

      <motion.div variants={staggerContainer(0.08)} initial="hidden" whileInView="show" viewport={VIEWPORT} className="flex flex-col gap-5 mb-10">
        {data.paths.map((path, i) => {
          const a = accentAt(i);
          const Icon = ICONS[i % ICONS.length];
          
          return (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-white p-7 rounded-[16px] border border-[#E6EBF3] luxury-shadow-sm flex flex-col relative overflow-hidden group"
            >
              <span aria-hidden="true" className="absolute top-0 left-7 right-7 h-[2px] rounded-b-full" style={{ background: `linear-gradient(90deg, ${a.from}, ${a.to})` }} />
              
              <div className="flex items-center gap-3.5 mb-5 pt-1">
                <IconBadge icon={Icon} accent={a} size="md" interactive={false} />
                <h3 className="text-[19px] font-black tracking-tight uppercase text-[#0B1D3A]">
                  {path.title}
                </h3>
              </div>
              
              <p className="text-[14.5px] text-[#475569] font-medium leading-relaxed mb-8">
                {path.text}
              </p>
              
              <button 
                className="mt-auto text-[13px] font-bold uppercase tracking-wider flex items-center gap-2 group-hover:gap-3 transition-all duration-300"
                style={{ color: a.to }}
              >
                {path.cta} 
                <span className="relative inline-flex items-center justify-center shrink-0 w-[1em] h-[1em]" style={{ fontSize: "14px" }}>
                  <ChevronRight size={14} strokeWidth={2.5} className="absolute inset-0 transition-all duration-300 group-hover:opacity-0 group-hover:-translate-x-1" />
                  <ArrowRight size={14} strokeWidth={2.5} className="absolute inset-0 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <div className="relative flex flex-col items-center justify-center bg-[#0B1D3A] px-5 py-6 rounded-[12px] border border-[#1A3668] shadow-lg overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#C99A2E]" />

          <div className="inline-flex items-center gap-2 mb-4 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E4C46A]" />
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E4C46A] text-center">
              {data.more.title}
            </h4>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E4C46A]" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 relative z-10">
            {data.more.text
              .split("·")
              .map((seg) => seg.trim())
              .filter(Boolean)
              .map((segment) => (
                <span
                  key={segment}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white/[0.06] border border-white/12 text-[12px] font-semibold text-white/95"
                >
                  <span className="w-1 h-1 rounded-full bg-[#C99A2E] shrink-0" />
                  <span>{segment}</span>
                </span>
              ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}