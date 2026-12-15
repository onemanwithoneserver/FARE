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
  MessageBubble,
  SectionHeading,
} from "../common/primitives";
import { BG_NAVY, BG_SOFT } from "../common/tokens";
import { getData, type SegmentIconKey } from "./data";

const SEGMENT_ICONS: Record<SegmentIconKey, typeof HomeWorkRoundedIcon> = {
  residential: HomeWorkRoundedIcon,
  plotted: LocationOnRoundedIcon,
  commercial: ApartmentRoundedIcon,
  farm: ParkRoundedIcon,
  fractional: PieChartRoundedIcon,
  reits: TrendingUpRoundedIcon,
};

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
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
      className="w-full py-12 px-5 font-['Outfit']"
      style={{ background: BG_SOFT }}
    >
      <SectionHeading
        eyebrow={data.eyebrow}
        icon={<BoltRoundedIcon sx={{ fontSize: 12 }} />}
        lead={data.headlineLead}
        accent={data.headlineAccent}
        telugu={language === "te"}
        align="left"
        mobile
      />

      <div className="relative rounded-[4px] bg-white border border-[#DCE5F2] shadow-[0_14px_34px_-14px_rgba(11,29,58,0.12)] p-4 sm:p-5 overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#FBF5E7] text-[#8A5A00]">
            <BoltRoundedIcon sx={{ fontSize: 13 }} />
          </span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A00]">
            {data.contentCard.kicker}
          </span>
        </div>
        <h3 className="text-[20px] font-extrabold text-[#0B1D3A] leading-[1.18] tracking-[-0.025em]">
          {data.contentCard.title}
        </h3>
        <p className="text-[13px] text-[#546175] leading-relaxed mt-2 mb-4">
          {data.contentCard.description}
        </p>

        <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#64748B] mb-2">
          Choose your property segment
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {data.contentCard.segments.map((seg, idx) => {
            const Icon = SEGMENT_ICONS[seg.key];
            const isActive = activeSegIdx === idx;
            return (
              <li key={seg.key}>
                <button
                  type="button"
                  onClick={() => setActiveSegIdx(idx)}
                  className={`w-full min-h-[56px] flex items-center gap-2 px-2 py-2 rounded-[4px] border text-left cursor-pointer transition-all ${
                    isActive
                      ? "bg-[#FBF5E7]/75 border-[#C99A2E] shadow-[0_6px_16px_-8px_rgba(201,154,46,0.45)]"
                      : "bg-[#F8FAFD] border-[#E6ECF5] hover:border-[#C99A2E]/50"
                  }`}
                >
                  <span
                    className="w-8 h-8 shrink-0 rounded-[4px] inline-flex items-center justify-center text-white"
                    style={{
                      background: seg.gradient,
                      boxShadow: `0 6px 14px -4px ${seg.glow}`,
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </span>
                  <b className="text-[10.5px] font-bold text-[#0B1D3A] leading-tight">
                    {seg.label}
                  </b>
                </button>
              </li>
            );
          })}
        </ul>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSegment.key}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            className="mt-3 p-3 rounded-[4px] bg-[#F8FAFD] border border-[#E6ECF5] flex items-center gap-2.5"
          >
            <span
              className="w-9 h-9 shrink-0 rounded-[4px] inline-flex items-center justify-center text-white"
              style={{
                background: activeSegment.gradient,
                boxShadow: `0 5px 12px -4px ${activeSegment.glow}`,
              }}
            >
              <ActiveSegmentIcon sx={{ fontSize: 19 }} />
            </span>
            <p className="text-[11px] leading-snug text-[#546175]">
              <b className="block text-[12px] text-[#0B1D3A] mb-0.5">
                {activeSegment.label}
              </b>
              {activeSegment.preview}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 pt-4 border-t border-[#E6ECF5]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-[12px] font-extrabold text-[#0B1D3A] leading-snug">
              {data.contentCard.funnelLabel}
            </p>
            <span className="px-2 py-1 rounded-full bg-[#F4F7FB] text-[9px] font-extrabold text-[#1E3A74] whitespace-nowrap">
              {String(activeStageIdx + 1).padStart(2, "0")} / {String(data.contentCard.funnelStages.length).padStart(2, "0")}
            </span>
          </div>
          <ol className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 -mx-1 px-1">
            {data.contentCard.funnelStages.map((stage, i) => {
              const selected = activeStageIdx === i;
              return (
                <li key={i} className="w-[116px] shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={() => setActiveStageIdx(i)}
                    onFocus={() => setActiveStageIdx(i)}
                    className={`w-full h-[68px] flex flex-col items-start justify-between text-left p-2.5 rounded-[4px] border transition-all cursor-pointer ${
                      selected
                        ? "text-white border-[#0B1D3A] shadow-[0_8px_18px_-8px_rgba(11,29,58,0.35)]"
                        : "bg-white border-[#DCE5F2] text-[#0B1D3A]"
                    }`}
                    style={{
                      backgroundColor: selected ? stage.color : undefined,
                    }}
                  >
                    <span className={`text-[9px] font-black ${selected ? "text-[#E4C46A]" : "text-[#8A5A00]"}`}>
                      0{i + 1}
                    </span>
                    <span className="text-[11px] font-bold leading-tight">
                      {stage.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeStageIdx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
              className="mt-2 px-3 py-2.5 rounded-[4px] bg-[#FBF5E7] border border-[#C99A2E]/25 text-[11.5px] leading-snug text-[#546175]"
            >
              <b className="text-[#0B1D3A]">{activeStage.label}: </b>
              {activeStage.tip}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mt-4">
          <b className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#64748B] mr-1">
            {data.contentCard.plusLabel}
          </b>
          {data.contentCard.plusTopics.map((topic) => (
            <span
              key={topic}
              className="px-2.5 py-1 rounded-full bg-[#F4F7FB] border border-[#DCE5F2] text-[10px] font-semibold text-[#0B1D3A]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

                               
      <div
        className="relative rounded-[4px] p-5 text-white mt-5 border border-white/15 shadow-[0_18px_40px_-10px_rgba(7,26,73,0.45)] overflow-hidden"
        style={{ background: BG_NAVY }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#E4C46A]/15 border border-[#E4C46A]/30 text-[#E4C46A]">
            <BoltRoundedIcon sx={{ fontSize: 13 }} />
          </span>
          <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#E4C46A]">
            {data.toolsCard.kicker}
          </span>
        </div>
        <h3 className="text-[19.5px] font-extrabold text-white leading-snug mb-4">
          {data.toolsCard.title}
        </h3>

        <div className="flex flex-col gap-3">
                      
          <div className="bg-white/[0.08] border border-white/15 rounded-[4px] p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="px-2 py-0.5 rounded-[2px] bg-[#E4C46A]/15 border border-[#E4C46A]/30 text-[#E4C46A] text-[9.5px] font-extrabold tracking-[0.12em] uppercase">
                Quick Quiz
              </span>
              <span className="text-[10px] font-semibold text-white/60">
                RERA Sec 13
              </span>
            </div>
            <strong className="block text-[13.5px] font-bold leading-snug text-white mb-2">
              {data.toolsCard.quiz.question}
            </strong>
            <div className="flex gap-1.5 mb-2">
              {data.toolsCard.quiz.options.map((opt, idx) => {
                const chosen = selectedReraIdx === idx;
                const right = idx === data.toolsCard.quiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedReraIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 py-1.5 rounded-[2px] text-[12.5px] font-extrabold cursor-pointer ${
                      chosen && right
                        ? "bg-[#34D399] text-[#0B1D3A] flex-[1.3]"
                        : chosen
                          ? "bg-[#FB7185] text-white"
                          : "bg-white text-[#0B1D3A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {chosen && right && <CheckRoundedIcon sx={{ fontSize: 13 }} />}
                  </button>
                );
              })}
            </div>
            <p className={`text-[11px] font-semibold mb-2 ${isReraCorrect ? "text-[#34D399]" : "text-[#FDA4AF]"}`}>
              {isReraCorrect ? data.toolsCard.quiz.correctNote : data.toolsCard.quiz.wrongNote}
            </p>
            <small className="block text-[11px] font-bold text-[#E4C46A]">{data.toolsCard.quiz.tag}</small>
            <b className="block text-[15.5px] font-extrabold">{data.toolsCard.quiz.title}</b>
            <p className="text-[12.5px] text-white/75">{data.toolsCard.quiz.desc}</p>
          </div>

                                                    
          <div className="bg-white/[0.08] border border-white/15 rounded-[4px] p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#E4C46A]">
                Objection
              </span>
              <div className="flex gap-1">
                {data.toolsCard.mock.scenarios.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMockIdx(idx)}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                      mockIdx === idx ? "bg-[#E4C46A] text-[#0B1D3A]" : "bg-white/15 text-white/80"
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
                exit={{ opacity: 0, y: -3 }}
                className="flex flex-col gap-2 px-1.5 mb-2.5"
              >
                <MessageBubble variant="customer" tail="chat-left" compact className="mr-3">
                  {activeMock.customerMsg}
                </MessageBubble>
                <MessageBubble variant="agent" tail="chat-right" compact className="ml-3">
                  {activeMock.agentMsg}
                </MessageBubble>
              </motion.div>
            </AnimatePresence>
            <small className="block text-[11px] font-bold text-[#E4C46A]">{data.toolsCard.mock.tag}</small>
            <b className="block text-[15.5px] font-extrabold">{data.toolsCard.mock.title}</b>
            <p className="text-[12.5px] text-white/75">{data.toolsCard.mock.desc}</p>
          </div>

                           
          <div className="bg-white/[0.08] border border-white/15 rounded-t-[4px] p-3.5">
            <div className="flex flex-col items-center py-1 mb-2 gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#34D399] text-[10px] font-extrabold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                {data.toolsCard.workshops.liveBadge}
              </span>
              <WorkshopIllustrationSvg className="w-[116px] h-auto" />
            </div>
            <small className="block text-[11px] font-bold text-[#E4C46A]">{data.toolsCard.workshops.tag}</small>
            <b className="block text-[15.5px] font-extrabold">{data.toolsCard.workshops.title}</b>
            <p className="text-[12.5px] text-white/75">{data.toolsCard.workshops.desc}</p>
          </div>
        </div>

        <div
          className="rounded-b-[4px] px-4 py-2.5 text-[#0B1D3A]"
          style={{ background: "linear-gradient(90deg, #D5AA45, #E8CA74)" }}
        >
          <b className="block text-[15.5px] font-black">{data.toolsCard.lmsBanner.title}</b>
          <span className="block text-[12.5px] font-bold">{data.toolsCard.lmsBanner.subtitle}</span>
        </div>
      </div>

                          
      <div className="relative bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_32px_-8px_rgba(11,29,58,0.1)] p-5 mt-5 overflow-hidden">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex w-6 h-6 items-center justify-center rounded-[4px] bg-[#FBF5E7] text-[#8A5A00]">
            <VerifiedRoundedIcon sx={{ fontSize: 14 }} />
          </span>
          <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#8A5A00]">
            {data.expertsCard.kicker}
          </span>
        </div>
        <h3 className="text-[19.5px] font-extrabold text-[#0B1D3A] leading-snug mb-3.5">
          {data.expertsCard.title}
        </h3>

        <ul className="flex flex-col gap-2.5">
          {data.expertsCard.items.map((item) => (
            <li
              key={item.variant}
              className="flex items-center gap-3 bg-[#F8FAFD] border border-[#DCE5F2] rounded-[4px] h-[88px] overflow-hidden pr-3.5"
            >
              <div className="w-[74px] h-full bg-[#EEF4FF]/80 border-r border-[#DCE5F2]/80 flex items-end justify-center shrink-0 overflow-hidden">
                <ExpertAvatarSvg
                  variant={item.variant}
                  className="w-[72px] h-[106px] -mb-[18px]"
                />
              </div>
              <div className="py-2 min-w-0">
                <span className="block text-[9px] font-extrabold tracking-[0.14em] uppercase text-[#8A5A00]">
                  {item.tag}
                </span>
                <b className="block text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug truncate">
                  {item.title}
                </b>
                <p className="text-[12.5px] font-medium text-[#546175] leading-snug">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DCE5F2] text-center">
        <span className="block w-9 h-[2px] mx-auto mb-3 bg-[#C99A2E]" />
        <p className="text-[16px] font-extrabold text-[#0B1D3A] leading-snug">
          {data.closingLine}
        </p>
      </div>
    </section>
  );
}
