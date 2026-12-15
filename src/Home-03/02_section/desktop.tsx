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
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import { useLanguage } from "../../context/LanguageContext";
import {
  ExpertAvatarSvg,
  WorkshopIllustrationSvg,
} from "../common/illustrations";
import {
  AccentHairline,
  AmbientBackdrop,
  ConicFrame,
  MessageBubble,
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

  const activeSegment =
    data.contentCard.segments[activeSegIdx] || data.contentCard.segments[0];
  const activeStage =
    data.contentCard.funnelStages[activeStageIdx] ||
    data.contentCard.funnelStages[0];
  const isReraCorrect = selectedReraIdx === data.toolsCard.quiz.correctIndex;
  const activeMock =
    data.toolsCard.mock.scenarios[mockIdx] || data.toolsCard.mock.scenarios[0];

  return (
    <section
      id="how"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-14 lg:py-18 relative overflow-hidden font-['Outfit'] fare-noise-overlay"
      style={{ background: BG_SOFT }}
    >
      <AmbientBackdrop grid arcs={false} />

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 xl:px-12 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          icon={<BoltRoundedIcon sx={{ fontSize: 14 }} />}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          telugu={language === "te"}
          compact
        />

        {/* Card 1: Content — Interactive Segments & 7-Stage Funnel */}
        <motion.div
          variants={revealScale}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="relative rounded-[4px] bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/45 shadow-[0_16px_42px_-12px_rgba(11,29,58,0.1)] hover:shadow-[0_22px_50px_-14px_rgba(11,29,58,0.14)] transition-all p-6 lg:p-7 grid grid-cols-1 xl:grid-cols-[276px_minmax(0,1fr)] gap-7 lg:gap-9 items-center overflow-hidden"
        >
          <AccentHairline gradient="linear-gradient(90deg, #2563EB, #C99A2E, #10B981)" />

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-[#2563EB]/15 font-bold text-[13px] text-[#0B1D3A]">
              <span
                className="w-6 h-6 rounded-[4px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                }}
              >
                <MenuBookRoundedIcon sx={{ fontSize: 14 }} />
              </span>
              <span>{data.contentCard.kicker}</span>
            </div>
            <h3 className="text-[22px] lg:text-[25px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em] mt-3.5 mb-2.5">
              {data.contentCard.title}
            </h3>
            <p className="text-[14.5px] font-medium text-[#546175] leading-[1.62]">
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
              className="grid grid-cols-3 md:grid-cols-6 gap-2.5"
            >
              {data.contentCard.segments.map((seg, idx) => {
                const Icon = SEGMENT_ICONS[seg.key];
                const isActive = activeSegIdx === idx;
                return (
                  <motion.li key={seg.key} variants={reveal}>
                    <button
                      type="button"
                      onClick={() => setActiveSegIdx(idx)}
                      className={`relative w-full flex flex-col items-center text-center p-2.5 rounded-[4px] border transition-all duration-300 cursor-pointer group ${
                        isActive
                          ? "border-[#C99A2E] shadow-[0_10px_22px_-8px_rgba(201,154,46,0.35)] -translate-y-0.5"
                          : "bg-[#FAFCFF] border-[#E6ECF5] hover:bg-white hover:border-[#0B1D3A]/20"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="h3-active-seg"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-[4px] bg-[#FBF5E7]/70 pointer-events-none"
                        />
                      )}
                      <span
                        className={`relative z-10 w-11 h-11 rounded-[4px] inline-flex items-center justify-center text-white mb-2 transition-transform duration-300 ${
                          isActive
                            ? "scale-105 -rotate-3"
                            : "group-hover:scale-105 group-hover:-rotate-3"
                        }`}
                        style={{
                          background: seg.gradient,
                          boxShadow: `0 8px 16px -6px ${seg.glow}`,
                        }}
                      >
                        <Icon sx={{ fontSize: 22 }} />
                      </span>
                      <b className="relative z-10 text-[12.5px] font-bold text-[#0B1D3A] leading-tight">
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
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="mt-2.5 px-3.5 py-2 rounded-[4px] bg-[#F8FAFD] border border-[#DCE5F2] flex items-center gap-2 text-[13px]"
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: "#C99A2E" }} />
                <span className="font-bold text-[#0B1D3A]">{activeSegment.label}:</span>
                <span className="font-medium text-[#546175]">{activeSegment.preview}</span>
              </motion.div>
            </AnimatePresence>

            {/* Compact Interactive 7-Stage Tapered Funnel */}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-4 mb-2">
              <p className="text-[13px] font-extrabold text-[#8A5A00]">
                {data.contentCard.funnelLabel}
              </p>
              <span className="px-2 py-0.5 rounded-[2px] bg-[#EEF4FF] text-[11px] font-bold text-[#1E3A74]">
                Stage {activeStageIdx + 1} / {data.contentCard.funnelStages.length}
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
                      className={`w-full min-h-[84px] text-white font-bold text-[12px] xl:text-[13px] leading-tight flex flex-col items-center justify-center text-center px-1.5 transition-all duration-300 cursor-pointer ${
                        selected
                          ? "scale-[1.03] brightness-115 shadow-md"
                          : "opacity-88 hover:opacity-100"
                      }`}
                    >
                      <span className="text-[9.5px] font-extrabold opacity-65 mb-0.5">
                        0{i + 1}
                      </span>
                      <span>{stage.label}</span>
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
                className="mt-2.5 px-3.5 py-2 rounded-[4px] bg-[#FBF5E7]/85 border border-[#C99A2E]/30 flex items-center gap-2 text-[13px]"
              >
                <span className="w-2 h-2 rounded-full bg-[#C99A2E] shrink-0" />
                <b className="text-[#0B1D3A] font-bold">{activeStage.label}:</b>
                <span className="text-[#546175] font-medium">{activeStage.tip}</span>
              </motion.div>
            </AnimatePresence>

            {/* Plus Topic Chips */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              <b className="text-[12.5px] font-extrabold text-[#0B1D3A] mr-1">
                {data.contentCard.plusLabel}
              </b>
              {data.contentCard.plusTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-0.5 rounded-full bg-[#F4F7FB] border border-[#DCE5F2] text-[12px] font-semibold text-[#0B1D3A] hover:border-[#C99A2E]/60 hover:bg-[#FBF5E7] transition-colors"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom 2-Column Row: Interactive Tools Deck (Navy) + Experts (Glass) */}
        <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.95fr] gap-6 mt-6">
          {/* Card 2: Deep Navy Interactive Tools Deck */}
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="rounded-[4px] p-6 lg:p-7 text-white flex flex-col relative overflow-hidden shadow-[0_22px_54px_-14px_rgba(7,26,73,0.48)] border border-white/15"
            style={{ background: BG_NAVY }}
          >
            <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-white/10 border border-white/15 font-bold text-[13px] relative z-10">
              <span
                className="w-6 h-6 rounded-[4px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #6D28D9)",
                }}
              >
                <TrackChangesRoundedIcon sx={{ fontSize: 15 }} />
              </span>
              <span>{data.toolsCard.kicker}</span>
            </div>

            <h3 className="text-[22px] lg:text-[25px] font-extrabold text-white leading-[1.18] tracking-[-0.025em] mt-3.5 mb-5 relative z-10">
              {data.toolsCard.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 relative z-10">
              {/* Interactive Quiz Module */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[158px] flex flex-col justify-center gap-2">
                  <strong className="text-[13.5px] font-bold leading-snug text-white">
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
                          className={`flex-1 inline-flex items-center justify-center gap-0.5 py-1.5 rounded-[2px] text-[12.5px] font-extrabold transition-all cursor-pointer ${
                            chosen && right
                              ? "bg-[#34D399] text-[#0B1D3A] flex-[1.3] shadow-xs"
                              : chosen
                                ? "bg-[#FB7185] text-white"
                                : "bg-white text-[#0B1D3A] hover:bg-[#FBF5E7]"
                          }`}
                        >
                          <span>{opt}</span>
                          {chosen && right && <CheckRoundedIcon sx={{ fontSize: 13 }} />}
                        </button>
                      );
                    })}
                  </div>
                  <span
                    className={`text-[11px] font-semibold leading-snug ${
                      isReraCorrect ? "text-[#34D399]" : "text-[#FDA4AF]"
                    }`}
                  >
                    {isReraCorrect
                      ? data.toolsCard.quiz.correctNote
                      : data.toolsCard.quiz.wrongNote}
                  </span>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.quiz.tag}
                  </small>
                  <b className="block text-[16px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.quiz.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.quiz.desc}
                  </p>
                </div>
              </div>

              {/* Interactive Mock Simulation Module with MessageBubble Shapes */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[158px] flex flex-col justify-center gap-2">
                  <div className="flex items-center justify-between">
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
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex flex-col gap-2 px-1.5"
                    >
                      <MessageBubble
                        variant="customer"
                        tail="chat-left"
                        compact
                        className="mr-2"
                      >
                        {activeMock.customerMsg}
                      </MessageBubble>
                      <MessageBubble
                        variant="agent"
                        tail="chat-right"
                        compact
                        className="ml-2"
                      >
                        {activeMock.agentMsg}
                      </MessageBubble>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="pt-2 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.mock.tag}
                  </small>
                  <b className="block text-[16px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.mock.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.mock.desc}
                  </p>
                </div>
              </div>

              {/* Workshops Module */}
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[158px] flex flex-col items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#34D399]/35 text-[#34D399] text-[10px] font-extrabold tracking-[0.12em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                    {data.toolsCard.workshops.liveBadge}
                  </span>
                  <WorkshopIllustrationSvg className="w-[128px] h-auto" />
                </div>
                <div className="pt-2 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.workshops.tag}
                  </small>
                  <b className="block text-[16px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.workshops.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.workshops.desc}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Gold LMS Banner */}
            <div
              className="relative z-10 rounded-b-[4px] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[#0B1D3A]"
              style={{
                background:
                  "linear-gradient(90deg, #D5AA45 0%, #E8CA74 50%, #D5AA45 100%)",
              }}
            >
              <b className="text-[17px] font-black">
                {data.toolsCard.lmsBanner.title}
              </b>
              <span className="text-[13.5px] font-bold">
                {data.toolsCard.lmsBanner.subtitle}
              </span>
            </div>
          </motion.div>

          {/* Card 3: Experts — Compact, Aligned Horizontal Cards */}
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="relative rounded-[4px] bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/45 shadow-[0_16px_42px_-12px_rgba(11,29,58,0.1)] hover:shadow-[0_22px_50px_-14px_rgba(11,29,58,0.14)] transition-all p-6 lg:p-7 flex flex-col overflow-hidden"
          >
            <AccentHairline gradient="linear-gradient(90deg, #10B981, #047857)" />

            <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full bg-[#E9FBF3] border border-[#10B981]/20 font-bold text-[13px] text-[#0B1D3A]">
              <span
                className="w-6 h-6 rounded-[4px] inline-flex items-center justify-center text-white shrink-0"
                style={{
                  background: "linear-gradient(135deg, #10B981, #047857)",
                }}
              >
                <GroupsRoundedIcon sx={{ fontSize: 15 }} />
              </span>
              <span>{data.expertsCard.kicker}</span>
            </div>

            <h3 className="text-[22px] lg:text-[25px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em] mt-3.5 mb-5">
              {data.expertsCard.title}
            </h3>

            <div className="flex flex-col gap-3 flex-1 justify-center">
              {data.expertsCard.items.map((item, idx) => (
                <TiltCard
                  key={item.variant}
                  max={3}
                  spotlight="rgba(16,185,129,0.12)"
                  className="flex items-center justify-between gap-3.5 bg-[#F8FAFD] hover:bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/60 rounded-[4px] h-[98px] overflow-hidden pr-4 transition-all shadow-[0_4px_12px_rgba(11,29,58,0.03)] hover:shadow-[0_12px_26px_-8px_rgba(11,29,58,0.12)]"
                >
                  <div className="flex items-center gap-3.5 h-full min-w-0">
                    <div className="w-[84px] h-full bg-[#EEF4FF]/80 border-r border-[#DCE5F2]/80 flex items-end justify-center shrink-0 overflow-hidden">
                      <ExpertAvatarSvg
                        variant={item.variant}
                        className="w-[80px] h-[116px] -mb-[20px] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="relative z-10 min-w-0">
                      <span className="inline-block text-[9.5px] font-extrabold tracking-[0.15em] uppercase text-[#8A5A00]">
                        {item.tag}
                      </span>
                      <b className="block text-[17px] font-extrabold text-[#0B1D3A] leading-tight truncate">
                        {item.title}
                      </b>
                      <p className="text-[13.5px] font-medium text-[#546175] leading-snug mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-[28px] font-black text-[#0B1D3A]/[0.06] select-none shrink-0"
                  >
                    0{idx + 1}
                  </span>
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
          className="mt-6"
        >
          <ConicFrame
            radius={4}
            duration={7}
            innerClassName="bg-white px-5 py-3.5 flex items-center justify-center gap-2.5 text-center shadow-[0_8px_24px_-8px_rgba(11,29,58,0.08)]"
          >
            <VerifiedRoundedIcon sx={{ fontSize: 22, color: "#C99A2E" }} />
            <p className="text-[18px] lg:text-[21px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug">
              {data.closingLine}
            </p>
          </ConicFrame>
        </motion.div>
      </div>
    </section>
  );
}
