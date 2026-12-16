import { motion } from "motion/react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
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
import type { SelectProfileViewProps } from "./desktop";

export default function Mobile({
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

  return (
    <motion.section
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-label={heading}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <StepHeader mobile title={heading} subtitle={subtitle} />

      {isN4re ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 p-3.5 rounded-[4px] bg-gradient-to-br from-[#FFFDF7] to-[#FBF0D4] ring-1.5 ring-[#C99A2E]">
            <ProfileIcon3D label={singleProfileLabel} tone="gold" size={38} />
            <div className="min-w-0 flex-1">
              <strong className="block text-[14px] font-extrabold text-[#0B1D3A] leading-snug">
                {singleProfileLabel}
              </strong>
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                <TagBadge variant="profile">{singleProfileLabel}</TagBadge>
                {!isN4reFreelancer && (
                  <TagBadge variant="role">N4RE Member</TagBadge>
                )}
              </div>
            </div>
            <span className="w-5 h-5 rounded-full bg-[#C99A2E] text-white inline-flex items-center justify-center shrink-0">
              <CheckRoundedIcon sx={{ fontSize: 13 }} />
            </span>
          </div>

          {isN4reFreelancer ? (
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-bold text-[#0B1D3A]">
                {selectProfileData.n4reRoleLabel}{" "}
                <span className="text-[#C99A2E]">*</span>
              </span>
              <div className="flex flex-col gap-2">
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
              <p className="text-[11px] font-medium text-[#64748B]">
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
          className="flex flex-col gap-3"
        >
          {intent.profiles.map((p) => {
            const baseProfile = profileFor(p);
            const mappedRole = roleFor(state.platform, p, intent);
            const isSelected =
              state.profile === baseProfile && state.role === mappedRole;

            return (
              <motion.button
                key={p}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectProfile(p)}
                whileTap={{ scale: 0.99 }}
                className={`group relative flex items-start gap-3.5 text-left p-4 rounded-[4px] cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? "bg-gradient-to-br from-[#FFFDF7] to-[#FBF0D4] shadow-[0_12px_24px_-14px_rgba(201,154,46,0.6)] ring-1.5 ring-[#C99A2E]"
                    : "bg-[#F7F9FC] active:bg-[#F0F4FA]"
                }`}
              >
                <ProfileIcon3D
                  label={p}
                  tone={isSelected ? "gold" : "navy"}
                  size={38}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <strong className="text-[14px] font-extrabold text-[#0B1D3A] leading-snug">
                      {p}
                    </strong>
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-full inline-flex items-center justify-center border-2 shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? "border-[#C99A2E] bg-[#C99A2E] text-white"
                          : "border-[#D5DDE9] bg-white text-transparent"
                      }`}
                    >
                      <CheckRoundedIcon sx={{ fontSize: 13 }} />
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-[#546175] leading-relaxed mt-1">
                    {getProfileDescription(p)}
                  </p>
                  <div className="mt-2.5 flex items-center">
                    <span
                      className={`text-[11px] font-bold truncate ${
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

      <div className="mt-4">
        <InfoNote>{footerNote}</InfoNote>
      </div>

        <ErrorBanner message={error} />
      </div>

      <StepActions
        mobile
        onBack={onBack}
        backLabel={selectProfileData.backLabel}
        onNext={onNext}
        nextLabel={selectProfileData.ctaLabel}
      />
    </motion.section>
  );
}
