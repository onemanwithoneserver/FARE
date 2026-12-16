import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  Home,
  Map,
  Building2,
  Layers,
  Factory,
  GraduationCap,
  Briefcase,
  RefreshCcw,
  Crown,
  Handshake,
  Users,
  Building,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { getData } from "./data";
import {
  ACCENTS,
  AccentHairline,
  CARD_BASE,
  CARD_HOVER,
  Chip,
  HoverGlow,
  IconBadge,
  Section,
  SectionHeader,
  VIEWPORT,
  accentAt,
  fadeUp,
  staggerContainer,
} from "../../Practice/ui";

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  Map,
  Building2,
  Layers,
  Factory,
  GraduationCap,
  Briefcase,
  RefreshCcw,
  Crown,
  Handshake,
  Users,
  Building,
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" orbs ariaLabel={data.title} mobile={false}>
      <SectionHeader
        eyebrow={data.overline}
        icon={Layers}
        accent={ACCENTS[1]}
        title={data.headline}
      />

      <div className="max-w-[1200px] mx-auto flex flex-col gap-14">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
              {data.segmentsHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {data.segments.map((seg, i) => {
              const a = accentAt(i + 1);
              const Icon = ICON_MAP[seg.icon] ?? Layers;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} ${CARD_HOVER} p-6 overflow-hidden flex flex-col`}
                >
                  <AccentHairline accent={a} />
                  <HoverGlow accent={a} />

                  <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#E6EBF3]">
                    <IconBadge icon={Icon} accent={a} size="sm" />
                    <h4 className="text-[17px] font-bold text-[#0B1D3A] leading-snug">
                      {seg.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {seg.items.map((item, idx) => (
                      <Chip key={idx} accent={a}>
                        {item}
                      </Chip>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
              {data.learnersHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-wrap justify-center gap-5"
          >
            {data.learners.map((learner, i) => {
              const a = accentAt(i + 2);
              const Icon = ICON_MAP[learner.icon] ?? Users;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} ${CARD_HOVER} p-6 lg:p-7 overflow-hidden flex flex-col w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]`}
                >
                  <AccentHairline accent={a} />
                  <HoverGlow accent={a} />

                  <div className="flex items-center gap-3.5 mb-4">
                    <IconBadge icon={Icon} accent={a} size="sm" />
                    <h4 className="text-[18px] font-bold text-[#0B1D3A] leading-snug">
                      {learner.title}
                    </h4>
                  </div>
                  <p className="text-[14.5px] text-[#475569] font-medium leading-[1.65]">
                    {learner.desc}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
