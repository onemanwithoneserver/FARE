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
import { useLanguage } from "../../context/LanguageContext";
import {
  ExpertAvatarSvg,
  WorkshopIllustrationSvg,
} from "../common/illustrations";
import { MessageBubble, SectionHeading } from "../common/primitives";
import { BG_NAVY, BG_SOFT, useAutoStageCycle } from "../common/tokens";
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

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const [activeSegIdx, setActiveSegIdx] = useState(0);
  const {
    activeIdx: activeStageIdx,
    paused: stagePaused,
    selectStage,
  } = useAutoStageCycle(data.contentCard.funnelStages.length);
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

  const titleParts = data.contentCard.title.split(". ");
  const leftHeading = titleParts[0]
    ? `${titleParts[0].replace(/\.$/, "")}.`
    : data.contentCard.title;
  const rightHeading = titleParts[1] || "Every stage of the sale.";

  const StageIcon = STAGE_ICONS[activeStageIdx] || QueryStatsRoundedIcon;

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

  return (
    <section
      id="how"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-12 px-4 font-['Outfit']"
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

      <h3 className="text-[18px] font-extrabold text-[#0B1D3A] leading-snug mb-3">
        {leftHeading}
      </h3>

      <ul className="grid grid-cols-3 gap-2">
        {data.contentCard.segments.map((seg, idx) => {
          const Icon = SEGMENT_ICONS[seg.key];
          const isActive = activeSegIdx === idx;
          return (
            <li key={seg.key} className="flex">
              <button
                type="button"
                onClick={() => setActiveSegIdx(idx)}
                className={`w-full h-full flex flex-col items-center justify-center text-center px-2 py-3 rounded-[4px] border cursor-pointer transition-all ${
                  isActive
                    ? "bg-[#FBF5E7] border-[#C99A2E] shadow-xs"
                    : "bg-white border-[#DCE5F2]"
                }`}
              >
                <span
                  className="w-9 h-9 rounded-[4px] inline-flex items-center justify-center text-white mb-1.5 shrink-0"
                  style={{
                    background: seg.gradient,
                    boxShadow: `0 6px 14px -4px ${seg.glow}`,
                  }}
                >
                  <Icon sx={{ fontSize: 18 }} />
                </span>
                <b className="text-[11px] font-bold text-[#0B1D3A] leading-tight">
                  {seg.label}
                </b>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 pl-3 border-l-2 border-[#C99A2E] text-[12.5px] text-[#475569] leading-snug flex items-start gap-1.5">
        <AutoAwesomeRoundedIcon
          sx={{ fontSize: 14, color: "#C99A2E", marginTop: "2px", flexShrink: 0 }}
        />
        <span>
          <b className="text-[#0B1D3A]">{activeSegment.label}: </b>
          {activeSegment.preview}
        </span>
      </p>

      <div className="mt-7 pt-6 border-t border-[#DCE5F2]">
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="text-[18px] font-extrabold text-[#0B1D3A] leading-snug">
            {rightHeading}
          </h3>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[11px] font-extrabold text-[#1E3A74]">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                stagePaused ? "bg-[#C99A2E]" : "bg-[#10B981] animate-pulse"
              }`}
            />
            0{activeStageIdx + 1} / 0{data.contentCard.funnelStages.length}
          </span>
        </div>

        <div className="relative py-1">
          <div
            aria-hidden="true"
            className="absolute left-[7%] right-[7%] top-1/2 -translate-y-1/2 h-[2px] bg-[#CBD5E1]"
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
                <li key={i} className="flex justify-center">
                  <button
                    type="button"
                    aria-label={stage.label}
                    onClick={() => selectStage(i)}
                    className={`w-7 h-7 rounded-full text-[10px] font-black inline-flex items-center justify-center border-2 cursor-pointer transition-all ${
                      selected
                        ? "bg-[#C99A2E] border-[#C99A2E] text-[#0B1D3A] scale-110 shadow-xs"
                        : completed
                          ? "bg-[#0B1D3A] border-[#0B1D3A] text-white"
                          : "bg-white border-[#CBD5E1] text-[#64748B]"
                    }`}
                  >
                    {completed ? (
                      <CheckRoundedIcon sx={{ fontSize: 12 }} />
                    ) : (
                      `0${i + 1}`
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-3.5 p-3.5 rounded-[4px] bg-white border border-[#C99A2E]/40 shadow-[0_8px_22px_-10px_rgba(11,29,58,0.1)] flex items-start gap-3">
          <span
            className="w-9 h-9 rounded-[4px] inline-flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: activeStage.color }}
          >
            <StageIcon sx={{ fontSize: 18 }} />
          </span>
          <div className="min-w-0">
            <b className="block text-[13.5px] font-extrabold text-[#0B1D3A] leading-tight">
              {activeStage.label}
            </b>
            <p className="text-[12.5px] font-medium text-[#475569] leading-snug mt-0.5">
              {activeStage.tip}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {data.contentCard.plusTopics.map((topic) => (
            <span
              key={topic}
              className="px-2.5 py-0.5 rounded-full bg-white border border-[#DCE5F2] text-[11px] font-semibold text-[#0B1D3A]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div
        className="rounded-[4px] p-4 text-white mt-7 shadow-[0_18px_40px_-10px_rgba(7,26,73,0.42)]"
        style={{ background: BG_NAVY }}
      >
        <h3 className="text-[18px] font-extrabold text-white leading-snug mb-3.5">
          {data.toolsCard.title}
        </h3>

        <div className="grid grid-cols-3 gap-1 p-1 rounded-[4px] bg-white/[0.08] mb-4">
          {toolTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeToolTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveToolTab(tab.key)}
                className={`inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-[2px] text-[11px] font-bold cursor-pointer transition-colors ${
                  active ? "bg-[#E4C46A] text-[#0B1D3A]" : "text-white/75"
                }`}
              >
                <Icon sx={{ fontSize: 13 }} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[152px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {activeToolTab === "quiz" && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex flex-col gap-3"
              >
                <strong className="text-[14.5px] font-bold leading-snug text-white">
                  {data.toolsCard.quiz.question}
                </strong>
                <div className="grid grid-cols-3 gap-2">
                  {data.toolsCard.quiz.options.map((opt, idx) => {
                    const chosen = selectedReraIdx === idx;
                    const right = idx === data.toolsCard.quiz.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedReraIdx(idx)}
                        className={`inline-flex items-center justify-center gap-0.5 py-2 rounded-[2px] text-[13px] font-extrabold cursor-pointer ${
                          chosen && right
                            ? "bg-[#34D399] text-[#0B1D3A]"
                            : chosen
                              ? "bg-[#FB7185] text-white"
                              : "bg-white text-[#0B1D3A]"
                        }`}
                      >
                        <span>{opt}</span>
                        {chosen && right && (
                          <CheckRoundedIcon sx={{ fontSize: 13 }} />
                        )}
                      </button>
                    );
                  })}
                </div>
                <p
                  className={`text-[12px] font-semibold ${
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
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex flex-col gap-2.5"
              >
                <div className="flex justify-end gap-1">
                  {data.toolsCard.mock.scenarios.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMockIdx(idx)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
                        mockIdx === idx
                          ? "bg-[#E4C46A] text-[#0B1D3A]"
                          : "bg-white/15 text-white/80"
                      }`}
                    >
                      #{idx + 1}
                    </button>
                  ))}
                </div>
                <div className="flex flex-col gap-2 px-1">
                  <MessageBubble
                    variant="customer"
                    tail="chat-left"
                    compact
                    className="mr-3"
                  >
                    {activeMock.customerMsg}
                  </MessageBubble>
                  <MessageBubble
                    variant="agent"
                    tail="chat-right"
                    compact
                    className="ml-3"
                  >
                    {activeMock.agentMsg}
                  </MessageBubble>
                </div>
              </motion.div>
            )}

            {activeToolTab === "workshops" && (
              <motion.div
                key="workshops"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="flex flex-col items-center text-center gap-2"
              >
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#34D399] text-[10px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
                  {data.toolsCard.workshops.liveBadge}
                </span>
                <WorkshopIllustrationSvg className="w-[120px] h-auto" />
                <p className="text-[13px] text-white/80">
                  {data.toolsCard.workshops.desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div
          className="mt-4 rounded-[4px] px-3.5 py-2.5 text-[#0B1D3A]"
          style={{ background: "linear-gradient(90deg, #D5AA45, #E8CA74)" }}
        >
          <span className="inline-flex items-center gap-1.5 text-[14px] font-black">
            <SchoolRoundedIcon sx={{ fontSize: 16 }} />
            {data.toolsCard.lmsBanner.title}
          </span>
          <span className="block text-[12px] font-bold">
            {data.toolsCard.lmsBanner.subtitle}
          </span>
        </div>
      </div>

      <h3 className="text-[18px] font-extrabold text-[#0B1D3A] leading-snug mt-7 mb-3">
        {data.expertsCard.title}
      </h3>

      <ul className="flex flex-col gap-2.5">
        {data.expertsCard.items.map((item) => (
          <li
            key={item.variant}
            className="flex items-center gap-3 bg-white border border-[#DCE5F2] rounded-[4px] h-[82px] overflow-hidden pr-3.5 shadow-[0_6px_18px_-8px_rgba(11,29,58,0.08)]"
          >
            <div className="w-[70px] h-full bg-[#EEF4FF] border-r border-[#DCE5F2] flex items-end justify-center shrink-0 overflow-hidden">
              <ExpertAvatarSvg
                variant={item.variant}
                className="w-[68px] h-[100px] -mb-[16px]"
              />
            </div>
            <div className="py-2 min-w-0">
              <b className="block text-[15px] font-extrabold text-[#0B1D3A] leading-snug truncate">
                {item.title}
              </b>
              <p className="text-[12.5px] font-medium text-[#546175] leading-snug">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
