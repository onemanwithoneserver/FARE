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
import { GoldBar, VIEWPORT, fadeUp } from "../../Practice/ui";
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

export default function Mobile() {
  const { language } = useLanguage();
  const data = getData(language);
  const [selectedReraIdx, setSelectedReraIdx] = useState<number>(
    data.toolsCard.quiz.correctIndex
  );

  return (
    <section
      id="how"
      aria-label={`${data.headlineLead}${data.headlineAccent}`}
      className="w-full py-12 px-5 font-['Outfit']"
      style={{
        background: "linear-gradient(180deg, #F8F9FC 0%, #FFFFFF 100%)",
      }}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        className="mb-6"
      >
        <h2
          className={`font-black text-[#0B1D3A] tracking-[-0.025em] ${
            language === "te"
              ? "text-[1.75rem] leading-[1.32]"
              : "text-[2rem] leading-[1.1]"
          }`}
        >
          {data.headlineLead}
          <span className="gold-gradient-text">{data.headlineAccent}</span>
        </h2>
        <div className="mt-2.5 mb-3">
          <GoldBar center={false} mobile />
        </div>
        <p className="text-[15px] font-medium text-[#475569] leading-relaxed">
          {data.intro}
        </p>
      </motion.div>

      {/* Content Card */}
      <div className="bg-white rounded-[16px] border border-[#E6EBF3] shadow-sm p-5">
        <div className="flex items-center gap-2.5 font-bold text-[15px] text-[#0B1D3A]">
          <span
            className="w-9 h-9 rounded-[10px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #4F46E5, #1D4ED8)" }}
          >
            <MenuBookRoundedIcon sx={{ fontSize: 19 }} />
          </span>
          <span>{data.contentCard.kicker}</span>
        </div>
        <h3 className="text-[21px] font-black text-[#0B1D3A] leading-snug mt-3 mb-2">
          {data.contentCard.title}
        </h3>
        <p className="text-[14.5px] text-[#475569] leading-relaxed mb-5">
          {data.contentCard.description}
        </p>

        {/* 3x2 Segments Grid */}
        <ul className="grid grid-cols-3 gap-x-2 gap-y-4 text-center">
          {data.contentCard.segments.map((seg) => {
            const Icon = SEGMENT_ICONS[seg.key];
            return (
              <li key={seg.key} className="flex flex-col items-center">
                <span
                  className="w-13 h-13 rounded-[14px] inline-flex items-center justify-center text-white mb-2"
                  style={{
                    background: seg.gradient,
                    boxShadow: `0 8px 16px -6px ${seg.glow}`,
                  }}
                >
                  <Icon sx={{ fontSize: 25 }} />
                </span>
                <b className="text-[12.5px] font-bold text-[#0B1D3A] leading-tight">
                  {seg.label}
                </b>
              </li>
            );
          })}
        </ul>

        {/* Vertical Tapered Funnel */}
        <p className="text-[14.5px] font-bold text-[#8A5A00] mt-6 mb-2.5">
          {data.contentCard.funnelLabel}
        </p>
        <ol className="flex flex-col items-center gap-1.5">
          {data.contentCard.funnelStages.map((stage, i) => (
            <li
              key={i}
              style={{
                backgroundColor: stage.color,
                width: `${stage.mobileWidthPercent}%`,
              }}
              className="min-h-[40px] rounded-[6px] text-white font-bold text-[13.5px] flex items-center justify-center text-center px-3 py-1.5"
            >
              {stage.label}
            </li>
          ))}
        </ol>

        <p className="text-[13.5px] text-[#475569] mt-4 leading-relaxed">
          <b className="font-extrabold text-[#0B1D3A]">
            {data.contentCard.plusLabel}{" "}
          </b>
          {data.contentCard.plusText}
        </p>
      </div>

      {/* Tools Card (Dark Navy) */}
      <div
        className="rounded-[16px] p-5 text-white mt-5 luxury-shadow-float"
        style={{
          background:
            "linear-gradient(150deg, #0D2654 0%, #0B1D3A 55%, #071A49 100%)",
        }}
      >
        <div className="flex items-center gap-2.5 font-bold text-[15px]">
          <span
            className="w-9 h-9 rounded-[10px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #A78BFA, #7C3AED)" }}
          >
            <TrackChangesRoundedIcon sx={{ fontSize: 19 }} />
          </span>
          <span>{data.toolsCard.kicker}</span>
        </div>
        <h3 className="text-[21px] font-black text-white leading-snug mt-3 mb-4">
          {data.toolsCard.title}
        </h3>

        <div className="flex flex-col gap-3">
          {/* Quizzes */}
          <div className="bg-white/[0.08] border border-white/15 rounded-[12px] p-4">
            <strong className="block text-[14px] font-bold leading-snug text-white mb-2.5">
              {data.toolsCard.quiz.question}
            </strong>
            <div className="flex gap-1.5 mb-3">
              {data.toolsCard.quiz.options.map((opt, idx) => {
                const isSelected = selectedReraIdx === idx;
                const isCorrect = idx === data.toolsCard.quiz.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedReraIdx(idx)}
                    className={`flex-1 inline-flex items-center justify-center gap-0.5 py-1.5 rounded-[6px] text-[13px] font-extrabold cursor-pointer ${
                      isSelected && isCorrect
                        ? "bg-[#34D399] text-[#0B1D3A] flex-[1.3]"
                        : isSelected
                          ? "bg-[#FB7185] text-white"
                          : "bg-white text-[#0B1D3A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && isCorrect && (
                      <CheckRoundedIcon sx={{ fontSize: 14 }} />
                    )}
                  </button>
                );
              })}
            </div>
            <small className="block text-[12px] font-bold text-[#E4C46A]">
              {data.toolsCard.quiz.tag}
            </small>
            <b className="block text-[16.5px] font-extrabold">
              {data.toolsCard.quiz.title}
            </b>
            <p className="text-[13.5px] text-white/75 mt-0.5">
              {data.toolsCard.quiz.desc}
            </p>
          </div>

          {/* Mock Simulations */}
          <div className="bg-white/[0.08] border border-white/15 rounded-[12px] p-4">
            <div className="flex flex-col gap-2 mb-3">
              <span className="text-[13.5px] font-semibold text-[#0B1D3A] bg-white rounded-[10px] rounded-bl-[2px] px-3 py-1.5 mr-4">
                {data.toolsCard.mock.customerMsg}
              </span>
              <span className="text-[13.5px] font-bold text-[#0B1D3A] bg-[#E2C068] rounded-[10px] rounded-br-[2px] px-3 py-1.5 ml-4">
                {data.toolsCard.mock.agentMsg}
              </span>
            </div>
            <small className="block text-[12px] font-bold text-[#E4C46A]">
              {data.toolsCard.mock.tag}
            </small>
            <b className="block text-[16.5px] font-extrabold">
              {data.toolsCard.mock.title}
            </b>
            <p className="text-[13.5px] text-white/75 mt-0.5">
              {data.toolsCard.mock.desc}
            </p>
          </div>

          {/* Workshops */}
          <div className="bg-white/[0.08] border border-white/15 rounded-t-[12px] p-4">
            <div className="flex justify-center py-2 mb-2">
              <WorkshopIllustrationSvg className="w-[130px] h-auto" />
            </div>
            <small className="block text-[12px] font-bold text-[#E4C46A]">
              {data.toolsCard.workshops.tag}
            </small>
            <b className="block text-[16.5px] font-extrabold">
              {data.toolsCard.workshops.title}
            </b>
            <p className="text-[13.5px] text-white/75 mt-0.5">
              {data.toolsCard.workshops.desc}
            </p>
          </div>
        </div>

        {/* Gold LMS strip */}
        <div
          className="rounded-b-[12px] px-4 py-3 text-[#0B1D3A]"
          style={{
            background: "linear-gradient(90deg, #D5AA45, #E4C46A)",
          }}
        >
          <b className="block text-[17px] font-black">
            {data.toolsCard.lmsBanner.title}
          </b>
          <span className="block text-[13.5px] font-bold">
            {data.toolsCard.lmsBanner.subtitle}
          </span>
        </div>
      </div>

      {/* Experts Card */}
      <div className="bg-white rounded-[16px] border border-[#E6EBF3] shadow-sm p-5 mt-5">
        <div className="flex items-center gap-2.5 font-bold text-[15px] text-[#0B1D3A]">
          <span
            className="w-9 h-9 rounded-[10px] inline-flex items-center justify-center text-white"
            style={{ background: "linear-gradient(135deg, #34D399, #059669)" }}
          >
            <GroupsRoundedIcon sx={{ fontSize: 19 }} />
          </span>
          <span>{data.expertsCard.kicker}</span>
        </div>
        <h3 className="text-[21px] font-black text-[#0B1D3A] leading-snug mt-3 mb-4">
          {data.expertsCard.title}
        </h3>

        <ul className="flex flex-col gap-3">
          {data.expertsCard.items.map((item) => (
            <li
              key={item.variant}
              className="flex items-center gap-3.5 bg-[#F8FAFD] border border-[#E6EBF3] rounded-[12px] min-h-[96px] overflow-hidden pr-3.5"
            >
              <ExpertAvatarSvg
                variant={item.variant}
                className="w-[82px] h-[118px] shrink-0 self-end -mb-[22px]"
              />
              <div className="py-2">
                <b className="block text-[17px] font-extrabold text-[#0B1D3A] leading-snug">
                  {item.title}
                </b>
                <p className="text-[13.5px] font-medium text-[#475569] leading-snug mt-0.5">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-7 text-[21px] font-black text-[#0B1D3A] leading-snug">
        {data.closingLine}
      </p>
    </section>
  );
}
