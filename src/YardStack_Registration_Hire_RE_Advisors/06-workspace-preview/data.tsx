export const workspacePreviewData = {
  heading: "Your account has been created!",
  getConfirmationMessage: (platformName: string, fullName: string, role: string) => {
    const cleanName = fullName.trim();
    const greeting = cleanName ? `Welcome, ${cleanName}. ` : "Welcome to Yard Stack. ";
    return `${greeting}Your ${platformName} account has been created and configured for ${role}.`;
  },
  summaryLabels: {
    account: "Account holder",
    contact: "Mobile & email",
    platform: "Platform",
    intent: "Selected goal",
    profile: "Profile",
    role: "Role",
  },
  confirmationNote:
    "Your Yard Stack registration is complete. A confirmation has been recorded for your registered mobile number and email address.",
  previewAnotherLabel: "Explore another platform",
  startOverLabel: "Register another account",
};
