import { motion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import type { RegistrationState } from "../common/types";
import { PLATFORMS } from "../common/platforms";
import { IntentIcon3D } from "../common/icons";
import { ErrorBanner, StepActions, StepHeader } from "../common/ui";
import { chooseIntentData } from "./data";

export interface ChooseIntentViewProps {
  state: RegistrationState;
  error: string | null;
  onSelectIntent: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function Desktop({
  state,
  error,
  onSelectIntent,
  onBack,
  onNext,
}: ChooseIntentViewProps) {
  const platformCfg = PLATFORMS[state.platform];
  const gridColsClass =
    platformCfg.intents.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <motion.section
      key={state.platform}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={chooseIntentData.getHeading(platformCfg.name)}
    >
      <StepHeader
        title={chooseIntentData.getHeading(platformCfg.name)}
        subtitle={platformCfg.intro}
      />

      <div
        role="radiogroup"
        aria-label={chooseIntentData.getHeading(platformCfg.name)}
        className={`grid grid-cols-1 ${gridColsClass} gap-4`}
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
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.992 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col justify-between text-left p-5 rounded-[4px] h-full cursor-pointer transition-colors duration-150 ${
                selected
                  ? "bg-gradient-to-br from-[#FFFDF7] via-[#FDF7E7] to-[#FBF0D4] shadow-[0_16px_34px_-16px_rgba(201,154,46,0.65)] ring-1.5 ring-[#C99A2E]"
                  : "bg-[#F7F9FC] hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(11,29,58,0.16)] hover:ring-1 hover:ring-[#C99A2E]/45"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <motion.span
                    animate={{ scale: selected ? 1.03 : 1 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex"
                  >
                    <IntentIcon3D
                      details={intent.details}
                      tone={selected ? "gold" : "navy"}
                      size={44}
                    />
                  </motion.span>

                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-full inline-flex items-center justify-center border-2 transition-colors duration-150 ${
                      selected
                        ? "border-[#C99A2E] bg-[#C99A2E] text-white"
                        : "border-[#D5DDE9] bg-white text-transparent group-hover:border-[#94A3B8]"
                    }`}
                  >
                    <motion.span
                      initial={false}
                      animate={{
                        scale: selected ? 1 : 0.6,
                        opacity: selected ? 1 : 0,
                      }}
                      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex"
                    >
                      <CheckRoundedIcon sx={{ fontSize: 15 }} />
                    </motion.span>
                  </span>
                </div>

                <strong className="block text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug">
                  {intent.title}
                </strong>
                <p className="text-[13px] font-medium text-[#546175] leading-relaxed mt-2">
                  {intent.desc}
                </p>
              </div>

              <div
                className={`mt-4 pt-3 border-t flex items-center transition-colors ${
                  selected ? "border-[#C99A2E]/25" : "border-[#E6ECF5]"
                }`}
              >
                <span
                  className={`text-[11px] font-extrabold uppercase tracking-[0.08em] truncate ${
                    selected ? "text-[#8A5A00]" : "text-[#64748B]"
                  }`}
                >
                  {roleText}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <ErrorBanner message={error} />

      <StepActions
        onBack={onBack}
        backLabel={chooseIntentData.backLabel}
        onNext={onNext}
        nextLabel={chooseIntentData.ctaLabel}
      />
    </motion.section>
  );
}
