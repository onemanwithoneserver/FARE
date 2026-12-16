import { motion } from "motion/react";
import type { RegistrationState } from "../common/types";
import { PLATFORMS, getSetupFields } from "../common/platforms";
import { FieldIcon } from "../common/icons";
import {
  ErrorBanner,
  FieldInput,
  FieldSelect,
  InfoNote,
  StepActions,
  StepHeader,
  TagBadge,
} from "../common/ui";
import { completeDetailsData, getContentWidthClass } from "./data";

export interface CompleteDetailsViewProps {
  state: RegistrationState;
  error: string | null;
  onFieldChange: (id: string, value: string, updatesRole?: boolean) => void;
  onBack: () => void;
  onFinish: () => void;
}

export default function Desktop({
  state,
  error,
  onFieldChange,
  onBack,
  onFinish,
}: CompleteDetailsViewProps) {
  const platformCfg = PLATFORMS[state.platform];
  const intent = platformCfg.intents[state.intentIndex];
  if (!intent) return null;

  const fields = getSetupFields(intent.details, state.profile);
  const subtitle = completeDetailsData.getSubtitle(state.platform, state.role);

  return (
    <motion.section
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label={completeDetailsData.heading}
    >
      <StepHeader title={completeDetailsData.heading} subtitle={subtitle} />

      <div className="flex flex-wrap items-start gap-x-5 gap-y-4">
        {fields.map((field) => {
          if (field.kind === "note") {
            return (
              <div key={field.id} className="w-full max-w-[660px]">
                <InfoNote tone="gold">{field.noteText}</InfoNote>
              </div>
            );
          }
          const widthClassName = getContentWidthClass(field);
          const fieldIcon = (
            <FieldIcon fieldId={field.id} label={field.label} size={17} />
          );
          return (
            <div key={field.id} className={widthClassName}>
              {field.kind === "select" ? (
                <FieldSelect
                  id={`ys-desk-${field.id}`}
                  label={field.label}
                  required={field.required}
                  value={state.setupValues[field.id] ?? ""}
                  options={field.options ?? []}
                  icon={fieldIcon}
                  onChange={(val) =>
                    onFieldChange(field.id, val, field.updatesRole)
                  }
                />
              ) : (
                <FieldInput
                  id={`ys-desk-${field.id}`}
                  label={field.label}
                  required={field.required}
                  type={field.inputType ?? "text"}
                  placeholder={field.placeholder}
                  value={state.setupValues[field.id] ?? ""}
                  icon={fieldIcon}
                  onChange={(val) => onFieldChange(field.id, val)}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-[#EDF1F6] flex flex-wrap items-center gap-x-8 gap-y-2 text-[12.5px]">
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-[#64748B]">
            {completeDetailsData.summaryProfileLabel}:
          </span>
          <TagBadge variant="profile">{state.profile}</TagBadge>
        </div>
        <div className="inline-flex items-center gap-2">
          <span className="font-semibold text-[#64748B]">
            {completeDetailsData.summaryRoleLabel}:
          </span>
          <TagBadge variant="role">{state.role}</TagBadge>
        </div>
      </div>

      <ErrorBanner message={error} />

      <StepActions
        onBack={onBack}
        backLabel={completeDetailsData.backLabel}
        onNext={onFinish}
        nextLabel={completeDetailsData.ctaLabel}
      />
    </motion.section>
  );
}
