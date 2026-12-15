import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { useLanguage } from "../../context/LanguageContext";
import {
  ExpertAvatarSvg,
  WorkshopIllustrationSvg,
} from "../common/illustrations";
import {
  AmbientBackdrop,
  ConicFrame,
  SectionHeading,
  TiltCard,
} from "../common/primitives";
import {
  BG_NAVY,
  BG_SOFT,
  IN_VIEW,
  reveal,
  revealScale,
  sequence,
} from "../common/tokens";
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

  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(5);
  const [selectedReraIdx, setSelectedReraIdx] = useState<number>(
    data.toolsCard.quiz.correctIndex
  );
  const [mockIdx, setMockIdx] = useState(0);

  const activeSegment = data.contentCard.segments[activeSegIdx] || data.contentCard.segments[0];
  const activeStage = data.contentCard.funnelStages[activeStageIdx] || data.contentCard.funnelStages[0];
  const isReraCorrect = selectedReraIdx === data.toolsCard.quiz.correctIndex;
  const activeMock = data.toolsCard.mock.scenarios[mockIdx] || data.toolsCard.mock.scenarios[0];

  return (
    <section
      id="how"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-16 lg:py-22 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_SOFT }}
    >
      <AmbientBackdrop grid arcs />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 xl:px-14 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          subtitle={data.intro}
          telugu={language === "te"}
          split
        />

        {/* Card 1: Content — Interactive Segments & 7-Stage Funnel */}
        <motion.div
          variants={revealScale}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="relative rounded-[20px] bg-white/90 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_-14px_rgba(11,29,58,0.12)] p-7 lg:p-9 grid grid-cols-1 xl:grid-cols-[310px_minmax(0,1fr)] gap-8 lg:gap-10 items-center overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-10 right-10 h-[3px] rounded-b-full"
            style={{
              background: "linear-gradient(90deg, #2563EB, #C99A2E, #10B981)",
            }}
          />

          <div>
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#EEF4FF] border border-[#2563EB]/15 font-bold text-[13.5px] text-[#0B1D3A]">
              <span
                className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                }}
              >
                <MenuBookRoundedIcon sx={{ fontSize: 16 }} />
              </span>
              <span>{data.contentCard.kicker}</span>
            </div>
            <h3 className="text-[24px] lg:text-[28px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em] mt-4 mb-3">
              {data.contentCard.title}
            </h3>
            <p className="text-[15.5px] font-medium text-[#546175] leading-[1.68]">
              {data.contentCard.description}
            </p>
          </div>

          <div>
            {/* Clickable 6 Property Segments */}
            <motion.ul
              variants={sequence}
              initial="hidden"
              whileInView="visible"
              viewport={IN_VIEW}
              className="grid grid-cols-3 md:grid-cols-6 gap-3"
            >
              {data.contentCard.segments.map((seg, idx) => {
                const Icon = SEGMENT_ICONS[seg.key];
                const isActive = activeSegIdx === idx;
                return (
                  <motion.li key={seg.key} variants={reveal}>
                    <button
                      type="button"
                      onClick={() => setActiveSegIdx(idx)}
                      className={`w-full flex flex-col items-center text-center p-3 rounded-[14px] border transition-all duration-300 cursor-pointer group ${
                        isActive
                          ? "bg-[#F4F7FB] border-[#C99A2E]/60 shadow-[0_8px_20px_-8px_rgba(201,154,46,0.35)] -translate-y-0.5"
                          : "bg-white/60 border-transparent hover:bg-white hover:border-[#0B1D3A]/10"
                      }`}
                    >
                      <span
                        className={`w-14 h-14 rounded-[14px] inline-flex items-center justify-center text-white mb-2 transition-transform duration-300 ${
                          isActive
                            ? "scale-108 -rotate-3"
                            : "group-hover:scale-108 group-hover:-rotate-3"
                        }`}
                        style={{
                          background: seg.gradient,
                          boxShadow: `0 8px 18px -6px ${seg.glow}`,
                        }}
                      >
                        <Icon sx={{ fontSize: 27 }} />
                      </span>
                      <b className="text-[13.5px] font-bold text-[#0B1D3A] leading-tight">
                        {seg.label}
                      </b>
                    </button>
                  </motion.li>
                );
              })}
            </motion.ul>

            {/* Dynamic Segment Preview Pill */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegment.key}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="mt-3 px-4 py-2.5 rounded-[10px] bg-[#FAFBFF] border border-[#0B1D3A]/[0.08] flex items-center gap-2.5 text-[13.5px]"
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 16, color: "#C99A2E" }} />
                <span className="font-bold text-[#0B1D3A]">{activeSegment.label}:</span>
                <span className="font-medium text-[#546175]">{activeSegment.preview}</span>
              </motion.div>
            </AnimatePresence>

            {/* Interactive 7-Stage Tapered Funnel */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-6 mb-2.5">
              <p className="text-[14px] font-bold text-[#AA7A20]">
                {data.contentCard.funnelLabel}
              </p>
              <span className="text-[12px] font-semibold text-[#546175]">
                {activeStageIdx + 1} / {data.contentCard.funnelStages.length}
              </span>
            </div>

            <ol className="flex gap-1.5">
              {data.contentCard.funnelStages.map((stage, i) => {
                const selected = activeStageIdx === i;
                return (
                  <li key={i} className="flex-1 min-w-0">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStageIdx(i)}
                      onClick={() => setActiveStageIdx(i)}
                      style={{
                        backgroundColor: stage.color,
                        clipPath: stage.clipPath,
                      }}
                      className={`w-full min-h-[112px] text-white font-bold text-[13px] xl:text-[14.5px] leading-tight flex items-center justify-center text-center px-2 transition-all duration-300 cursor-pointer ${
                        selected
                          ? "scale-[1.04] brightness-115 shadow-lg"
                          : "opacity-85 hover:opacity-100"
                      }`}
                    >
                      {stage.label}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Active Funnel Stage Insight */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStageIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="mt-2.5 px-4 py-2 rounded-[10px] bg-[#FBF5E7]/75 border border-[#C99A2E]/25 flex items-center gap-2 text-[13.5px]"
              >
                <span className="w-2 h-2 rounded-full bg-[#C99A2E] shrink-0" />
                <b className="text-[#0B1D3A] font-bold">{activeStage.label}:</b>
                <span className="text-[#546175] font-medium">{activeStage.tip}</span>
              </motion.div>
            </AnimatePresence>

            {/* Plus Topic Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <b className="text-[13.5px] font-extrabold text-[#0B1D3A] mr-1">
                {data.contentCard.plusLabel}
              </b>
              {data.contentCard.plusTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-full bg-[#F4F7FB] border border-[#0B1D3A]/10 text-[12.5px] font-semibold text-[#0B1D3A] hover:border-[#C99A2E]/50 hover:bg-[#FBF5E7] transition-colors"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom 2-Column Row: Interactive Tools Deck (Navy) + Experts (Glass) */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.12fr_1fr] gap-6 mt-6">
          {/* Card 2: Deep Navy Interactive Tools Deck */}
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="rounded-[20px] p-7 lg:p-8 text-white flex flex-col relative overflow-hidden shadow-[0_24px_60px_-16px_rgba(7,26,73,0.45)] border border-white/10"
            style={{ background: BG_NAVY }}
          >
            <div className="inline-flex items-center gap-2.5 w-fit px-3 py-1.5 rounded-full bg-white/10 border border-white/15 font-bold text-[13.5px] relative z-10">
              <span
                className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
                }}
              >
                <TrackChangesRoundedIcon sx={{ fontSize: 16 }} />
              </span>
              <span>{data.toolsCard.kicker}</span>
            </div>

            <h3 className="text-[24px] lg:text-[28px] font-extrabold text-white leading-[1.18] tracking-[-0.025em] mt-4 mb-5 relative z-10">
              {data.toolsCard.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 relative z-10">
              {/* Interactive Quiz Module */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[14px] p-4 flex flex-col transition-colors">
                <div className="min-h-[172px] flex flex-col justify-center gap-2.5">
                  <strong className="text-[14.5px] font-bold leading-snug text-white">
                    {data.toolsCard.quiz.question}
                  </strong>
                  <div className="flex gap-1.5">
                    {data.toolsCard.quiz.options.map((opt, idx) => {
                      const chosen = selectedReraIdx === idx;
                      const right = idx === data.toolsCard.quiz.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedReraIdx(idx)}
                          className={`flex-1 inline-flex items-center justify-center gap-0.5 py-1.5 rounded-[7px] text-[13px] font-extrabold transition-all cursor-pointer ${
                            chosen && right
                              ? "bg-[#34D399] text-[#0B1D3A] flex-[1.35] shadow-sm"
                              : chosen
                                ? "bg-[#FB7185] text-white"
                                : "bg-white text-[#0B1D3A] hover:bg-[#FBF5E7]"
                          }`}
                        >
                          <span>{opt}</span>
                          {chosen && right && <CheckRoundedIcon sx={{ fontSize: 14 }} />}
                        </button>
                      );
                    })}
                  </div>
                  <span
                    className={`text-[11.5px] font-semibold leading-snug ${
                      isReraCorrect ? "text-[#34D399]" : "text-[#FDA4AF]"
                    }`}
                  >
                    {isReraCorrect
                      ? data.toolsCard.quiz.correctNote
                      : data.toolsCard.quiz.wrongNote}
                  </span>
                </div>
                <small className="block text-[12px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.quiz.tag}
                </small>
                <b className="block text-[17.5px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.quiz.title}
                </b>
                <p className="text-[13.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.quiz.desc}
                </p>
              </div>

              {/* Interactive Mock Simulation Module */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[14px] p-4 flex flex-col transition-colors">
                <div className="min-h-[172px] flex flex-col justify-center gap-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#E4C46A]">
                      Objection
                    </span>
                    <div className="flex gap-1">
                      {data.toolsCard.mock.scenarios.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setMockIdx(idx)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-colors ${
                            mockIdx === idx
                              ? "bg-[#E4C46A] text-[#0B1D3A]"
                              : "bg-white/15 text-white/80 hover:bg-white/25"
                          }`}
                        >
                          #{idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mockIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col gap-2"
                    >
                      <span className="text-[13.5px] font-semibold leading-snug text-[#0B1D3A] bg-white rounded-[10px] rounded-bl-[2px] px-3 py-2 mr-3">
                        {activeMock.customerMsg}
                      </span>
                      <span className="text-[13.5px] font-bold leading-snug text-[#0B1D3A] bg-[#E4C46A] rounded-[10px] rounded-br-[2px] px-3 py-2 ml-3">
                        {activeMock.agentMsg}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <small className="block text-[12px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.mock.tag}
                </small>
                <b className="block text-[17.5px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.mock.title}
                </b>
                <p className="text-[13.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.mock.desc}
                </p>
              </div>

              {/* Workshops Module */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[14px] p-4 flex flex-col transition-colors">
                <div className="min-h-[172px] flex flex-col items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#34D399]/35 text-[#34D399] text-[10px] font-extrabold tracking-[0.12em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                    {data.toolsCard.workshops.liveBadge}
                  </span>
                  <WorkshopIllustrationSvg className="w-[138px] h-auto" />
                </div>
                <small className="block text-[12px] font-bold text-[#E4C46A] mt-2">
                  {data.toolsCard.workshops.tag}
                </small>
                <b className="block text-[17.5px] font-extrabold text-white mt-0.5">
                  {data.toolsCard.workshops.title}
                </b>
                <p className="text-[13.5px] text-white/75 leading-snug mt-1">
                  {data.toolsCard.workshops.desc}
                </p>
              </div>
            </div>

            {/* Bottom Gold LMS Banner */}
            <div
              className="relative z-10 rounded-b-[14px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[#0B1D3A]"
              style={{
                background:
                  "linear-gradient(90deg, #D5AA45 0%, #E8CA74 50%, #D5AA45 100%)",
              }}
            >
              <b className="text-[19px] font-black">
                {data.toolsCard.lmsBanner.title}
              </b>
              <span className="text-[14.5px] font-bold">
                {data.toolsCard.lmsBanner.subtitle}
              </span>
            </div>
          </motion.div>

          {/* Card 3: Experts */}
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="relative rounded-[20px] bg-white/90 backdrop-blur-xl border border-white/90 shadow-[0_20px_50px_-14px_rgba(11,29,58,0.12)] p-7 lg:p-8 flex flex-col overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-10 right-10 h-[3px] rounded-b-full"
              style={{
                background: "linear-gradient(90deg, #10B981, #047857)",
              }}
            />

            <div className="inline-flex items-center gap-2.5 w-fit px-3 py-1.5 rounded-full bg-[#E9FBF3] border border-[#10B981]/20 font-bold text-[13.5px] text-[#0B1D3A]">
              <span
                className="w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #10B981, #047857)",
                }}
              >
                <GroupsRoundedIcon sx={{ fontSize: 17 }} />
              </span>
              <span>{data.expertsCard.kicker}</span>
            </div>

            <h3 className="text-[24px] lg:text-[28px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em] mt-4 mb-5">
              {data.expertsCard.title}
            </h3>

            <div className="flex flex-col gap-3.5 flex-1 justify-center">
              {data.expertsCard.items.map((item) => (
                <TiltCard
                  key={item.variant}
                  max={3}
                  spotlight="rgba(16,185,129,0.12)"
                  className="flex items-center gap-4 bg-[#F8FAFD] hover:bg-white border border-[#0B1D3A]/[0.07] hover:border-[#C99A2E]/40 rounded-[14px] h-[112px] overflow-hidden pr-5 transition-all shadow-xs hover:shadow-md"
                >
                  <ExpertAvatarSvg
                    variant={item.variant}
                    className="relative z-10 w-[100px] h-[142px] shrink-0 self-end -mb-[30px] transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="relative z-10">
                    <span className="inline-block text-[9.5px] font-extrabold tracking-[0.16em] uppercase text-[#AA7A20] mb-0.5">
                      {item.tag}
                    </span>
                    <b className="block text-[19px] font-extrabold text-[#0B1D3A] leading-snug">
                      {item.title}
                    </b>
                    <p className="text-[14.5px] font-medium text-[#546175] leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Conic Gold Closing Punchline Strip */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="mt-8"
        >
          <ConicFrame
            radius={14}
            duration={7}
            innerClassName="bg-white/95 backdrop-blur-xl px-6 py-4 flex items-center justify-center gap-3 text-center"
          >
            <VerifiedRoundedIcon sx={{ fontSize: 24, color: "#C99A2E" }} />
            <p className="text-[20px] lg:text-[26px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug">
              {data.closingLine}
            </p>
          </ConicFrame>
        </motion.div>
      </div>
    </section>
  );
}
