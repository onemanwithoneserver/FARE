import type { CountryCode } from "../common/types";

export const createAccountData = {
  eyebrow: "STEP 1 · CREATE ACCOUNT",
  heading: "Register with Yard Stack",
  subtitle: "One account for all ten Yard Stack real estate platforms.",
  mobileLabel: "Mobile number",
  mobilePlaceholder: "98765 43210",
  emailLabel: "Email address",
  emailPlaceholder: "you@company.com",
  nameLabel: "Full name",
  namePlaceholder: "Enter your full name",
  countries: [
    { value: "IN" as CountryCode, label: "India (+91)" },
    { value: "INT" as CountryCode, label: "International" },
  ],
  channelHints: {
    IN: "We'll send a 6-digit SMS OTP to verify this number.",
    INT: "We'll send a verification code via WhatsApp.",
  } as Record<CountryCode, string>,
  internationalNote:
    "International users: enter a WhatsApp-enabled mobile number. Verification is through WhatsApp code activation, not email OTP.",
  showcase: {
    title: "Ten proptech platforms. One sign-up.",
    points: ["Single login", "Role-based workspace", "Verified profiles"],
  },
  ctaLabel: "Continue",
  validationError:
    "Please enter your name, mobile number and email address.",
};
