import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import ParkRoundedIcon from "@mui/icons-material/ParkRounded";
import PieChartRoundedIcon from "@mui/icons-material/PieChartRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import { useLanguage } from "../../context/LanguageContext";
import {
  ExpertAvatarSvg,
  WorkshopIllustrationSvg,
} from "../common/illustrations";
import {
  AmbientBackdrop,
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
  const ActiveSegmentIcon = SEGMENT_ICONS[activeSegment.key];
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

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeading
          eyebrow={data.eyebrow}
          icon={<BoltRoundedIcon sx={{ fontSize: 14 }} />}
          lead={data.headlineLead}
          accent={data.headlineAccent}
          telugu={language === "te"}
          align="left"
          compact
        />

        <p className="-mt-5 mb-7 max-w-[760px] text-[13.5px] font-medium leading-relaxed text-[#64748B]">
          {data.contentCard.description}
        </p>

                                                                                      
        <motion.div
          variants={revealScale}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="relative rounded-[4px] bg-white border border-[#DCE5F2] shadow-[0_14px_36px_-14px_rgba(11,29,58,0.12)] p-5 lg:p-6 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.62fr_1.38fr] gap-6 lg:gap-8">
            <div className="flex flex-col">
              <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#8A5A00] mb-3">
                <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#FBF5E7]">
                  <BoltRoundedIcon sx={{ fontSize: 13 }} />
                </span>
                {data.contentCard.kicker}
              </span>
              <h3 className="text-[21px] lg:text-[24px] font-extrabold text-[#0B1D3A] leading-[1.15] tracking-[-0.025em]">
                {data.contentCard.title}
              </h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSegment.key}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.16 }}
                  className="mt-4 p-3 rounded-[4px] bg-[#F8FAFD] border border-[#E6ECF5] flex items-start gap-2.5"
                >
                  <span
                    className="w-8 h-8 shrink-0 rounded-[4px] inline-flex items-center justify-center text-white"
                    style={{
                      background: activeSegment.gradient,
                      boxShadow: `0 5px 12px -4px ${activeSegment.glow}`,
                    }}
                  >
                    <ActiveSegmentIcon sx={{ fontSize: 17 }} />
                  </span>
                  <span>
                    <b className="block text-[11.5px] font-extrabold text-[#0B1D3A]">
                      {activeSegment.label}
                    </b>
                    <span className="block text-[11px] leading-snug text-[#546175] mt-0.5">
                      {activeSegment.preview}
                    </span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#64748B] mb-2">
                Choose your property segment
              </p>
              <motion.ul
                variants={sequence}
                initial="hidden"
                whileInView="visible"
                viewport={IN_VIEW}
                className="grid grid-cols-3 lg:grid-cols-6 gap-2"
              >
                {data.contentCard.segments.map((seg, idx) => {
                  const Icon = SEGMENT_ICONS[seg.key];
                  const isActive = activeSegIdx === idx;
                  return (
                    <motion.li key={seg.key} variants={reveal} className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setActiveSegIdx(idx)}
                        className={`relative w-full min-h-[70px] flex flex-col items-center justify-center gap-1.5 px-1.5 py-2 rounded-[4px] border text-center transition-all duration-300 cursor-pointer group ${
                          isActive
                            ? "border-[#C99A2E] bg-[#FBF5E7]/75 shadow-[0_8px_18px_-8px_rgba(201,154,46,0.3)]"
                            : "bg-[#F8FAFD] border-[#E6ECF5] hover:bg-white hover:border-[#0B1D3A]/20"
                        }`}
                      >
                        <span
                          className="relative z-10 w-8 h-8 shrink-0 rounded-[4px] inline-flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105"
                          style={{
                            background: seg.gradient,
                            boxShadow: `0 5px 12px -5px ${seg.glow}`,
                          }}
                        >
                          <Icon sx={{ fontSize: 17 }} />
                        </span>
                        <b className="relative z-10 text-[9px] font-bold text-[#0B1D3A] leading-tight">
                          {seg.label}
                        </b>
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <div className="mt-4 pt-3 border-t border-[#E6ECF5]">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="text-[11px] font-extrabold text-[#8A5A00]">
                    {data.contentCard.funnelLabel}
                  </p>
                  <span className="text-[9px] font-bold text-[#64748B] whitespace-nowrap">
                    {String(activeStageIdx + 1).padStart(2, "0")} / {String(data.contentCard.funnelStages.length).padStart(2, "0")}
                  </span>
                </div>

                <ol className="grid grid-cols-7 gap-0.5">
                {data.contentCard.funnelStages.map((stage, i) => {
                  const selected = activeStageIdx === i;
                  return (
                    <li key={i} className="min-w-0">
                      <button
                        type="button"
                        onMouseEnter={() => setActiveStageIdx(i)}
                        onFocus={() => setActiveStageIdx(i)}
                        onClick={() => setActiveStageIdx(i)}
                        style={{
                          backgroundColor: stage.color,
                          clipPath: stage.clipPath,
                        }}
                        className={`w-full min-h-[58px] flex flex-col items-center justify-center text-center px-1 py-1.5 text-white transition-all duration-300 cursor-pointer ${
                          selected
                            ? "brightness-110 -translate-y-0.5 drop-shadow-md"
                            : "opacity-90 hover:opacity-100"
                        }`}
                      >
                        <span className="text-[8px] font-black opacity-70">
                          0{i + 1}
                        </span>
                        <span className="text-[9px] font-bold leading-tight">
                          {stage.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
                </ol>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStageIdx}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.16 }}
                    className="mt-2 text-[10px] leading-snug text-[#64748B]"
                  >
                    <b className="text-[#0B1D3A]">{activeStage.label}: </b>
                    {activeStage.tip}
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-1 mt-2">
                  <b className="text-[9px] font-extrabold text-[#64748B] mr-1">
                  {data.contentCard.plusLabel}
                  </b>
                  {data.contentCard.plusTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-full bg-[#F4F7FB] border border-[#DCE5F2] text-[9px] font-semibold text-[#0B1D3A] hover:border-[#C99A2E]/60 hover:bg-[#FBF5E7] transition-colors"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

                                                                                     
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.92fr] gap-6 mt-6 items-stretch">
                                                          
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="rounded-[4px] p-6 lg:p-7 text-white flex flex-col justify-between relative overflow-hidden shadow-[0_22px_54px_-14px_rgba(7,26,73,0.48)] border border-white/15"
            style={{ background: BG_NAVY }}
          >
            <div className="flex items-center gap-2 mb-2 relative z-10">
              <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#E4C46A]/15 border border-[#E4C46A]/30 text-[#E4C46A]">
                <BoltRoundedIcon sx={{ fontSize: 13 }} />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#E4C46A]">
                {data.toolsCard.kicker}
              </span>
            </div>
            <h3 className="text-[22px] lg:text-[24px] font-extrabold text-white leading-[1.18] tracking-[-0.025em] mb-5 relative z-10">
              {data.toolsCard.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 relative z-10">
                                             
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[154px] flex flex-col justify-center gap-2.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-[2px] bg-[#E4C46A]/15 border border-[#E4C46A]/30 text-[#E4C46A] text-[9.5px] font-extrabold tracking-[0.12em] uppercase">
                      Quick Quiz
                    </span>
                    <span className="text-[10px] font-semibold text-white/60">
                      RERA Sec 13
                    </span>
                  </div>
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
                              ? "bg-[#34D399] text-[#0B1D3A] flex-[1.35] shadow-[0_4px_14px_rgba(52,211,153,0.35)]"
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
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={isReraCorrect ? "ok" : "err"}
                      initial={{ opacity: 0, y: 2 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -2 }}
                      transition={{ duration: 0.15 }}
                      className={`text-[11px] font-bold leading-snug ${
                        isReraCorrect ? "text-[#34D399]" : "text-[#FDA4AF]"
                      }`}
                    >
                      {isReraCorrect
                        ? data.toolsCard.quiz.correctNote
                        : data.toolsCard.quiz.wrongNote}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="pt-2.5 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.quiz.tag}
                  </small>
                  <b className="block text-[15.5px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.quiz.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.quiz.desc}
                  </p>
                </div>
              </div>

                                                        
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[154px] flex flex-col justify-center gap-2">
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
                <div className="pt-2.5 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.mock.tag}
                  </small>
                  <b className="block text-[15.5px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.mock.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.mock.desc}
                  </p>
                </div>
              </div>

                                      
              <div className="bg-white/[0.08] hover:bg-white/[0.11] border border-white/15 border-b-0 rounded-t-[4px] p-3.5 flex flex-col justify-between transition-colors">
                <div className="min-h-[154px] flex flex-col items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#34D399]/35 text-[#34D399] text-[10px] font-extrabold tracking-[0.12em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                    {data.toolsCard.workshops.liveBadge}
                  </span>
                  <WorkshopIllustrationSvg className="w-[124px] h-auto" />
                </div>
                <div className="pt-2.5 border-t border-white/10">
                  <small className="block text-[11px] font-bold text-[#E4C46A]">
                    {data.toolsCard.workshops.tag}
                  </small>
                  <b className="block text-[15.5px] font-extrabold text-white mt-0.5">
                    {data.toolsCard.workshops.title}
                  </b>
                  <p className="text-[12.5px] text-white/75 leading-snug mt-0.5">
                    {data.toolsCard.workshops.desc}
                  </p>
                </div>
              </div>
            </div>

                                          
            <div
              className="relative z-10 rounded-b-[4px] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[#0B1D3A]"
              style={{
                background:
                  "linear-gradient(90deg, #D5AA45 0%, #E8CA74 50%, #D5AA45 100%)",
              }}
            >
              <b className="text-[16.5px] font-black">
                {data.toolsCard.lmsBanner.title}
              </b>
              <span className="text-[13px] font-bold">
                {data.toolsCard.lmsBanner.subtitle}
              </span>
            </div>
          </motion.div>

                                                              
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="relative rounded-[4px] bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/45 shadow-[0_16px_42px_-12px_rgba(11,29,58,0.1)] transition-all p-6 lg:p-7 flex flex-col justify-between overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#FBF5E7] text-[#8A5A00]">
                <VerifiedRoundedIcon sx={{ fontSize: 14 }} />
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A00]">
                {data.expertsCard.kicker}
              </span>
            </div>
            <h3 className="text-[22px] lg:text-[24px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em] mb-5">
              {data.expertsCard.title}
            </h3>

            <div className="flex flex-col gap-3 flex-1 justify-between">
              {data.expertsCard.items.map((item) => (
                <TiltCard
                  key={item.variant}
                  max={3}
                  spotlight="rgba(16,185,129,0.12)"
                  className="flex-1 flex items-center justify-between gap-3.5 bg-[#F8FAFD] hover:bg-white border border-[#DCE5F2] hover:border-[#C99A2E]/60 rounded-[4px] min-h-[96px] overflow-hidden pr-4 transition-all shadow-[0_4px_12px_rgba(11,29,58,0.03)] hover:shadow-[0_12px_26px_-8px_rgba(11,29,58,0.12)]"
                >
                  <div className="flex items-center gap-3.5 h-full min-w-0">
                    <div className="w-[84px] h-full bg-[#EEF4FF]/80 border-r border-[#DCE5F2]/80 flex items-end justify-center shrink-0 overflow-hidden">
                      <ExpertAvatarSvg
                        variant={item.variant}
                        className="w-[80px] h-[116px] -mb-[20px] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="relative z-10 min-w-0 py-2">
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
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </div>

                                                  
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="mt-6 pt-4 border-t border-[#DCE5F2] text-center"
        >
          <span className="block w-9 h-[2px] mx-auto mb-3 bg-[#C99A2E]" />
          <p className="text-[18px] lg:text-[21px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] leading-snug">
            {data.closingLine}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
