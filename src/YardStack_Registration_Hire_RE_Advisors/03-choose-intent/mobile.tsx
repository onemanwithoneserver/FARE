import { motion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { PLATFORMS } from "../common/platforms";
import { IntentIcon3D } from "../common/icons";
import { ErrorBanner, StepActions, StepHeader } from "../common/ui";
import { chooseIntentData } from "./data";
import type { ChooseIntentViewProps } from "./desktop";

export default function Mobile({
  state,
  error,
  onSelectIntent,
  onBack,
  onNext,
}: ChooseIntentViewProps) {
  const platformCfg = PLATFORMS[state.platform];

  return (
    <motion.section
      key={state.platform}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-label={chooseIntentData.getHeading(platformCfg.name)}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <StepHeader
        mobile
        title={chooseIntentData.getHeading(platformCfg.name)}
        subtitle={platformCfg.intro}
      />

      <div
        role="radiogroup"
        aria-label={chooseIntentData.getHeading(platformCfg.name)}
        className="flex flex-col gap-3"
      >
        {platformCfg.intents.map((intent, idx) => {
          const selected = state.intentIndex === idx;
          const roleText = intent.role || "Select roles next";

          return (
            <motion.button
              key={intent.title}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelectIntent(idx)}
              whileTap={{ scale: 0.99 }}
              className={`group relative flex items-start gap-3.5 text-left p-4 rounded-[4px] cursor-pointer transition-all duration-200 ${
                selected
                  ? "bg-gradient-to-br from-[#FFFDF7] to-[#FBF0D4] shadow-[0_12px_24px_-14px_rgba(201,154,46,0.6)] ring-1.5 ring-[#C99A2E]"
                  : "bg-[#F7F9FC] active:bg-[#F0F4FA]"
              }`}
            >
              <IntentIcon3D
                details={intent.details}
                tone={selected ? "gold" : "navy"}
                size={38}
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <strong className="text-[14px] font-extrabold text-[#0B1D3A] leading-snug">
                    {intent.title}
                  </strong>
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-full inline-flex items-center justify-center border-2 shrink-0 mt-0.5 transition-colors ${
                      selected
                        ? "border-[#C99A2E] bg-[#C99A2E] text-white"
                        : "border-[#D5DDE9] bg-white text-transparent"
                    }`}
                  >
                    <CheckRoundedIcon sx={{ fontSize: 13 }} />
                  </span>
                </div>
                <p className="text-[12.5px] font-medium text-[#546175] leading-relaxed mt-1">
                  {intent.desc}
                </p>
                <div className="mt-2.5 flex items-center">
                  <span
                    className={`text-[10.5px] font-extrabold uppercase tracking-[0.08em] truncate ${
                      selected ? "text-[#8A5A00]" : "text-[#64748B]"
                    }`}
                  >
                    {roleText}
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

        <ErrorBanner message={error} />
      </div>

      <StepActions
        mobile
        onBack={onBack}
        backLabel={chooseIntentData.backLabel}
        onNext={onNext}
        nextLabel={chooseIntentData.ctaLabel}
      />
    </motion.section>
  );
}
