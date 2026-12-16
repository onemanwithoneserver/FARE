import { motion } from "motion/react";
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
import type { CompleteDetailsViewProps } from "./desktop";

export default function Mobile({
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
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      aria-label={completeDetailsData.heading}
      className="flex-1 flex flex-col justify-between"
    >
      <div>
        <StepHeader
        mobile
        title={completeDetailsData.heading}
        subtitle={subtitle}
      />

      <div className="flex flex-wrap items-start gap-x-4 gap-y-3.5">
        {fields.map((field) => {
          if (field.kind === "note") {
            return (
              <div key={field.id} className="w-full">
                <InfoNote tone="gold">{field.noteText}</InfoNote>
              </div>
            );
          }
          const widthClassName = getContentWidthClass(field, true);
          const fieldIcon = (
            <FieldIcon fieldId={field.id} label={field.label} size={17} />
          );
          return (
            <div key={field.id} className={widthClassName}>
              {field.kind === "select" ? (
                <FieldSelect
                  id={`ys-mob-${field.id}`}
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
                  id={`ys-mob-${field.id}`}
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

      <div className="mt-5 pt-4 border-t border-[#EDF1F6] flex flex-col gap-2 text-[12px]">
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
      </div>

      <StepActions
        mobile
        onBack={onBack}
        backLabel={completeDetailsData.backLabel}
        onNext={onFinish}
        nextLabel={completeDetailsData.ctaLabel}
      />
    </motion.section>
  );
}
