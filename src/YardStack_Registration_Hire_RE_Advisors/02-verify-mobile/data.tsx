import type { CountryCode } from "../common/types";

export const verifyMobileData = {
  eyebrow: "STEP 2 · VERIFY MOBILE",
  heading: "Verify your mobile number",
  codeLabel: "6-digit verification code",
  codePlaceholder: "Enter 6-digit code",
  prototypeHint: "Demo mode: enter any digits to continue.",
  showcase: {
    eyebrow: "Secure verification",
    title: "Verified in seconds.",
    copy: "We confirm your mobile number so every Yard Stack workspace stays trusted.",
    points: ["SMS OTP · India", "WhatsApp · International", "Encrypted"],
    demoCode: "482916",
  },
  backLabel: "Back",
  ctaLabel: "Verify & continue",
  validationError: "Enter the verification code to continue.",
  getVerifyCopy: (country: CountryCode, mobile: string) => {
    const target = mobile.trim() || "your mobile number";
    return country === "INT"
      ? `Enter the 6-digit WhatsApp verification code sent to ${target}.`
      : `Enter the 6-digit SMS OTP sent to ${target}.`;
  },
  getChannelCopy: (country: CountryCode) =>
    country === "INT"
      ? "Verified via WhatsApp code activation."
      : "Verified via SMS OTP for Indian mobile numbers.",
};
