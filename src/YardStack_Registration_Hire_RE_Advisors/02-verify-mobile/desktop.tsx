import { motion } from "motion/react";
import SmsRoundedIcon from "@mui/icons-material/SmsRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import type { RegistrationState } from "../common/types";
import {
  ErrorBanner,
  OtpPinInput,
  StepActions,
  StepHeader,
} from "../common/ui";
import { verifyMobileData } from "./data";

export interface VerifyMobileViewProps {
  state: RegistrationState;
  error: string | null;
  onChangeOtp: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function Desktop({
  state,
  error,
  onChangeOtp,
  onBack,
  onNext,
}: VerifyMobileViewProps) {
  const ChannelIcon = state.country === "INT" ? WhatsAppIcon : SmsRoundedIcon;

  return (
    <motion.section
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={verifyMobileData.heading}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <StepHeader
          title={verifyMobileData.heading}
          subtitle={verifyMobileData.getVerifyCopy(state.country, state.mobile)}
        />

        <div className="flex flex-col gap-5 max-w-[440px]">
          <OtpPinInput
            id="ys-otp-desktop"
            label={verifyMobileData.codeLabel}
            required
            value={state.otp}
            onChange={onChangeOtp}
            hint={verifyMobileData.prototypeHint}
          />

          <div className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-[#475569]">
            <ChannelIcon sx={{ fontSize: 16 }} className="text-[#C99A2E] shrink-0" />
            <span>{verifyMobileData.getChannelCopy(state.country)}</span>
          </div>
        </div>

        <ErrorBanner message={error} />
      </div>

      <StepActions
        onBack={onBack}
        backLabel={verifyMobileData.backLabel}
        onNext={onNext}
        nextLabel={verifyMobileData.ctaLabel}
      />
    </motion.section>
  );
}
