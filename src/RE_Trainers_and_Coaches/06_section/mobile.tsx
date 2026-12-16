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

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <Section tone="soft" orbs ariaLabel={data.title} mobile>
      <SectionHeader
        eyebrow={data.overline}
        icon={Radio}
        accent={ACCENTS[3]}
        title={data.headline}
        mobile
      />

      <div className="flex flex-col gap-9">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-6 h-[2px] rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A]" />
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
              {data.modesHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="flex flex-col gap-3.5"
          >
            {data.modes.map((mode, i) => {
              const a = accentAt(i + 1);
              const Icon = ICON_MAP[mode.icon] ?? Globe;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} p-5 overflow-hidden flex items-start gap-3.5`}
                >
                  <AccentHairline accent={a} />
                  <IconBadge icon={Icon} accent={a} size="sm" />
                  <div className="min-w-0">
                    <h4 className="text-[16.5px] font-bold text-[#0B1D3A] leading-snug mb-1">
                      {mode.title}
                    </h4>
                    <p className="text-[13.5px] text-[#475569] font-medium leading-relaxed">
                      {mode.desc}
                    </p>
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
              {data.typesHeading}
            </h3>
          </div>

          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="grid grid-cols-1 gap-3"
          >
            {data.types.map((item, i) => {
              const a = accentAt(i + 2);
              const Icon = ICON_MAP[item.icon] ?? Layers;
              return (
                <motion.article
                  key={i}
                  variants={fadeUp}
                  className={`${CARD_BASE} p-4 overflow-hidden flex items-start gap-3`}
                >
                  <AccentHairline accent={a} />
                  <IconBadge icon={Icon} accent={a} size="xs" />
                  <div className="min-w-0">
                    <h4 className="text-[15.5px] font-bold text-[#0B1D3A] leading-snug mb-0.5">
                      {item.title}
                    </h4>
                    <p className="text-[13px] text-[#475569] font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div className={`${CARD_BASE} p-5 flex flex-col gap-3`}>
          <p className="text-[16px] font-black text-[#0B1D3A]">
            {data.footerTagline}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {data.footerModes.map((m, i) => (
              <Chip key={`m-${i}`} accent={ACCENTS[1]} mobile>
                {m}
              </Chip>
            ))}
            {data.footerTypes.map((ft, i) => (
              <Chip key={`t-${i}`} accent={ACCENTS[0]} mobile>
                {ft}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
