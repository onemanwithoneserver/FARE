import { motion } from "motion/react";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import SmsRoundedIcon from "@mui/icons-material/SmsRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import type { CountryCode, RegistrationState } from "../common/types";
import {
  ErrorBanner,
  FieldInput,
  FieldLabel,
  ModernSelect,
  StepActions,
  StepHeader,
} from "../common/ui";
import { createAccountData } from "./data";

export interface CreateAccountViewProps {
  state: RegistrationState;
  error: string | null;
  onChangeCountry: (country: CountryCode) => void;
  onChangeMobile: (value: string) => void;
  onChangeEmail: (value: string) => void;
  onChangeFullName: (value: string) => void;
  onNext: () => void;
}

export default function Desktop({
  state,
  error,
  onChangeCountry,
  onChangeMobile,
  onChangeEmail,
  onChangeFullName,
  onNext,
}: CreateAccountViewProps) {
  const ChannelIcon = state.country === "INT" ? WhatsAppIcon : SmsRoundedIcon;

  return (
    <motion.section
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={createAccountData.heading}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <StepHeader
          title={createAccountData.heading}
          subtitle={createAccountData.subtitle}
        />

        <div className="flex flex-col gap-4.5 max-w-[440px]">
          <div className="flex flex-col gap-1.5 group">
            <FieldLabel
              htmlFor="ys-mobile-desktop"
              label={createAccountData.mobileLabel}
              required
            />
            <div className="grid grid-cols-[158px_minmax(0,1fr)] gap-2.5">
              <ModernSelect
                id="ys-country-desktop"
                ariaLabel="Country"
                value={state.country}
                onChange={(val) => onChangeCountry(val as CountryCode)}
                options={createAccountData.countries}
                icon={<PublicRoundedIcon sx={{ fontSize: 16 }} />}
              />

              <div className="relative flex items-center">
                <PhoneIphoneRoundedIcon
                  sx={{ fontSize: 17 }}
                  className="absolute left-3.5 text-[#94A3B8] group-focus-within:text-[#C99A2E] transition-colors pointer-events-none"
                />
                <input
                  id="ys-mobile-desktop"
                  type="tel"
                  value={state.mobile}
                  onChange={(e) => onChangeMobile(e.target.value)}
                  placeholder={createAccountData.mobilePlaceholder}
                  className="w-full h-10.5 pl-10 pr-3.5 rounded-[4px] border border-[#D5DDE9] bg-[#FBFCFE] text-[13.5px] font-medium text-[#0B1D3A] placeholder:text-[#94A3B8] hover:border-[#B6C2D3] focus:outline-none focus:bg-white focus:border-[#C99A2E] focus:ring-4 focus:ring-[#C99A2E]/15 transition-all"
                />
              </div>
            </div>
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-[#64748B]">
              <ChannelIcon sx={{ fontSize: 13 }} className="text-[#C99A2E] shrink-0" />
              <span>{createAccountData.channelHints[state.country]}</span>
            </p>
          </div>

          <FieldInput
            id="ys-email-desktop"
            label={createAccountData.emailLabel}
            type="email"
            required
            value={state.email}
            onChange={onChangeEmail}
            placeholder={createAccountData.emailPlaceholder}
            icon={<EmailRoundedIcon sx={{ fontSize: 17 }} />}
          />

          <FieldInput
            id="ys-name-desktop"
            label={createAccountData.nameLabel}
            required
            value={state.fullName}
            onChange={onChangeFullName}
            placeholder={createAccountData.namePlaceholder}
            icon={<PersonRoundedIcon sx={{ fontSize: 17 }} />}
          />
        </div>

        <ErrorBanner message={error} />
      </div>

      <StepActions onNext={onNext} nextLabel={createAccountData.ctaLabel} />
    </motion.section>
  );
}
