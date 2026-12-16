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
  Chip,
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

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" orbs ariaLabel={data.title} mobile>
      <SectionHeader
        eyebrow={data.overline}
        icon={Layers}
        accent={ACCENTS[1]}
        title={data.headline}
        mobile
      />

      <div className="flex flex-col gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
              {data.segmentsHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-col gap-3.5"
          >
            {data.segments.map((seg, i) => {
              const a = accentAt(i + 1);
              const Icon = ICON_MAP[seg.icon] ?? Layers;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} p-5 overflow-hidden flex flex-col`}
                >
                  <AccentHairline accent={a} />
                  <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#E6EBF3]">
                    <IconBadge icon={Icon} accent={a} size="xs" />
                    <h4 className="text-[16px] font-bold text-[#0B1D3A]">
                      {seg.title}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {seg.items.map((item, idx) => (
                      <Chip key={idx} accent={a} mobile>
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
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
              {data.learnersHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-col gap-3.5"
          >
            {data.learners.map((learner, i) => {
              const a = accentAt(i + 2);
              const Icon = ICON_MAP[learner.icon] ?? Users;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} p-5 overflow-hidden flex items-start gap-3.5`}
                >
                  <AccentHairline accent={a} />
                  <IconBadge icon={Icon} accent={a} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-[16px] font-bold text-[#0B1D3A] leading-snug mb-1">
                      {learner.title}
                    </h4>
                    <p className="text-[13.5px] text-[#475569] font-medium leading-relaxed">
                      {learner.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
