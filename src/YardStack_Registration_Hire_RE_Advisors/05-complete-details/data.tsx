import type { PlatformKey, SetupFieldConfig } from "../common/types";

export const completeDetailsData = {
  eyebrow: "STEP 5 · COMPLETE YOUR DETAILS",
  heading: "Complete your details",
  getSubtitle: (platform: PlatformKey, role: string) => {
    if (platform === "n4re") {
      return "Add a few details to complete your N4RE profile.";
    }
    if (platform === "gruhaprep") {
      return "Add your home or service-provider details.";
    }
    if (platform === "hireadvisors") {
      return "Add your seeker or advisor details.";
    }
    return `These details help configure your ${role} experience.`;
  },
  summaryProfileLabel: "Selected profile",
  summaryRoleLabel: "Mapped role(s)",
  backLabel: "Back",
  ctaLabel: "Create account",
};

export function getContentWidthClass(
  field: SetupFieldConfig,
  mobile = false,
): string {
  const prefix = mobile ? "max-w" : "sm:w";

  if (field.kind === "select") {
    const longest = (field.options ?? []).reduce(
      (max, opt) => Math.max(max, opt.label.length),
      field.label.length,
    );
    if (longest <= 18) return `w-full ${prefix}-[210px]`;
    if (longest <= 26) return `w-full ${prefix}-[260px]`;
    if (longest <= 34) return `w-full ${prefix}-[310px]`;
    return `w-full ${prefix}-[360px]`;
  }

  if (field.inputType === "number") {
    return `w-full ${prefix}-[190px]`;
  }

  const maxLen = Math.max(field.label.length, (field.placeholder ?? "").length);
  if (maxLen <= 24) return `w-full ${prefix}-[240px]`;
  if (maxLen <= 32) return `w-full ${prefix}-[300px]`;
  if (maxLen <= 40) return `w-full ${prefix}-[350px]`;
  return `w-full ${prefix}-[400px]`;
}
