import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BG_HERO } from "../Home-03/common/tokens";
import type {
  CountryCode,
  PlatformKey,
  RegistrationState,
} from "./common/types";
import {
  PLATFORMS,
  profileFor,
  roleFor,
  validateSetupStep,
} from "./common/platforms";
import { PlatformTabsBar, RegistrationStepper } from "./common/ui";
import { RegisterShowcase, RegistrationBackdrop } from "./common/visuals";
import CreateAccountSection from "./01-create-account";
import { createAccountData } from "./01-create-account/data";
import VerifyMobileSection from "./02-verify-mobile";
import { verifyMobileData } from "./02-verify-mobile/data";
import ChooseIntentSection from "./03-choose-intent";
import { chooseIntentData } from "./03-choose-intent/data";
import SelectProfileSection from "./04-select-profile";
import { selectProfileData } from "./04-select-profile/data";
import CompleteDetailsSection from "./05-complete-details";
import WorkspacePreviewSection from "./06-workspace-preview";

const INITIAL_STATE: RegistrationState = {
  step: 0,
  platform: "gully",
  country: "IN",
  mobile: "",
  email: "",
  fullName: "",
  otp: "",
  intentIndex: -1,
  profile: "",
  role: "",
  selectedN4reRoles: [],
  setupValues: {},
};

