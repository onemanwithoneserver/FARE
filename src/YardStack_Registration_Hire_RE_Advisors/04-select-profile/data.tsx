export const selectProfileData = {
  eyebrow: "STEP 4 · SELECT YOUR PROFILE",
  defaultHeading: "Which option best describes you?",
  defaultSubtitle:
    "Choose your profile. Your platform role will be mapped automatically.",
  n4reFreelancerHeading: "Select your professional role(s)",
  n4reFreelancerSubtitle:
    "Your profile is Freelancer. Select the applicable roles from the existing role master.",
  n4reDefaultHeading: "Your N4RE profile",
  n4reDefaultSubtitle:
    "Your profile is mapped automatically from your registration choice.",
  n4reRoleLabel: "Select your existing professional role(s)",
  n4reRoleHint:
    "Use the existing multi-role feature to select all applicable roles.",
  n4reRoleSublabel: "Existing N4RE role",
  n4reFreelancerFooterNote:
    "Only Freelancer uses the existing multi-role selection here. No new roles are being introduced.",
  n4reDefaultFooterNote: "No separate role selection is required at this stage.",
  n4reInfoNotes: {
    n4reBusiness:
      "Next, you will create your Business Page. Your default N4RE role will be Member unless another existing role is assigned.",
    n4reFresher:
      "Your profile is Fresher. You will select your real estate interests in the next step. Your default N4RE role is Member.",
    n4reEmployee:
      "Your profile is Employee. Enter your employer details in the next step; the employer's industry will determine your industry classification. Your default N4RE role is Member.",
  },
  backLabel: "Back",
  ctaLabel: "Continue",
  missingProfileError: "Please select your profile.",
  missingN4reRoleError:
    "Please select at least one applicable professional role.",
};

export function getProfileDescription(profileLabel: string): string {
  const lower = profileLabel.toLowerCase();
  if (lower.includes("influencer")) {
    return "Publish market commentary, tours & creator reels.";
  }
  if (lower.includes("content creator")) {
    return "Produce property & ecosystem video content.";
  }
  if (lower.includes("freelancer")) {
    return "Independent consultant, broker, or solo practitioner.";
  }
  if (lower.includes("employee")) {
    return "Representing an employer or real estate organisation.";
  }
  if (lower.includes("business owner")) {
    return "Founder, director, partner, or agency principal.";
  }
  if (lower.includes("individual property owner")) {
    return "Direct homeowner selling personal property directly.";
  }
  if (lower.includes("institutional investor")) {
    return "Fund, family office, or institutional investment entity.";
  }
  if (lower.includes("individual investor")) {
    return "Evaluating assets for personal investment returns.";
  }
  if (lower.includes("company") && lower.includes("tenant")) {
    return "Leasing commercial space for a business or team.";
  }
  if (lower.includes("tenant")) {
    return "Looking for commercial space to rent or lease.";
  }
  if (lower.includes("company")) {
    return "Buying or evaluating on behalf of an organisation.";
  }
  if (lower.includes("buyer")) {
    return "Searching properties for personal ownership.";
  }
  if (lower.includes("homeowner")) {
    return "Preparing your home for interiors and move-in services.";
  }
  if (lower.includes("fresher")) {
    return "Starting your journey in the real estate ecosystem.";
  }
  if (lower.includes("investor")) {
    return "Exploring franchise and commercial opportunities.";
  }
  return "Configured automatically with your workspace.";
}
