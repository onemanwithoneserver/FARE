import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import ParkRoundedIcon from "@mui/icons-material/ParkRounded";
import PieChartRoundedIcon from "@mui/icons-material/PieChartRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import QueryStatsRoundedIcon from "@mui/icons-material/QueryStatsRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import AdsClickRoundedIcon from "@mui/icons-material/AdsClickRounded";
import MarkChatUnreadRoundedIcon from "@mui/icons-material/MarkChatUnreadRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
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

type ToolTabKey = "quiz" | "mock" | "workshops";

const SEGMENT_ICONS: Record<SegmentIconKey, typeof HomeWorkRoundedIcon> = {
  residential: HomeWorkRoundedIcon,
  plotted: LocationOnRoundedIcon,
  commercial: ApartmentRoundedIcon,
  farm: ParkRoundedIcon,
  fractional: PieChartRoundedIcon,
  reits: TrendingUpRoundedIcon,
};

const STAGE_ICONS = [
  QueryStatsRoundedIcon,
  PersonSearchRoundedIcon,
  CampaignRoundedIcon,
  AdsClickRoundedIcon,
  MarkChatUnreadRoundedIcon,
  HandshakeRoundedIcon,
  KeyRoundedIcon,
];

export default function Desktop() {
  const { language } = useLanguage();
  const data = getData(language);

  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(5);
  const [activeToolTab, setActiveToolTab] = useState<ToolTabKey>("quiz");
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

  const toolTabs: Array<{
    key: ToolTabKey;
    label: string;
    icon: typeof QuizRoundedIcon;
  }> = [
    { key: "quiz", label: data.toolsCard.quiz.title, icon: QuizRoundedIcon },
    { key: "mock", label: data.toolsCard.mock.title, icon: ForumRoundedIcon },
    {
      key: "workshops",
      label: data.toolsCard.workshops.title,
      icon: GroupsRoundedIcon,
    },
  ];

  const titleParts = data.contentCard.title.split(". ");
  const leftCardHeading = titleParts[0]
    ? `${titleParts[0].replace(/\.$/, "")}.`
    : data.contentCard.title;
  const rightCardHeading = titleParts[1] || data.contentCard.funnelLabel;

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
          compact
        />

        <motion.div
          variants={revealScale}
          initial="hidden"
          whileInView="visible"
          viewport={IN_VIEW}
          className="rounded-[4px] bg-white border border-[#DCE5F2] shadow-[0_18px_46px_-14px_rgba(11,29,58,0.1)] p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-[0.96fr_1.04fr] gap-7 lg:gap-8"
        >
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-[19px] lg:text-[21px] font-extrabold text-[#0B1D3A] tracking-[-0.02em] mb-4">
                {leftCardHeading}
              </h3>

              <motion.ul
                variants={sequence}
                initial="hidden"
                whileInView="visible"
                viewport={IN_VIEW}
                className="grid grid-cols-3 gap-2.5"
              >
                {data.contentCard.segments.map((seg, idx) => {
                  const Icon = SEGMENT_ICONS[seg.key];
                  const isActive = activeSegIdx === idx;
                  return (
                    <motion.li key={seg.key} variants={reveal} className="flex">
                      <button
                        type="button"
                        onClick={() => setActiveSegIdx(idx)}
                        className={`relative w-full flex flex-col items-center justify-center text-center px-2.5 py-3 rounded-[4px] border transition-all duration-250 cursor-pointer group ${
                          isActive
                            ? "border-[#C99A2E] shadow-[0_10px_22px_-8px_rgba(201,154,46,0.34)] -translate-y-0.5"
                            : "bg-[#FAFCFF] border-[#E6ECF5] hover:bg-white hover:border-[#0B1D3A]/20"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="h3-active-seg"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-[4px] bg-[#FBF5E7]/75 pointer-events-none"
                          />
                        )}
                        <span
                          className={`relative z-10 w-10 h-10 rounded-[4px] inline-flex items-center justify-center text-white mb-2 transition-transform duration-250 ${
                            isActive ? "scale-105" : "group-hover:scale-105"
                          }`}
                          style={{
                            background: seg.gradient,
                            boxShadow: `0 6px 14px -5px ${seg.glow}`,
                          }}
                        >
                          <Icon sx={{ fontSize: 20 }} />
                        </span>
                        <b className="relative z-10 text-[12px] font-bold text-[#0B1D3A] leading-tight">
                          {seg.label}
                        </b>
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegment.key}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.16 }}
                className="mt-4 px-3.5 py-2.5 rounded-[4px] bg-[#F8FAFD] border border-[#DCE5F2] flex items-center gap-2 text-[13px]"
              >
                <AutoAwesomeRoundedIcon
                  sx={{ fontSize: 15, color: "#C99A2E", flexShrink: 0 }}
                />
                <span className="font-bold text-[#0B1D3A] shrink-0">
                  {activeSegment.label}:
                </span>
                <span className="font-medium text-[#546175] truncate">
                  {activeSegment.preview}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between lg:border-l lg:border-[#E6ECF5] lg:pl-8">
            <div>
              <div className="flex items-center justify-between gap-2 mb-5">
                <h3 className="text-[19px] lg:text-[21px] font-extrabold text-[#0B1D3A] tracking-[-0.02em]">
                  {rightCardHeading}
                </h3>
                <div className="inline-flex items-center gap-1.5 shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] border border-[#DCE5F2] text-[11px] font-extrabold text-[#1E3A74]">
                    0{activeStageIdx + 1} / 0{data.contentCard.funnelStages.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Previous stage"
                    onClick={() =>
                      setActiveStageIdx((prev) =>
                        prev === 0
                          ? data.contentCard.funnelStages.length - 1
                          : prev - 1
                      )
                    }
                    className="w-6 h-6 rounded-[4px] border border-[#DCE5F2] bg-white hover:border-[#C99A2E] text-[#0B1D3A] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next stage"
                    onClick={() =>
                      setActiveStageIdx(
                        (prev) =>
                          (prev + 1) % data.contentCard.funnelStages.length
                      )
                    }
                    className="w-6 h-6 rounded-[4px] border border-[#DCE5F2] bg-white hover:border-[#C99A2E] text-[#0B1D3A] inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
                  </button>
                </div>
              </div>

              <div className="relative pt-1 pb-2">
                <div
                  aria-hidden="true"
                  className="absolute left-[7%] right-[7%] top-[20px] h-[2px] bg-[#E2E8F0]"
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#0B1D3A] via-[#2563EB] to-[#C99A2E]"
                    animate={{
                      width: `${(activeStageIdx / (data.contentCard.funnelStages.length - 1)) * 100}%`,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>

                <ol className="relative z-10 grid grid-cols-7 gap-1">
                  {data.contentCard.funnelStages.map((stage, i) => {
                    const selected = activeStageIdx === i;
                    const completed = i < activeStageIdx;
                    return (
                      <li key={i} className="flex flex-col items-center">
                        <button
                          type="button"
                          onMouseEnter={() => setActiveStageIdx(i)}
                          onClick={() => setActiveStageIdx(i)}
                          className="group flex flex-col items-center text-center cursor-pointer w-full"
                        >
                          <span className="relative flex items-center justify-center mb-2">
                            {selected && (
                              <motion.span
                                layoutId="h3-stage-ring"
                                transition={{
                                  type: "spring",
                                  stiffness: 320,
                                  damping: 26,
                                }}
                                className="absolute -inset-1.5 rounded-full bg-[#C99A2E]/20 border border-[#C99A2E]/50 pointer-events-none"
                              />
                            )}
                            <span
                              className={`relative z-10 w-8 h-8 rounded-full text-[11px] font-black inline-flex items-center justify-center border-2 transition-all duration-200 ${
                                selected
                                  ? "bg-[#C99A2E] border-[#C99A2E] text-[#0B1D3A] scale-110 shadow-[0_6px_16px_-2px_rgba(201,154,46,0.55)]"
                                  : completed
                                    ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                                    : "bg-white border-[#CBD5E1] text-[#64748B] group-hover:border-[#C99A2E] group-hover:text-[#0B1D3A]"
                              }`}
                            >
                              {completed ? (
                                <CheckRoundedIcon sx={{ fontSize: 14 }} />
                              ) : (
                                `0${i + 1}`
                              )}
                            </span>
                          </span>
                          <span
                            className={`text-[10.5px] leading-[1.2] px-0.5 transition-colors ${
                              selected
                                ? "font-extrabold text-[#0B1D3A]"
                                : completed
                                  ? "font-semibold text-[#334155]"
                                  : "font-medium text-[#64748B] group-hover:text-[#0B1D3A]"
                            }`}
                          >
                            {stage.label}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <AnimatePresence mode="wait">
                {(() => {
                  const StageIcon =
                    STAGE_ICONS[activeStageIdx] || QueryStatsRoundedIcon;
                  return (
                    <motion.div
                      key={activeStageIdx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3.5 p-4 rounded-[4px] border border-[#C99A2E]/35 flex items-center gap-3.5 shadow-[0_8px_24px_-12px_rgba(11,29,58,0.1)]"
                      style={{
                        background:
                          "linear-gradient(135deg, #FAFCFF 0%, #FBF5E7 100%)",
                      }}
                    >
                      <span
                        className="w-10 h-10 rounded-[4px] inline-flex items-center justify-center text-white shrink-0 shadow-sm"
                        style={{ backgroundColor: activeStage.color }}
                      >
                        <StageIcon sx={{ fontSize: 20 }} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#8A5A00]">
                            Stage 0{activeStageIdx + 1}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-[#C99A2E]" />
                          <b className="text-[14px] font-extrabold text-[#0B1D3A] leading-tight">
                            {activeStage.label}
                          </b>
                        </div>
                        <p className="text-[13px] font-medium text-[#475569] leading-snug">
                          {activeStage.tip}
                        </p>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E6ECF5] flex flex-wrap items-center gap-1.5">
              {data.contentCard.plusTopics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-full bg-[#F4F7FB] border border-[#DCE5F2] text-[11.5px] font-semibold text-[#0B1D3A]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.18fr_0.82fr] gap-6 mt-6 items-stretch">
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="visible"
            viewport={IN_VIEW}
            className="rounded-[4px] p-6 lg:p-7 text-white flex flex-col justify-between relative overflow-hidden shadow-[0_22px_54px_-14px_rgba(7,26,73,0.48)] border border-white/15"
            style={{ background: BG_NAVY }}
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <h3 className="text-[20px] lg:text-[23px] font-extrabold text-white leading-tight tracking-[-0.02em]">
                  {data.toolsCard.title}
                </h3>

                <div className="inline-flex items-center gap-1 p-1 rounded-[4px] bg-white/[0.08] border border-white/15 shrink-0">
                  {toolTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeToolTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setActiveToolTab(tab.key)}
                        className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] text-[12px] font-bold transition-colors cursor-pointer ${
                          active
                            ? "text-[#0B1D3A]"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="h3-tool-pill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 28,
                            }}
                            className="absolute inset-0 rounded-[2px] bg-[#E4C46A]"
                          />
                        )}
                        <Icon sx={{ fontSize: 14 }} className="relative z-10" />
                        <span className="relative z-10 whitespace-nowrap">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white/[0.07] border border-white/15 rounded-[4px] p-5 min-h-[214px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {activeToolTab === "quiz" && (
                    <motion.div
                      key="quiz"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E4C46A]">
                          {data.toolsCard.quiz.desc}
                        </span>
                        <span className="px-2 py-0.5 rounded-[2px] bg-white/10 text-[10.5px] font-bold text-white/80">
                          RERA Escrow Rule
                        </span>
                      </div>

                      <p className="text-[17px] lg:text-[18.5px] font-extrabold text-white leading-snug">
                        {data.toolsCard.quiz.question}
                      </p>

                      <div className="grid grid-cols-3 gap-2.5 max-w-[420px]">
                        {data.toolsCard.quiz.options.map((opt, idx) => {
                          const chosen = selectedReraIdx === idx;
                          const right = idx === data.toolsCard.quiz.correctIndex;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setSelectedReraIdx(idx)}
                              className={`inline-flex items-center justify-center gap-1.5 py-2.5 rounded-[4px] text-[14.5px] font-extrabold transition-all cursor-pointer ${
                                chosen && right
                                  ? "bg-[#34D399] text-[#0B1D3A] shadow-[0_6px_18px_rgba(52,211,153,0.35)]"
                                  : chosen
                                    ? "bg-[#FB7185] text-white"
                                    : "bg-white text-[#0B1D3A] hover:bg-[#FBF5E7]"
                              }`}
                            >
                              <span>{opt}</span>
                              {chosen && right && (
                                <CheckRoundedIcon sx={{ fontSize: 16 }} />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <p
                        className={`text-[13px] font-bold ${
                          isReraCorrect ? "text-[#34D399]" : "text-[#FDA4AF]"
                        }`}
                      >
                        {isReraCorrect
                          ? data.toolsCard.quiz.correctNote
                          : data.toolsCard.quiz.wrongNote}
                      </p>
                    </motion.div>
                  )}

                  {activeToolTab === "mock" && (
                    <motion.div
                      key="mock"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#E4C46A]">
                          {data.toolsCard.mock.desc}
                        </span>
                        <div className="flex gap-1.5">
                          {data.toolsCard.mock.scenarios.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setMockIdx(idx)}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                                mockIdx === idx
                                  ? "bg-[#E4C46A] text-[#0B1D3A]"
                                  : "bg-white/15 text-white/80 hover:bg-white/25"
                              }`}
                            >
                              Scenario #{idx + 1}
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
                          className="flex flex-col gap-3 px-2 max-w-[520px]"
                        >
                          <MessageBubble
                            variant="customer"
                            tail="chat-left"
                            speaker="Customer"
                            className="mr-10"
                          >
                            {activeMock.customerMsg}
                          </MessageBubble>
                          <MessageBubble
                            variant="agent"
                            tail="chat-right"
                            speaker="Your Response"
                            className="ml-10"
                          >
                            {activeMock.agentMsg}
                          </MessageBubble>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {activeToolTab === "workshops" && (
                    <motion.div
                      key="workshops"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col sm:flex-row items-center gap-6"
                    >
                      <div className="shrink-0 bg-white/[0.06] border border-white/10 rounded-[4px] p-4 flex items-center justify-center">
                        <WorkshopIllustrationSvg className="w-[156px] h-auto" />
                      </div>
                      <div className="flex flex-col items-start gap-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/20 border border-[#34D399]/40 text-[#34D399] text-[10.5px] font-extrabold tracking-[0.12em]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                          {data.toolsCard.workshops.liveBadge}
                        </span>
                        <h4 className="text-[20px] font-extrabold text-white leading-snug">
                          {data.toolsCard.workshops.title}
                        </h4>
                        <p className="text-[14.5px] text-white/80 leading-relaxed">
                          {data.toolsCard.workshops.desc}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div
              className="mt-4 rounded-[4px] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[#0B1D3A]"
              style={{
                background:
                  "linear-gradient(90deg, #D5AA45 0%, #E8CA74 50%, #D5AA45 100%)",
              }}
            >
              <span className="inline-flex items-center gap-2 font-black text-[15.5px]">
                <SchoolRoundedIcon sx={{ fontSize: 19 }} />
                {data.toolsCard.lmsBanner.title}
              </span>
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
            className="rounded-[4px] bg-white border border-[#DCE5F2] shadow-[0_18px_46px_-14px_rgba(11,29,58,0.1)] p-6 lg:p-7 flex flex-col justify-between"
          >
            <h3 className="text-[20px] lg:text-[23px] font-extrabold text-[#0B1D3A] leading-tight tracking-[-0.02em] mb-5">
              {data.expertsCard.title}
            </h3>

            <div className="flex flex-col gap-3 flex-1 justify-between">
              {data.expertsCard.items.map((item) => (
                <TiltCard
                  key={item.variant}
                  max={3}
                  spotlight="rgba(201,154,46,0.12)"
                  className="flex-1 flex items-center gap-4 bg-[#F8FAFD] hover:bg-white border border-[#DCE5F2] hover:border-[#C99A2E] rounded-[4px] min-h-[88px] overflow-hidden pr-4 transition-all shadow-[0_4px_12px_rgba(11,29,58,0.03)] hover:shadow-[0_12px_26px_-8px_rgba(11,29,58,0.12)]"
                >
                  <div className="w-[78px] h-full bg-[#EEF4FF] border-r border-[#DCE5F2] flex items-end justify-center shrink-0 overflow-hidden">
                    <ExpertAvatarSvg
                      variant={item.variant}
                      className="w-[74px] h-[108px] -mb-[18px] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative z-10 min-w-0 py-2.5">
                    <b className="block text-[16.5px] font-extrabold text-[#0B1D3A] leading-tight">
                      {item.title}
                    </b>
                    <p className="text-[13.5px] font-medium text-[#546175] leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
