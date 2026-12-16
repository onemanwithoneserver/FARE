import { motion } from "motion/react";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import type { RegistrationState } from "../common/types";
import { PLATFORMS } from "../common/platforms";
import { Icon3D } from "../common/icons";
import { InfoNote, TagBadge } from "../common/ui";
import { GoldBar } from "../../Home-03/common/primitives";
import { workspacePreviewData } from "./data";

export interface WorkspacePreviewViewProps {
  state: RegistrationState;
  onPreviewAnother: () => void;
  onStartOver: () => void;
}

export default function Desktop({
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
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      aria-label={workspacePreviewData.heading}
      className="py-2"
    >
      <div className="flex flex-col items-center text-center max-w-[600px] mx-auto mb-7">
        <div className="relative inline-flex items-center justify-center mb-5">
          {[0, 1].map((ring) => (
            <motion.span
              key={ring}
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#10B981]/35"
              initial={{ scale: 1, opacity: 0.38 }}
              animate={{ scale: [1, 1.65], opacity: [0.35, 0] }}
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
            <Icon3D icon={VerifiedRoundedIcon} tone="emerald" size={68} round />
          </motion.div>
        </div>

        <h1 className="text-[28px] lg:text-[32px] font-black leading-[1.12] tracking-[-0.025em] text-[#0B1D3A]">
          {workspacePreviewData.heading}
        </h1>

        <div className="mt-3 mb-3">
          <GoldBar center />
        </div>

        <p className="text-[14.5px] font-medium text-[#546175] leading-relaxed">
          {workspacePreviewData.getConfirmationMessage(
            platformCfg.name,
            state.fullName,
            state.role,
          )}
        </p>
      </div>

      <dl className="pt-5 pb-5 border-t border-b border-[#EDF1F6] grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4 mb-5">
        <div>
          <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#94A3B8]">
            {workspacePreviewData.summaryLabels.account}
          </dt>
          <dd className="text-[14px] font-extrabold text-[#0B1D3A] mt-1">
            {accountName}
          </dd>
          {contactLine && (
            <dd className="text-[12px] font-medium text-[#64748B] mt-0.5 truncate">
              {contactLine}
            </dd>
          )}
        </div>

        <div>
          <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#94A3B8]">
            {workspacePreviewData.summaryLabels.platform}
          </dt>
          <dd className="text-[14px] font-extrabold text-[#0B1D3A] mt-1">
            {platformCfg.name}
          </dd>
          <dd className="text-[12px] font-medium text-[#64748B] mt-0.5">
            {intent.title}
          </dd>
        </div>

        <div>
          <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#94A3B8]">
            {workspacePreviewData.summaryLabels.profile} &amp;{" "}
            {workspacePreviewData.summaryLabels.role}
          </dt>
          <dd className="mt-1.5 flex flex-col items-start gap-1">
            <TagBadge variant="profile">{state.profile}</TagBadge>
            <TagBadge variant="role">{state.role}</TagBadge>
          </dd>
        </div>
      </dl>

      <InfoNote tone="gold">{workspacePreviewData.confirmationNote}</InfoNote>

      <div className="flex items-center justify-between gap-3 pt-6 mt-6">
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.985 }}
          onClick={onPreviewAnother}
          className="inline-flex items-center gap-2 h-10.5 rounded-[4px] text-[#475569] hover:text-[#0B1D3A] hover:bg-[#F2F5FA] text-[13.5px] font-bold px-4 transition-colors cursor-pointer"
        >
          <SwapHorizRoundedIcon sx={{ fontSize: 17 }} />
          <span>{workspacePreviewData.previewAnotherLabel}</span>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1.5 }}
          whileTap={{ scale: 0.985 }}
          onClick={onStartOver}
          className="inline-flex items-center justify-center gap-2 h-10.5 rounded-[4px] border border-[#B8871F]/35 px-4.5 text-[13.5px] font-extrabold text-[#0B1D3A] cursor-pointer"
          style={{
            background:
              "linear-gradient(135deg, #F3D683 0%, #D5AA45 55%, #C49328 100%)",
            boxShadow:
              "0 8px 18px -6px rgba(169,120,24,0.42), inset 0 1px 0 rgba(255,255,255,0.5)",
          }}
        >
          <ReplayRoundedIcon sx={{ fontSize: 16 }} />
          <span>{workspacePreviewData.startOverLabel}</span>
        </motion.button>
      </div>
    </motion.section>
  );
}
