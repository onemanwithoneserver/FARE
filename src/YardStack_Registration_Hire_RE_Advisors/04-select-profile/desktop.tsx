import { motion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import type { RegistrationState } from "../common/types";
import {
  N4RE_FREELANCER_ROLES,
  PLATFORMS,
  profileFor,
  profileNote,
  roleFor,
} from "../common/platforms";
import { ProfileIcon3D } from "../common/icons";
import {
  ChoiceCard,
  ErrorBanner,
  InfoNote,
  StepActions,
  StepHeader,
  TagBadge,
} from "../common/ui";
import { getProfileDescription, selectProfileData } from "./data";

export interface SelectProfileViewProps {
  state: RegistrationState;
  error: string | null;
  onSelectProfile: (profileLabel: string) => void;
  onToggleN4reRole: (roleName: string) => void;
  onBack: () => void;
  onNext: () => void;
}

export default function Desktop({
  state,
  error,
  onSelectProfile,
  onToggleN4reRole,
  onBack,
  onNext,
}: SelectProfileViewProps) {
  const platformCfg = PLATFORMS[state.platform];
  const intent = platformCfg.intents[state.intentIndex];
  if (!intent) return null;

  const isN4re = state.platform === "n4re";
  const isN4reFreelancer = isN4re && intent.details === "n4reFreelancer";

  const heading = isN4re
    ? isN4reFreelancer
      ? selectProfileData.n4reFreelancerHeading
      : selectProfileData.n4reDefaultHeading
    : selectProfileData.defaultHeading;

  const subtitle = isN4re
    ? isN4reFreelancer
      ? selectProfileData.n4reFreelancerSubtitle
      : selectProfileData.n4reDefaultSubtitle
    : selectProfileData.defaultSubtitle;

  const footerNote = isN4re
    ? isN4reFreelancer
      ? selectProfileData.n4reFreelancerFooterNote
      : selectProfileData.n4reDefaultFooterNote
    : profileNote(state.platform, intent);

  const singleProfileLabel = state.profile || intent.profiles[0];
  const count = intent.profiles.length;
  const gridClass =
    count === 1
      ? "grid-cols-1 max-w-[440px]"
      : count === 3
        ? "grid-cols-1 md:grid-cols-3"
        : count === 5
          ? "grid-cols-1 md:grid-cols-6"
          : "grid-cols-1 md:grid-cols-2";

  return (
    <motion.section
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={heading}
    >
      <StepHeader title={heading} subtitle={subtitle} />

      {isN4re ? (
        <div className="flex flex-col gap-5">
          <div className="max-w-[460px] flex items-center gap-3.5 px-4 py-3.5 rounded-[4px] bg-gradient-to-br from-[#FFFDF7] via-[#FDF7E7] to-[#FBF0D4] ring-1.5 ring-[#C99A2E] shadow-[0_14px_28px_-16px_rgba(201,154,46,0.55)]">
            <ProfileIcon3D label={singleProfileLabel} tone="gold" size={42} />
            <div className="min-w-0 flex-1">
              <strong className="block text-[15px] font-extrabold text-[#0B1D3A] leading-snug">
                {singleProfileLabel}
              </strong>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                <TagBadge variant="profile">{singleProfileLabel}</TagBadge>
                {!isN4reFreelancer && (
                  <TagBadge variant="role">N4RE Member</TagBadge>
                )}
              </div>
            </div>
            <span className="w-6 h-6 rounded-full bg-[#C99A2E] text-white inline-flex items-center justify-center shrink-0">
              <CheckRoundedIcon sx={{ fontSize: 15 }} />
            </span>
          </div>

          {isN4reFreelancer ? (
            <div className="flex flex-col gap-2.5">
              <span className="text-[12.5px] font-bold text-[#0B1D3A]">
                {selectProfileData.n4reRoleLabel}{" "}
                <span className="text-[#C99A2E]">*</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {N4RE_FREELANCER_ROLES.map((roleName) => (
                  <ChoiceCard
                    key={roleName}
                    multi
                    selected={state.selectedN4reRoles.includes(roleName)}
                    onClick={() => onToggleN4reRole(roleName)}
                    title={roleName}
                    description={selectProfileData.n4reRoleSublabel}
                  />
                ))}
              </div>
              <p className="text-[11.5px] font-medium text-[#64748B]">
                {selectProfileData.n4reRoleHint}
              </p>
            </div>
          ) : (
            <InfoNote tone="gold">
              {intent.details === "n4reBusiness"
                ? selectProfileData.n4reInfoNotes.n4reBusiness
                : intent.details === "n4reFresher"
                  ? selectProfileData.n4reInfoNotes.n4reFresher
                  : selectProfileData.n4reInfoNotes.n4reEmployee}
            </InfoNote>
          )}
        </div>
      ) : (
        <div
          role="radiogroup"
          aria-label={heading}
          className={`grid ${gridClass} gap-4`}
        >
          {intent.profiles.map((p, idx) => {
            const baseProfile = profileFor(p);
            const mappedRole = roleFor(state.platform, p, intent);
            const isSelected =
              state.profile === baseProfile && state.role === mappedRole;
            const spanClass =
              count === 5
                ? idx < 3
                  ? "md:col-span-2"
                  : "md:col-span-3"
                : "";

            return (
              <motion.button
                key={p}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectProfile(p)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.992 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col justify-between text-left p-5 rounded-[4px] h-full cursor-pointer transition-colors duration-150 ${spanClass} ${
                  isSelected
                    ? "bg-gradient-to-br from-[#FFFDF7] via-[#FDF7E7] to-[#FBF0D4] shadow-[0_16px_34px_-16px_rgba(201,154,46,0.65)] ring-1.5 ring-[#C99A2E]"
                    : "bg-[#F7F9FC] hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(11,29,58,0.16)] hover:ring-1 hover:ring-[#C99A2E]/45"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <motion.span
                      animate={{ scale: isSelected ? 1.03 : 1 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex"
                    >
                      <ProfileIcon3D
                        label={p}
                        tone={isSelected ? "gold" : "navy"}
                        size={44}
                      />
                    </motion.span>

                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-full inline-flex items-center justify-center border-2 transition-colors duration-150 ${
                        isSelected
                          ? "border-[#C99A2E] bg-[#C99A2E] text-white"
                          : "border-[#D5DDE9] bg-white text-transparent group-hover:border-[#94A3B8]"
                      }`}
                    >
                      <motion.span
                        initial={false}
                        animate={{
                          scale: isSelected ? 1 : 0.6,
                          opacity: isSelected ? 1 : 0,
                        }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex"
                      >
                        <CheckRoundedIcon sx={{ fontSize: 15 }} />
                      </motion.span>
                    </span>
                  </div>

                  <strong className="block text-[15.5px] font-extrabold text-[#0B1D3A] leading-snug">
                    {p}
                  </strong>
                  <p className="text-[13px] font-medium text-[#546175] leading-relaxed mt-1.5">
                    {getProfileDescription(p)}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center transition-colors ${
                    isSelected ? "border-[#C99A2E]/25" : "border-[#E6ECF5]"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#94A3B8]">
                      Role
                    </span>
                    <span
                      className={`block text-[12.5px] font-bold truncate mt-0.5 ${
                        isSelected ? "text-[#8A5A00]" : "text-[#0B1D3A]"
                      }`}
                    >
                      {mappedRole}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      <div className="mt-5">
        <InfoNote>{footerNote}</InfoNote>
      </div>

      <ErrorBanner message={error} />

      <StepActions
        onBack={onBack}
        backLabel={selectProfileData.backLabel}
        onNext={onNext}
        nextLabel={selectProfileData.ctaLabel}
      />
    </motion.section>
  );
}
