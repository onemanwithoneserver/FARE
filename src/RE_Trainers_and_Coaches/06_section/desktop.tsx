import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  Globe,
  Users,
  Shuffle,
  Video,
  PlayCircle,
  Layers,
  Wrench,
  Radio,
  Flame,
  Target,
  UserCheck,
  UsersRound,
  Zap,
  Award,
  Smartphone,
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
  Globe,
  Users,
  Shuffle,
  Video,
  PlayCircle,
  Layers,
  Wrench,
  Radio,
  Flame,
  Target,
  UserCheck,
  UsersRound,
  Zap,
  Award,
  Smartphone,
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" orbs ariaLabel={data.title} mobile={false}>
      <SectionHeader
        eyebrow={data.overline}
        icon={Radio}
        accent={ACCENTS[3]}
        title={data.headline}
      />

      <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
              {data.modesHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {data.modes.map((mode, i) => {
              const a = accentAt(i + 1);
              const Icon = ICON_MAP[mode.icon] ?? Globe;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} ${CARD_HOVER} p-7 overflow-hidden flex flex-col`}
                >
                  <AccentHairline accent={a} />
                  <HoverGlow accent={a} />

                  <div className="flex items-center justify-between mb-5">
                    <IconBadge icon={Icon} accent={a} size="md" />
                    <span className="text-[26px] font-black leading-none text-[#0B1D3A]/[0.08] select-none tabular-nums">
                      0{i + 1}
                    </span>
                  </div>
                  <h4 className="text-[20px] font-bold text-[#0B1D3A] mb-2 leading-snug">
                    {mode.title}
                  </h4>
                  <p className="text-[15px] text-[#475569] font-medium leading-[1.65]">
                    {mode.desc}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#64748B]">
              {data.typesHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-wrap justify-center gap-5"
          >
            {data.types.map((item, i) => {
              const a = accentAt(i + 2);
              const Icon = ICON_MAP[item.icon] ?? Layers;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} ${CARD_HOVER} p-6 overflow-hidden flex flex-col w-full md:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]`}
                >
                  <AccentHairline accent={a} />
                  <HoverGlow accent={a} />

                  <div className="mb-4">
                    <IconBadge icon={Icon} accent={a} size="sm" />
                  </div>
                  <h4 className="text-[17px] font-bold text-[#0B1D3A] mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[14px] text-[#475569] font-medium leading-[1.6]">
                    {item.desc}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div className={`${CARD_BASE} p-6 lg:p-7 flex flex-col lg:flex-row items-center justify-between gap-5`}>
          <div className="text-center lg:text-left shrink-0">
            <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A5A00] mb-1">
              {data.overline}
            </span>
            <p className="text-[18px] lg:text-[20px] font-black text-[#0B1D3A]">
              {data.footerTagline}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
            {data.footerModes.map((m, i) => (
              <Chip key={`m-${i}`} accent={ACCENTS[1]}>
                {m}
              </Chip>
            ))}
            {data.footerTypes.map((ft, i) => (
              <Chip key={`t-${i}`} accent={ACCENTS[0]}>
                {ft}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
