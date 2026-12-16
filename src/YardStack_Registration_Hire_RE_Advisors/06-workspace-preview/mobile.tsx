import { motion } from "motion/react";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { PLATFORMS } from "../common/platforms";
import { Icon3D } from "../common/icons";
import { InfoNote, TagBadge } from "../common/ui";
import { GoldBar } from "../../Home-03/common/primitives";
import { workspacePreviewData } from "./data";
import type { WorkspacePreviewViewProps } from "./desktop";

export default function Mobile({
  state,
  onPreviewAnother,
  onStartOver,
}: WorkspacePreviewViewProps) {
  const platformCfg = PLATFORMS[state.platform];
  const intent = platformCfg.intents[state.intentIndex];
  if (!intent) return null;

  const accountName = state.fullName.trim() || "Yard Stack Member";
  const contactLine = [state.mobile.trim(), state.email.trim()]
    .filter(Boolean)
    .join(" · ");

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={workspacePreviewData.heading}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <div className="flex flex-col items-center text-center mb-6">
        <div className="relative inline-flex items-center justify-center mb-4">
          {[0, 1].map((ring) => (
            <motion.span
              key={ring}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#10B981]/35"
              initial={{ scale: 1, opacity: 0.38 }}
              animate={{ scale: [1, 1.6], opacity: [0.35, 0] }}
              transition={{
                duration: 3,
                delay: ring * 1.4,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          ))}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Icon3D icon={VerifiedRoundedIcon} tone="emerald" size={54} round />
          </motion.div>
        </div>

        <h1 className="text-[22px] font-black leading-tight text-[#0B1D3A]">
          {workspacePreviewData.heading}
        </h1>
        <div className="mt-2.5 mb-2.5">
          <GoldBar center mobile />
        </div>
        <p className="text-[13px] font-medium text-[#546175] leading-relaxed">
          {workspacePreviewData.getConfirmationMessage(
            platformCfg.name,
            state.fullName,
            state.role,
          )}
        </p>
      </div>

      <dl className="pt-4 pb-4 border-t border-b border-[#EDF1F6] grid grid-cols-1 gap-3 mb-4 text-[12.5px]">
        <div className="flex items-start justify-between gap-2">
          <dt className="font-semibold text-[#64748B]">
            {workspacePreviewData.summaryLabels.account}
          </dt>
          <dd className="text-right min-w-0">
            <strong className="block font-extrabold text-[#0B1D3A]">
              {accountName}
            </strong>
            {contactLine && (
              <span className="block text-[11px] text-[#64748B] truncate">
                {contactLine}
              </span>
            )}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="font-semibold text-[#64748B]">
            {workspacePreviewData.summaryLabels.platform}
          </dt>
          <dd className="font-extrabold text-[#0B1D3A] text-right">
            {platformCfg.name}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-2">
          <dt className="font-semibold text-[#64748B]">
            {workspacePreviewData.summaryLabels.intent}
          </dt>
          <dd className="font-bold text-[#0B1D3A] text-right max-w-[60%]">
            {intent.title}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="font-semibold text-[#64748B]">
            {workspacePreviewData.summaryLabels.profile}
          </dt>
          <dd>
            <TagBadge variant="profile">{state.profile}</TagBadge>
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="font-semibold text-[#64748B]">
            {workspacePreviewData.summaryLabels.role}
          </dt>
          <dd>
            <TagBadge variant="role">{state.role}</TagBadge>
          </dd>
        </div>
      </dl>

        <InfoNote tone="gold">{workspacePreviewData.confirmationNote}</InfoNote>
      </div>

      <div className="flex items-center justify-between gap-2.5 pt-5 mt-5">
        <button
          type="button"
          onClick={onPreviewAnother}
          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-[4px] text-[#475569] hover:bg-[#F2F5FA] text-[12.5px] font-bold px-3 cursor-pointer shrink-0"
        >
          <SwapHorizRoundedIcon sx={{ fontSize: 16 }} />
          <span>{workspacePreviewData.previewAnotherLabel}</span>
        </button>

        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center justify-center gap-1.5 h-10 rounded-[4px] border border-[#B8871F]/35 px-3.5 text-[12.5px] font-extrabold text-[#0B1D3A] cursor-pointer shrink-0"
          style={{
            background:
              "linear-gradient(135deg, #F3D683 0%, #D5AA45 55%, #C49328 100%)",
            boxShadow:
              "0 8px 18px -6px rgba(169,120,24,0.42), inset 0 1px 0 rgba(255,255,255,0.5)",
          }}
        >
          <ReplayRoundedIcon sx={{ fontSize: 15 }} />
          <span>{workspacePreviewData.startOverLabel}</span>
        </button>
      </div>
    </motion.section>
  );
}
