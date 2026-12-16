export type PlatformKey =
  | "gully"
  | "preoh"
  | "layouts"
  | "resale"
  | "fare"
  | "realty"
  | "cremp"
  | "n4re"
  | "gruhaprep"
  | "hireadvisors";

export type CountryCode = "IN" | "INT";

export type SetupKind =
  | "advisorSeeker"
  | "advisorProvider"
  | "gppHomeowner"
  | "gppVendorShowcase"
  | "gppVendorOutreach"
  | "n4reFresher"
  | "n4reEmployee"
  | "n4reFreelancer"
  | "n4reBusiness"
  | "crempBuyer"
  | "crempInventory"
  | "franchiseInvestor"
  | "franchiseListing"
  | "buyer"
  | "realtySeller"
  | "creator"
  | "viewer"
  | "inventory"
  | "retail"
  | "retailPlot"
  | "plotbuyer"
  | "learner"
  | "tutor"
  | "admin";

export interface PlatformIntent {
  title: string;
  desc: string;
  role: string;
  profiles: string[];
  details: SetupKind;
  nav: string[];
}

export interface PlatformConfig {
  key: PlatformKey;
  tabLabel: string;
  name: string;
  desc: string;
  intro: string;
  intents: PlatformIntent[];
  notes: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SetupFieldConfig {
  id: string;
  label: string;
  kind: "input" | "select" | "note";
  placeholder?: string;
  inputType?: "text" | "number" | "email";
  options?: SelectOption[];
  noteText?: string;
  required?: boolean;
  updatesRole?: boolean;
}

export interface RegistrationState {
  step: number;
  platform: PlatformKey;
  country: CountryCode;
  mobile: string;
  email: string;
  fullName: string;
  otp: string;
  intentIndex: number;
  profile: string;
  role: string;
  selectedN4reRoles: string[];
  setupValues: Record<string, string>;
}

export interface RegistrationStepProps {
  state: RegistrationState;
  error: string | null;
  onClearError: () => void;
}
