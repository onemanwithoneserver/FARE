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
  ConicFrame,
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
      className="w-full py-12 px-5 font-['Outfit']"
      style={{ background: BG_SOFT }}
    >
      <SectionHeading
        eyebrow={data.eyebrow}
        icon={<BoltRoundedIcon sx={{ fontSize: 12 }} />}
        lead={data.headlineLead}
        accent={data.headlineAccent}
        telugu={language === "te"}
        mobile
      />

      {/* Content Card */}
      <div className="relative bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_32px_-8px_rgba(11,29,58,0.1)] p-5 overflow-hidden">
        <AccentHairline gradient="linear-gradient(90deg, #2563EB, #C99A2E, #10B981)" />
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#EEF4FF] font-bold text-[12.5px] text-[#0B1D3A]">
          <span
            className="w-5 h-5 rounded-[4px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)" }}
          >
            <MenuBookRoundedIcon sx={{ fontSize: 13 }} />
          </span>
          <span>{data.contentCard.kicker}</span>
        </div>
        <h3 className="text-[19.5px] font-extrabold text-[#0B1D3A] leading-snug mt-3 mb-1.5">
          {data.contentCard.title}
        </h3>
        <p className="text-[13.5px] text-[#546175] leading-relaxed mb-4">
          {data.contentCard.description}
        </p>

        {/* Interactive 3x2 Segment Grid */}
        <ul className="grid grid-cols-3 gap-2">
          {data.contentCard.segments.map((seg, idx) => {
            const Icon = SEGMENT_ICONS[seg.key];
            const isActive = activeSegIdx === idx;
            return (
              <li key={seg.key}>
                <button
                  type="button"
                  onClick={() => setActiveSegIdx(idx)}
                  className={`w-full flex flex-col items-center text-center p-2 rounded-[4px] border cursor-pointer transition-all ${
                    isActive
                      ? "bg-[#FBF5E7]/75 border-[#C99A2E] shadow-xs"
                      : "bg-[#FAFCFF] border-[#E6ECF5]"
                  }`}
                >
                  <span
                    className="w-10 h-10 rounded-[4px] inline-flex items-center justify-center text-white mb-1.5"
                    style={{
                      background: seg.gradient,
                      boxShadow: `0 6px 14px -4px ${seg.glow}`,
                    }}
                  >
                    <Icon sx={{ fontSize: 20 }} />
                  </span>
                  <b className="text-[11px] font-bold text-[#0B1D3A] leading-tight">
                    {seg.label}
                  </b>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-3 px-3 py-2 rounded-[4px] bg-[#F8FAFD] border border-[#DCE5F2] flex items-start gap-2 text-[12.5px]">
          <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: "#C99A2E", marginTop: "2px" }} />
          <p className="text-[#546175] leading-snug">
            <b className="text-[#0B1D3A]">{activeSegment.label}: </b>
            {activeSegment.preview}
          </p>
        </div>

        {/* Interactive Vertical Funnel */}
        <p className="text-[13px] font-bold text-[#8A5A00] mt-4 mb-2">
          {data.contentCard.funnelLabel}
        </p>
        <ol className="flex flex-col items-center gap-1.5">
          {data.contentCard.funnelStages.map((stage, i) => {
            const selected = activeStageIdx === i;
            return (
              <li key={i} style={{ width: `${stage.mobileWidthPercent}%` }}>
                <button
                  type="button"
                  onClick={() => setActiveStageIdx(i)}
                  style={{ backgroundColor: stage.color }}
                  className={`w-full min-h-[36px] rounded-[4px] text-white font-bold text-[12.5px] flex items-center justify-center text-center px-3 py-1.5 cursor-pointer transition-all ${
                    selected ? "ring-2 ring-[#E4C46A] scale-[1.02]" : "opacity-90"
                  }`}
                >
                  {stage.label}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-2.5 px-3 py-2 rounded-[4px] bg-[#FBF5E7] border border-[#C99A2E]/25 text-[12.5px] font-medium text-[#546175]">
          <b className="text-[#0B1D3A]">{activeStage.label}: </b>
          {activeStage.tip}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 mt-3.5">
          <b className="text-[12px] font-extrabold text-[#0B1D3A] mr-1">
            {data.contentCard.plusLabel}
          </b>
          {data.contentCard.plusTopics.map((topic) => (
            <span
              key={topic}
              className="px-2.5 py-0.5 rounded-full bg-[#F4F7FB] border border-[#DCE5F2] text-[11px] font-semibold text-[#0B1D3A]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Tools Card (Navy) */}
      <div
        className="rounded-[4px] p-5 text-white mt-5 border border-white/15 shadow-[0_18px_40px_-10px_rgba(7,26,73,0.45)]"
        style={{ background: BG_NAVY }}
      >
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 font-bold text-[12.5px]">
          <span
            className="w-5 h-5 rounded-[4px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #8B5CF6, #6D28D9)" }}
          >
            <TrackChangesRoundedIcon sx={{ fontSize: 13 }} />
          </span>
          <span>{data.toolsCard.kicker}</span>
        </div>
        <h3 className="text-[19.5px] font-extrabold text-white leading-snug mt-3 mb-4">
          {data.toolsCard.title}
        </h3>

        <div className="flex flex-col gap-3">
          {/* Quiz */}
          <div className="bg-white/[0.08] border border-white/15 rounded-[4px] p-3.5">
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

          {/* Mock Sim with MessageBubble Shapes */}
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

          {/* Workshops */}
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

      {/* Experts Card */}
      <div className="relative bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_12px_32px_-8px_rgba(11,29,58,0.1)] p-5 mt-5 overflow-hidden">
        <AccentHairline gradient="linear-gradient(90deg, #10B981, #047857)" />
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#E9FBF3] font-bold text-[12.5px] text-[#0B1D3A]">
          <span
            className="w-5 h-5 rounded-[4px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #10B981, #047857)" }}
          >
            <GroupsRoundedIcon sx={{ fontSize: 13 }} />
          </span>
          <span>{data.expertsCard.kicker}</span>
        </div>
        <h3 className="text-[19.5px] font-extrabold text-[#0B1D3A] leading-snug mt-3 mb-3.5">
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

      <div className="mt-5">
        <ConicFrame
          radius={4}
          duration={7}
          innerClassName="bg-white px-4 py-3 flex items-center gap-2.5"
        >
          <VerifiedRoundedIcon sx={{ fontSize: 19, color: "#C99A2E" }} />
          <p className="text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug">
            {data.closingLine}
          </p>
        </ConicFrame>
      </div>
    </section>
  );
}