export default function YardStackRegistrationHireREAdvisors({
  isMobile,
}: {
  isMobile: boolean;
}) {
  const [state, setState] = useState<RegistrationState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const scrollToShell = () => {
    bodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToStep = (nextStep: number) => {
    setError(null);
    setState((prev) => ({ ...prev, step: nextStep }));
    scrollToShell();
  };

  const handleSelectPlatform = (key: PlatformKey) => {
    setError(null);
    setState((prev) => ({
      ...prev,
      platform: key,
      intentIndex: -1,
      profile: "",
      role: "",
      selectedN4reRoles: [],
      setupValues: {},
      step: 2,
    }));
    scrollToShell();
  };

  const handleAccountNext = () => {
    if (
      !state.mobile.trim() ||
      !state.email.trim() ||
      !state.fullName.trim()
    ) {
      setError(createAccountData.validationError);
      return;
    }
    goToStep(1);
  };

  const handleVerifyNext = () => {
    if (!state.otp.trim()) {
      setError(verifyMobileData.validationError);
      return;
    }
    goToStep(2);
  };

  const handleIntentNext = () => {
    if (state.intentIndex < 0) {
      setError(chooseIntentData.validationError);
      return;
    }
    const intent = PLATFORMS[state.platform].intents[state.intentIndex];
    if (!intent) return;

    setError(null);
    if (state.platform === "n4re") {
      setState((prev) => ({
        ...prev,
        profile: intent.profiles[0],
        selectedN4reRoles: [],
        role: intent.details === "n4reFreelancer" ? "" : "N4RE Member",
        step: 3,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        profile: "",
        role: "",
        step: 3,
      }));
    }
    scrollToShell();
  };

  const handleSelectProfile = (profileLabel: string) => {
    const intent = PLATFORMS[state.platform].intents[state.intentIndex];
    if (!intent) return;
    setError(null);
    setState((prev) => ({
      ...prev,
      profile: profileFor(profileLabel),
      role: roleFor(prev.platform, profileLabel, intent),
    }));
  };

  const handleToggleN4reRole = (roleName: string) => {
    setError(null);
    setState((prev) => {
      const exists = prev.selectedN4reRoles.includes(roleName);
      const nextRoles = exists
        ? prev.selectedN4reRoles.filter((r) => r !== roleName)
        : [...prev.selectedN4reRoles, roleName];
      return {
        ...prev,
        selectedN4reRoles: nextRoles,
        role: nextRoles.join(", "),
      };
    });
  };

  const handleProfileNext = () => {
    if (!state.profile) {
      setError(selectProfileData.missingProfileError);
      return;
    }
    const intent = PLATFORMS[state.platform].intents[state.intentIndex];
    if (!intent) return;

    let resolvedRole = state.role;
    if (state.platform === "n4re") {
      if (
        intent.details === "n4reFreelancer" &&
        state.selectedN4reRoles.length === 0
      ) {
        setError(selectProfileData.missingN4reRoleError);
        return;
      }
      resolvedRole = state.selectedN4reRoles.length
        ? state.selectedN4reRoles.join(", ")
        : "N4RE Member";
    } else if (state.platform === "gruhaprep") {
      resolvedRole =
        intent.details === "gppHomeowner"
          ? "Homeowner"
          : "Select primary business category";
    } else if (state.platform === "hireadvisors") {
      resolvedRole =
        intent.details === "advisorSeeker"
          ? "Advisor Seeker"
          : "Select primary advisory category";
    }

    setError(null);
    setState((prev) => ({
      ...prev,
      role: resolvedRole,
      setupValues: {},
      step: 4,
    }));
    scrollToShell();
  };

  const handleSetupFieldChange = (
    id: string,
    value: string,
    updatesRole?: boolean,
  ) => {
    setError(null);
    setState((prev) => ({
      ...prev,
      setupValues: { ...prev.setupValues, [id]: value },
      role: updatesRole && value ? value : prev.role,
    }));
  };

  const handleFinish = () => {
    const intent = PLATFORMS[state.platform].intents[state.intentIndex];
    if (!intent) return;
    const validationErr = validateSetupStep(
      state.platform,
      intent,
      state.profile,
      state.setupValues,
    );
    if (validationErr) {
      setError(validationErr);
      return;
    }
    goToStep(5);
  };

  const handleStartOver = () => {
    setError(null);
    setState((prev) => ({
      ...prev,
      intentIndex: -1,
      profile: "",
      role: "",
      selectedN4reRoles: [],
      setupValues: {},
      otp: "",
      step: 0,
    }));
    scrollToShell();
  };

  const showShowcase = state.step === 0 || state.step === 1;
  const showcaseContent =
    state.step === 0 ? createAccountData.showcase : verifyMobileData.showcase;

  const stepContent = (
    <>
      {state.step >= 2 && state.step < 4 && (
        <PlatformTabsBar
          activePlatform={state.platform}
          onSelect={handleSelectPlatform}
          mobile={isMobile}
        />
      )}

      <AnimatePresence mode="wait">
        {state.step === 0 && (
          <CreateAccountSection
            key="step-0"
            isMobile={isMobile}
            state={state}
            error={error}
            onChangeCountry={(country: CountryCode) => {
              setError(null);
              setState((prev) => ({ ...prev, country }));
            }}
            onChangeMobile={(mobile) => {
              setError(null);
              setState((prev) => ({ ...prev, mobile }));
            }}
            onChangeEmail={(email) => {
              setError(null);
              setState((prev) => ({ ...prev, email }));
            }}
            onChangeFullName={(fullName) => {
              setError(null);
              setState((prev) => ({ ...prev, fullName }));
            }}
            onNext={handleAccountNext}
          />
        )}

        {state.step === 1 && (
          <VerifyMobileSection
            key="step-1"
            isMobile={isMobile}
            state={state}
            error={error}
            onChangeOtp={(otp) => {
              setError(null);
              setState((prev) => ({ ...prev, otp }));
            }}
            onBack={() => goToStep(0)}
            onNext={handleVerifyNext}
          />
        )}

        {state.step === 2 && (
          <ChooseIntentSection
            key="step-2"
            isMobile={isMobile}
            state={state}
            error={error}
            onSelectIntent={(intentIndex) => {
              setError(null);
              setState((prev) => ({ ...prev, intentIndex }));
            }}
            onBack={() => goToStep(1)}
            onNext={handleIntentNext}
          />
        )}

        {state.step === 3 && (
          <SelectProfileSection
            key="step-3"
            isMobile={isMobile}
            state={state}
            error={error}
            onSelectProfile={handleSelectProfile}
            onToggleN4reRole={handleToggleN4reRole}
            onBack={() => goToStep(2)}
            onNext={handleProfileNext}
          />
        )}

        {state.step === 4 && (
          <CompleteDetailsSection
            key="step-4"
            isMobile={isMobile}
            state={state}
            error={error}
            onFieldChange={handleSetupFieldChange}
            onBack={() => goToStep(3)}
            onFinish={handleFinish}
          />
        )}

        {state.step === 5 && (
          <WorkspacePreviewSection
            key="step-5"
            isMobile={isMobile}
            state={state}
            onPreviewAnother={() => goToStep(2)}
            onStartOver={handleStartOver}
          />
        )}
      </AnimatePresence>
    </>
  );

  return (
    <div
      className={`w-full flex flex-col bg-[#F4F7FC] text-[#0B1D3A] font-['Outfit'] scrollbar-hide ${
        isMobile
          ? "h-full overflow-hidden"
          : "min-h-[100dvh] overflow-x-clip overflow-y-auto"
      }`}
    >
      <section
        aria-label="Yard Stack Registration"
        className={`flex-1 min-h-0 w-full relative overflow-hidden flex ${
          isMobile
            ? "flex-col justify-start py-2 px-2"
            : "items-center justify-center py-4 lg:py-5 px-6 sm:px-10"
        }`}
        style={{ background: BG_HERO }}
      >
        <RegistrationBackdrop mobile={isMobile} />

        <div
          className={`relative z-10 w-full max-w-[1120px] mx-auto flex flex-col ${
            isMobile ? "flex-1 min-h-0 gap-2.5" : "gap-3.5 sm:gap-4"
          }`}
        >
          <div className="shrink-0">
            <RegistrationStepper
              currentStep={state.step}
              mobile={isMobile}
              onStepClick={(stepIndex) => {
                if (stepIndex < state.step) {
                  goToStep(stepIndex);
                }
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full rounded-[4px] bg-white shadow-[0_24px_60px_-20px_rgba(11,29,58,0.2)] overflow-hidden ${isMobile
                ? "flex-1 min-h-0 flex flex-col"
                : showShowcase
                  ? "grid grid-cols-[410px_minmax(0,1fr)]"
                  : "flex flex-col"
              }`}
          >
            {isMobile ? (
              <div
                ref={bodyRef}
                className="min-w-0 flex-1 min-h-0 overflow-y-auto touch-pan-y scrollbar-hide bg-white"
              >
                {showShowcase && (
                  <RegisterShowcase
                    key="showcase-pane"
                    step={state.step as 0 | 1}
                    content={showcaseContent}
                    country={state.country}
                    demoCode={verifyMobileData.showcase.demoCode}
                    mobile
                  />
                )}
                <div className="p-4 pb-6 flex flex-col">{stepContent}</div>
              </div>
            ) : (
              <>
                <AnimatePresence initial={false}>
                  {showShowcase && (
                    <RegisterShowcase
                      key="showcase-pane"
                      step={state.step as 0 | 1}
                      content={showcaseContent}
                      country={state.country}
                      demoCode={verifyMobileData.showcase.demoCode}
                      mobile={false}
                    />
                  )}
                </AnimatePresence>

                <div
                  ref={bodyRef}
                  className="min-w-0 flex-1 bg-white flex flex-col scrollbar-hide overflow-y-auto p-6 lg:p-7"
                >
                  {stepContent}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
