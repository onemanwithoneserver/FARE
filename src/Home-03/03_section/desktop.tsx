import { useState } from "react";
import { motion } from "motion/react";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import ParkRoundedIcon from "@mui/icons-material/ParkRounded";
import PieChartRoundedIcon from "@mui/icons-material/PieChartRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TrackChangesRoundedIcon from "@mui/icons-material/TrackChangesRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { useLanguage } from "../../context/LanguageContext";
import {
  CARD_BASE,
  CARD_HOVER,
  GoldBar,
  VIEWPORT,
  fadeUp,
  staggerContainer,
} from "../../Practice/ui";
import {
  ExpertAvatarSvg,
  WorkshopIllustrationSvg,
} from "../shared/illustrations";
import { getData, type SegmentIconKey } from "./data";

const SEGMENT_ICONS: Record<SegmentIconKey, typeof HomeWorkRoundedIcon> = {
  residential: HomeWorkRoundedIcon,
  plotted: LocationOnRoundedIcon,
  commercial: ApartmentRoundedIcon,
  farm: ParkRoundedIcon,
  fractional: PieChartRoundedIcon,
  reits: TrendingUpRoundedIcon,
};

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);
  const [selectedReraIdx, setSelectedReraIdx] = useState<number>(
    data.toolsCard.quiz.correctIndex
  );

  return (
    <section
      id="how"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-20 lg:py-24 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{
        background: "linear-gradient(180deg, #F8F9FC 0%, #FFFFFF 100%)",
      }}
    >
      {/* Subtle ambient orbs matching re-companies */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full blur-[120px] animate-pulse-glow"
          style={{ background: "rgba(99,102,241,0.08)" }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full blur-[120px] animate-pulse-glow"
          style={{ background: "rgba(201,154,46,0.08)", animationDelay: "1.4s" }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mb-10"
        >
          <h2
            className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
              language === "te"
                ? "text-[2.2rem] lg:text-[3.1rem] leading-[1.28]"
                : "text-[2.4rem] lg:text-[3.5rem] leading-[1.08]"
            }`}
          >
            {data.headlineLead}
            <span className="gold-gradient-text">{data.headlineAccent}</span>
          </h2>
          <div className="mt-3 mb-4">
            <GoldBar center={false} />
          </div>
          <p className="text-[19px] lg:text-[21px] font-medium text-[#475569] leading-relaxed max-w-[780px]">
            {data.intro}
          </p>
        </motion.div>

        {/* Card 1: Content (Full Width) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className={`${CARD_BASE} ${CARD_HOVER} p-7 lg:p-9 grid grid-cols-1 xl:grid-cols-[310px_minmax(0,1fr)] gap-8 lg:gap-10 items-center overflow-hidden`}
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
            style={{
              background: "linear-gradient(90deg, #4F46E5, #C99A2E)",
            }}
          />

          <div>
            <div className="flex items-center gap-3 font-bold text-[16px] text-[#0B1D3A]">
              <span
                className="w-10 h-10 rounded-[12px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #4F46E5, #1D4ED8)",
                  boxShadow: "0 10px 22px -8px rgba(79,70,229,0.45)",
                }}
              >
                <MenuBookRoundedIcon sx={{ fontSize: 21 }} />
              </span>
              <span>{data.contentCard.kicker}</span>
            </div>
            <h3 className="text-[24px] lg:text-[28px] font-black text-[#0B1D3A] leading-[1.2] mt-4 mb-3">
              {data.contentCard.title}
            </h3>
            <p className="text-[16px] font-medium text-[#475569] leading-[1.6]">
              {data.contentCard.description}
            </p>
          </div>

          <div>
            {/* 6 Segments */}
            <motion.ul
              variants={staggerContainer(0.05)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center"
            >
              {data.contentCard.segments.map((seg) => {
                const Icon = SEGMENT_ICONS[seg.key];
                return (
                  <motion.li
                    key={seg.key}
                    variants={fadeUp}
                    className="flex flex-col items-center group/seg"
                  >
                    <span
                      className="w-16 h-16 rounded-[16px] inline-flex items-center justify-center text-white mb-2.5 transition-transform duration-300 group-hover/seg:scale-110 group-hover/seg:-rotate-3"
                      style={{
                        background: seg.gradient,
                        boxShadow: `0 10px 20px -8px ${seg.glow}`,
                      }}
                    >
                      <Icon sx={{ fontSize: 30 }} />
                    </span>
                    <b className="text-[15.5px] font-bold text-[#0B1D3A] leading-tight">
                      {seg.label}
                    </b>
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Tapered 7-stage Sales Funnel */}
            <p className="text-[16px] font-bold text-[#8A5A00] mt-6 mb-2">
              {data.contentCard.funnelLabel}
            </p>
            <ol className="flex gap-1.5">
              {data.contentCard.funnelStages.map((stage, i) => (
                <li
                  key={i}
                  style={{
                    backgroundColor: stage.color,
                    clipPath: stage.clipPath,
                  }}
                  className="flex-1 min-h-[118px] text-white font-bold text-[13.5px] xl:text-[15px] leading-tight flex items-center justify-center text-center px-2 transition-transform duration-300 hover:scale-[1.03]"
                >
                  {stage.label}
                </li>
              ))}
            </ol>

            <p className="text-[15.5px] font-medium text-[#475569] mt-3.5 leading-relaxed">
              <b className="font-extrabold text-[#0B1D3A]">
                {data.contentCard.plusLabel}{" "}
              </b>
              {data.contentCard.plusText}
            </p>
          </div>
        </motion.div>

        {/* Bottom 2-Column Grid: Tools (Dark Navy) + Experts (White) */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_1fr] gap-6 mt-6">
          {/* Card 2: Tools (Dark Navy matching re-companies navy tone) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="rounded-[16px] p-7 lg:p-8 text-white flex flex-col relative overflow-hidden luxury-shadow-float"
            style={{
              background:
                "radial-gradient(ellipse at 12% 15%, rgba(99,102,241,0.18) 0%, transparent 55%), radial-gradient(ellipse at 88% 85%, rgba(201,154,46,0.16) 0%, transparent 50%), linear-gradient(145deg, #0D2654 0%, #0B1D3A 50%, #071A49 100%)",
            }}
          >
            <div className="flex items-center gap-3 font-bold text-[16px] relative z-10">
              <span
                className="w-10 h-10 rounded-[12px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #A78BFA, #7C3AED)",
                  boxShadow: "0 10px 22px -8px rgba(124,58,237,0.45)",
                }}
              >
                <TrackChangesRoundedIcon sx={{ fontSize: 21 }} />
              </span>
              <span>{data.toolsCard.kicker}</span>
            </div>

            <h3 className="text-[24px] lg:text-[28px] font-black text-white leading-[1.2] mt-3.5 mb-5 relative z-10">
              {data.toolsCard.title}
            </h3>

            {/* 3 Tool Visual Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 relative z-10">
              {/* Tool 1: Quizzes */}
              <div className="bg-white/[0.08] border border-white/15 border-b-0 rounded-t-[12px] p-4 flex flex-col">
                <div className="h-[164px] flex flex-col justify-center gap-2.5">
                  <strong className="text-[15px] font-bold leading-snug text-white">
                    {data.toolsCard.quiz.question}
                  </strong>
                  <div className="flex gap-1.5">
                    {data.toolsCard.quiz.options.map((opt, idx) => {
                      const isSelected = selectedReraIdx === idx;
                      const isCorrect = idx === data.toolsCard.quiz.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedReraIdx(idx)}
                          className={`flex-1 inline-flex items-center justify-center gap-0.5 py-1.5 rounded-[6px] text-[13.5px] font-extrabold transition-all cursor-pointer ${
                            isSelected && isCorrect
                              ? "bg-[#34D399] text-[#0B1D3A] flex-[1.3]"
                              : isSelected
                                ? "bg-[#FB7185] text-white"
                                : "bg-white text-[#0B1D3A] hover:bg-[#FBF5E7]"
                          }`}
                        >
                          <span>{opt}</span>
                          {isSelected && isCorrect && (
                            <CheckRoundedIcon sx={{ fontSize: 15 }} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <small className="block text-[13px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.quiz.tag}
                </small>
                <b className="block text-[18px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.quiz.title}
                </b>
                <p className="text-[14.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.quiz.desc}
                </p>
              </div>

              {/* Tool 2: Mock Simulations */}
              <div className="bg-white/[0.08] border border-white/15 border-b-0 rounded-t-[12px] p-4 flex flex-col">
                <div className="h-[164px] flex flex-col justify-center gap-2.5">
                  <span className="text-[14.5px] font-semibold leading-snug text-[#0B1D3A] bg-white rounded-[10px] rounded-bl-[2px] px-3 py-2 mr-3">
                    {data.toolsCard.mock.customerMsg}
                  </span>
                  <span className="text-[14.5px] font-bold leading-snug text-[#0B1D3A] bg-[#E2C068] rounded-[10px] rounded-br-[2px] px-3 py-2 ml-3">
                    {data.toolsCard.mock.agentMsg}
                  </span>
                </div>
                <small className="block text-[13px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.mock.tag}
                </small>
                <b className="block text-[18px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.mock.title}
                </b>
                <p className="text-[14.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.mock.desc}
                </p>
              </div>

              {/* Tool 3: Workshops */}
              <div className="bg-white/[0.08] border border-white/15 border-b-0 rounded-t-[12px] p-4 flex flex-col">
                <div className="h-[164px] flex items-center justify-center">
                  <WorkshopIllustrationSvg className="w-[144px] h-auto" />
                </div>
                <small className="block text-[13px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.workshops.tag}
                </small>
                <b className="block text-[18px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.workshops.title}
                </b>
                <p className="text-[14.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.workshops.desc}
                </p>
              </div>
            </div>

            {/* Bottom Gold LMS Banner */}
            <div
              className="relative z-10 rounded-b-[12px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[#0B1D3A]"
              style={{
                background:
                  "linear-gradient(90deg, #D5AA45 0%, #E4C46A 55%, #D5AA45 100%)",
              }}
            >
              <b className="text-[20px] font-black">
                {data.toolsCard.lmsBanner.title}
              </b>
              <span className="text-[15.5px] font-bold">
                {data.toolsCard.lmsBanner.subtitle}
              </span>
            </div>
          </motion.div>

          {/* Card 3: Experts */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className={`${CARD_BASE} ${CARD_HOVER} p-7 lg:p-8 flex flex-col overflow-hidden`}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-8 right-8 h-[3px] rounded-b-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
              style={{
                background: "linear-gradient(90deg, #34D399, #059669)",
              }}
            />

            <div className="flex items-center gap-3 font-bold text-[16px] text-[#0B1D3A]">
              <span
                className="w-10 h-10 rounded-[12px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #34D399, #059669)",
                  boxShadow: "0 10px 22px -8px rgba(5,150,105,0.45)",
                }}
              >
                <GroupsRoundedIcon sx={{ fontSize: 22 }} />
              </span>
              <span>{data.expertsCard.kicker}</span>
            </div>

            <h3 className="text-[24px] lg:text-[28px] font-black text-[#0B1D3A] leading-[1.2] mt-3.5 mb-5">
              {data.expertsCard.title}
            </h3>

            <ul className="flex flex-col gap-3.5 flex-1 justify-center">
              {data.expertsCard.items.map((item) => (
                <li
                  key={item.variant}
                  className="flex items-center gap-4 bg-[#F8FAFD] hover:bg-[#EEF4FF]/60 border border-[#E6EBF3] rounded-[12px] h-[112px] overflow-hidden pr-5 transition-colors"
                >
                  <ExpertAvatarSvg
                    variant={item.variant}
                    className="w-[100px] h-[142px] shrink-0 self-end -mb-[30px]"
                  />
                  <div>
                    <b className="block text-[20px] font-extrabold text-[#0B1D3A] leading-snug">
                      {item.title}
                    </b>
                    <p className="text-[16px] font-medium text-[#475569] leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Closing Punchline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 text-[24px] lg:text-[32px] font-black text-[#0B1D3A] leading-tight tracking-tight"
        >
          {data.closingLine}
        </motion.p>
      </div>
    </section>
  );
}
