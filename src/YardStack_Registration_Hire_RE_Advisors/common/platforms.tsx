import type {
  PlatformConfig,
  PlatformIntent,
  PlatformKey,
  SetupFieldConfig,
  SetupKind,
} from "./types";

export const PLATFORM_ORDER: PlatformKey[] = [
  "gully",
  "preoh",
  "layouts",
  "resale",
  "fare",
  "realty",
  "cremp",
  "n4re",
  "gruhaprep",
  "hireadvisors",
];

export const PLATFORMS: Record<PlatformKey, PlatformConfig> = {
  gully: {
    key: "gully",
    tabLabel: "Gully Listings",
    name: "Gully Listings",
    desc: "Discover and showcase new residential projects.",
    intro: "Choose what you want to accomplish on Gully Listings.",
    intents: [
      {
        title: "I want to buy a residential property",
        desc: "Explore new apartments, villas and residential projects.",
        role: "Property Buyer",
        profiles: ["Property Buyer – Individual", "Property Buyer – Company"],
        details: "buyer",
        nav: ["Discover", "Saved", "My Enquiries", "My Activity", "My Profile"],
      },
      {
        title: "I want to sell residential properties",
        desc: "For builders, developers and channel partners managing multiple project units.",
        role: "Inventory Owner / Inventory Seller",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "inventory",
        nav: [
          "Dashboard",
          "My Projects",
          "My Inventory",
          "Leads & Enquiries",
          "Inventory Sellers",
          "Team Management",
          "Business Page",
          "Video Management",
          "Ad Management",
        ],
      },
      {
        title: "I want to sell my property",
        desc: "For direct owners and individual investors with fewer than 5 units.",
        role: "Retail Seller",
        profiles: ["Individual Property Owner", "Individual Investor"],
        details: "retail",
        nav: ["My Property", "Enquiries", "Property Performance", "My Profile"],
      },
    ],
    notes:
      "Inventory Owner is mapped only to Business Owner or Employee profiles. Inventory Seller is mapped to Freelancer (channel partner). Retail Seller is for direct owners / individual investors with fewer than 5 units. Gully is for new residential projects; resale homes belong on PREOH.",
  },
  preoh: {
    key: "preoh",
    tabLabel: "PREOH",
    name: "PREOH – Pre-Owned Homes",
    desc: "Secondary market for resale flats, villas and independent homes.",
    intro: "Choose how you want to participate in the pre-owned homes market.",
    intents: [
      {
        title: "I want to buy a pre-owned home",
        desc: "Find resale flats, villas and independent houses.",
        role: "Property Buyer",
        profiles: ["Property Buyer – Individual", "Property Buyer – Company"],
        details: "buyer",
        nav: ["Discover", "Saved", "My Enquiries", "My Activity", "My Profile"],
      },
      {
        title: "I want to sell residential properties",
        desc: "For resale businesses and channel partners with multiple units.",
        role: "Inventory Owner / Inventory Seller",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "inventory",
        nav: [
          "Dashboard",
          "My Inventory",
          "Leads & Enquiries",
          "Inventory Sellers",
          "Team Management",
          "Business Page",
          "Video Management",
          "Ad Management",
        ],
      },
      {
        title: "I want to sell my property",
        desc: "For direct owners and investors with fewer than 5 units.",
        role: "Retail Seller",
        profiles: ["Individual Property Owner", "Individual Investor"],
        details: "retail",
        nav: ["My Property", "Enquiries", "Property Performance", "My Profile"],
      },
    ],
    notes:
      "Inventory Owner is mapped only to Business Owner or Employee profiles. Inventory Seller is mapped to Freelancer (channel partner). Retail Seller is for direct owners / individual investors with fewer than 5 units. PREOH handles resale flats, villas and independent homes.",
  },
  layouts: {
    key: "layouts",
    tabLabel: "Plot Layouts",
    name: "Plot Layouts",
    desc: "Discovery of new plotted developments and layout projects.",
    intro: "Choose how you want to participate in new plotted developments.",
    intents: [
      {
        title: "I want to buy or invest in a plotted layout",
        desc: "Explore new plotted developments and investment opportunities.",
        role: "Property Buyer / Property Investor",
        profiles: [
          "Property Buyer – Individual",
          "Property Buyer – Company",
          "Individual Investor",
          "Institutional Investor",
        ],
        details: "plotbuyer",
        nav: [
          "Discover Layouts",
          "Saved Layouts",
          "My Enquiries",
          "My Activity",
          "My Profile",
        ],
      },
      {
        title: "I want to sell or market plotted layouts",
        desc: "For layout developers and channel partners managing project inventory.",
        role: "Inventory Owner / Inventory Seller",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "inventory",
        nav: [
          "Dashboard",
          "My Layouts",
          "Plot Inventory",
          "Leads & Enquiries",
          "Inventory Sellers",
          "Team Management",
          "Business Page",
          "Video Management",
          "Ad Management",
        ],
      },
    ],
    notes:
      "Inventory Owner is mapped only to Business Owner or Employee profiles. Inventory Seller is mapped to Freelancer. Plot Layouts is for new plotted developments; individual resale plots belong on Resale Plots.",
  },
  resale: {
    key: "resale",
    tabLabel: "Resale Plots",
    name: "Resale Plots",
    desc: "Secondary market for individual plots available for resale.",
    intro: "Choose how you want to participate in the resale plots market.",
    intents: [
      {
        title: "I want to buy a resale plot",
        desc: "Find individual plots available for resale.",
        role: "Property Buyer / Property Investor",
        profiles: [
          "Property Buyer – Individual",
          "Property Buyer – Company",
          "Individual Investor",
          "Institutional Investor",
        ],
        details: "plotbuyer",
        nav: [
          "Discover Plots",
          "Saved",
          "My Enquiries",
          "My Activity",
          "My Profile",
        ],
      },
      {
        title: "I want to sell multiple resale plots",
        desc: "For businesses and channel partners managing resale plot inventory.",
        role: "Inventory Owner / Inventory Seller",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "inventory",
        nav: [
          "Dashboard",
          "My Inventory",
          "Leads & Enquiries",
          "Inventory Sellers",
          "Team Management",
          "Business Page",
          "Video Management",
          "Ad Management",
        ],
      },
      {
        title: "I want to sell my plot",
        desc: "For direct owners and individual investors with fewer than 5 plots.",
        role: "Retail Seller",
        profiles: ["Individual Property Owner", "Individual Investor"],
        details: "retailPlot",
        nav: ["My Plot", "Enquiries", "Listing Performance", "My Profile"],
      },
    ],
    notes:
      "Inventory Owner is mapped only to Business Owner or Employee profiles. Inventory Seller is mapped to Freelancer. Retail Seller is for direct owners / individual investors with fewer than 5 plots. New plotted developments belong on Plot Layouts.",
  },
  fare: {
    key: "fare",
    tabLabel: "FARE",
    name: "FARE",
    desc: "Finishing Academy for Real Estate · Skill enhancement and training.",
    intro: "What would you like to accomplish on FARE?",
    intents: [
      {
        title: "I want to improve my real estate skills",
        desc: "Learn, practise and build your real estate capabilities.",
        role: "Learner",
        profiles: ["Fresher", "Freelancer", "Employee", "Business Owner"],
        details: "learner",
        nav: [
          "Dashboard",
          "Knowledge Bank",
          "Skill Practice",
          "Functional Skills",
          "Daily Habits",
        ],
      },
      {
        title: "I want to teach real estate skills",
        desc: "Train, mentor and share your expertise.",
        role: "Tutor",
        profiles: ["Freelancer", "Employee", "Business Owner"],
        details: "tutor",
        nav: [
          "Dashboard",
          "My Profile",
          "My Courses",
          "Question Bank",
          "Assessments",
          "Mock Practice",
          "My Learners",
          "Learning Groups",
        ],
      },
      {
        title: "I need training or recruitment services for my organisation",
        desc: "Set up organisational learning and access FARE services.",
        role: "Admin – LMS",
        profiles: ["Employee", "Business Owner"],
        details: "admin",
        nav: [
          "Dashboard",
          "Members",
          "Courses",
          "Question Bank",
          "Assessments",
          "Mock Templates",
          "Daily Habits",
          "Learning Groups",
          "Designations",
          "Reports",
          "Settings",
        ],
      },
    ],
    notes:
      "Team Lead – Learner is assigned by an authorised organisation administrator, not selected in public registration. Admin – LMS requires organisation verification / authorisation. Company learners can join by invitation or self-register subject to company verification.",
  },
  realty: {
    key: "realty",
    tabLabel: "Realty Vids",
    name: "Realty Vids",
    desc: "Video-led property discovery and real estate content platform.",
    intro: "Choose how you want to use Realty Vids.",
    intents: [
      {
        title: "I want to buy a property",
        desc: "Discover properties through videos and related information.",
        role: "Property Buyer",
        profiles: ["Property Buyer – Individual", "Property Buyer – Company"],
        details: "buyer",
        nav: [
          "Discover Videos",
          "Explore Properties",
          "Saved Videos",
          "My Enquiries",
          "My Profile",
        ],
      },
      {
        title: "I want to sell property",
        desc: "For property owners, developers, inventory businesses and channel partners showcasing properties through video.",
        role: "Inventory Owner / Inventory Seller / Retail Seller",
        profiles: [
          "Business Owner",
          "Employee",
          "Freelancer",
          "Individual Property Owner",
          "Individual Investor",
        ],
        details: "realtySeller",
        nav: [
          "Dashboard",
          "My Videos",
          "My Properties",
          "Leads & Enquiries",
          "Video Marketing",
          "Wallet",
          "Performance",
        ],
      },
      {
        title: "I want to post property or real estate market-related videos",
        desc: "For real estate influencers and content creators, including creators who collaborate with property sellers.",
        role: "Real Estate Influencer / Real Estate Content Creator",
        profiles: [
          "Freelancer – Real Estate Influencer",
          "Freelancer – Real Estate Content Creator",
        ],
        details: "creator",
        nav: [
          "Dashboard",
          "My Videos",
          "Collaborations",
          "Seller Partnerships",
          "Performance",
          "Subscription",
        ],
      },
      {
        title:
          "I only want to watch property or real estate market-related videos",
        desc: "Watch property tours, locality updates, market insights and real estate content.",
        role: "Viewer",
        profiles: [
          "Property Buyer – Individual",
          "Property Buyer – Company",
          "Freelancer",
          "Employee",
          "Business Owner",
        ],
        details: "viewer",
        nav: [
          "Home Feed",
          "Discover Videos",
          "Saved Videos",
          "Following",
          "My Profile",
        ],
      },
    ],
    notes:
      "Real Estate Influencer and Real Estate Content Creator are separate roles under the Freelancer profile. Creators may publish their own content or collaborate with sellers. Seller roles remain distinct from creator roles. Subscription and video-promotion wallet models are separate commercial arrangements.",
  },
  cremp: {
    key: "cremp",
    tabLabel: "CREMP",
    name: "CREMP",
    desc: "Commercial Real Estate Marketplace · Commercial properties and franchise opportunities.",
    intro: "Choose what you want to accomplish on CREMP.",
    intents: [
      {
        title: "I want to find a commercial property for sale or lease",
        desc: "Explore commercial properties to buy, invest in, or lease.",
        role: "Commercial Property Buyer / Commercial Property Tenant",
        profiles: [
          "Property Buyer – Individual",
          "Property Buyer – Company",
          "Property Tenant – Individual",
          "Property Tenant – Company",
        ],
        details: "crempBuyer",
        nav: [
          "Discover Properties",
          "Saved Properties",
          "My Enquiries",
          "My Activity",
          "My Profile",
        ],
      },
      {
        title: "I want to sell and lease a commercial property",
        desc: "For commercial property owners, businesses and channel partners managing property inventory.",
        role: "Commercial Inventory Owner / Commercial Inventory Seller",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "crempInventory",
        nav: [
          "Dashboard",
          "My Properties",
          "My Inventory",
          "Leads & Enquiries",
          "Inventory Sellers",
          "Team Management",
          "Business Page",
          "Video Management",
          "Ad Management",
        ],
      },
      {
        title: "I want to explore franchise opportunities",
        desc: "Discover franchise businesses and investment opportunities.",
        role: "Franchisee Investor",
        profiles: ["Investor"],
        details: "franchiseInvestor",
        nav: [
          "Discover Franchise Opportunities",
          "Saved Opportunities",
          "My Enquiries",
          "My Activity",
          "My Profile",
        ],
      },
      {
        title: "I want to list franchise opportunities",
        desc: "For businesses offering franchises and professionals helping franchisors expand.",
        role: "Franchisor / Franchise Consultant",
        profiles: ["Business Owner", "Employee", "Freelancer"],
        details: "franchiseListing",
        nav: [
          "Dashboard",
          "My Franchise Opportunities",
          "Franchise Enquiries",
          "Leads & Enquiries",
          "Business Page",
          "Team Management",
          "Video Management",
          "Ad Management",
        ],
      },
    ],
    notes:
      "Commercial property buyers and tenants share the discovery journey, with their platform roles mapped separately. Commercial property selling follows the Inventory Owner / Inventory Seller structure. Franchise opportunity discovery maps Investor to Franchisee Investor. Franchise listing supports Franchisor and Franchise Consultant roles.",
  },
  n4re: {
    key: "n4re",
    tabLabel: "N4RE",
    name: "N4RE",
    desc: "Professional networking for the real estate ecosystem · Content, Connections & Conversations.",
    intro: "How are you associated with the real estate ecosystem?",
    intents: [
      {
        title: "I am a fresher interested in real estate",
        desc: "Choose your areas of interest and explore content, professionals and opportunities.",
        role: "N4RE Member",
        profiles: ["Fresher"],
        details: "n4reFresher",
        nav: [
          "Pulse",
          "Spotlight",
          "Red Experts",
          "Opportunities",
          "Directory",
          "Video Showcase",
          "Connections",
          "My Profile",
        ],
      },
      {
        title: "I am an employee and want to explore N4RE",
        desc: "Your employer's industry association will determine your industry classification.",
        role: "N4RE Member",
        profiles: ["Employee"],
        details: "n4reEmployee",
        nav: [
          "Pulse",
          "Spotlight",
          "Red Experts",
          "Opportunities",
          "Directory",
          "Video Showcase",
          "Connections",
          "My Profile",
        ],
      },
      {
        title: "I am a freelancer associated with the real estate ecosystem",
        desc: "Select your existing professional role(s), showcase your expertise and connect with businesses.",
        role: "",
        profiles: ["Freelancer"],
        details: "n4reFreelancer",
        nav: [
          "Pulse",
          "Spotlight",
          "Red Experts",
          "Opportunities",
          "Directory",
          "Video Showcase",
          "Connections",
          "My Profile",
        ],
      },
      {
        title:
          "I own or represent a business associated with the real estate ecosystem",
        desc: "Create your business page to showcase your organisation, services and opportunities.",
        role: "N4RE Member",
        profiles: ["Business Owner"],
        details: "n4reBusiness",
        nav: [
          "Pulse",
          "Spotlight",
          "Red Experts",
          "Opportunities",
          "Directory",
          "Video Showcase",
          "Connections",
          "My Profile",
        ],
      },
    ],
    notes:
      "N4RE is a professional networking platform for the real estate ecosystem, centred on Content, Connections and Conversations. Employees have one registration path; industry classification is determined from their employer. Freshers select their areas of interest. Freelancers use the existing multi-role selection and role taxonomy. Business Owners proceed to business page creation. N4RE Member is the default role where no specific role is required.",
  },
  gruhaprep: {
    key: "gruhaprep",
    tabLabel: "Gruhapravesh Prep",
    name: "Gruhapravesh Prep",
    desc: "Connect new homeowners with home service providers.",
    intro: "Choose how you want to participate in Gruhapravesh Prep.",
    intents: [
      {
        title: "I am a homeowner",
        desc: "Discover services and professionals for your new home.",
        role: "Homeowner",
        profiles: ["Homeowner"],
        details: "gppHomeowner",
        nav: [
          "Discover Services",
          "Service Categories",
          "Saved Vendors",
          "My Enquiries",
          "My Activity",
          "My Profile",
        ],
      },
      {
        title: "I am a vendor offering services for new homes",
        desc: "Showcase your services and receive enquiries from new homeowners.",
        role: "Role based on primary business",
        profiles: ["Freelancer", "Business Owner", "Employee"],
        details: "gppVendorShowcase",
        nav: [
          "Dashboard",
          "My Services",
          "Business Page",
          "Leads & Enquiries",
          "Video Showcase",
          "Reviews & Ratings",
        ],
      },
      {
        title: "I am a vendor looking to reach out to new homeowners",
        desc: "Discover potential customers and generate new homeowner leads.",
        role: "Role based on primary business",
        profiles: ["Freelancer", "Business Owner", "Employee"],
        details: "gppVendorOutreach",
        nav: [
          "Dashboard",
          "Discover Homeowners",
          "Lead Opportunities",
          "My Enquiries",
          "Business Page",
          "Video Showcase",
          "Campaigns / Promotions",
        ],
      },
    ],
    notes:
      "Homeowners discover services for their new homes. Vendors select their existing profile and primary business category; the category determines their distinctive Gruhapravesh Prep role. The two vendor intents use the same role mapping, with different workspace capabilities for inbound service enquiries versus proactive homeowner outreach.",
  },
  hireadvisors: {
    key: "hireadvisors",
    tabLabel: "Hire RE Advisors",
    name: "Hire RE Advisors",
    desc: "Discover, connect with and hire real estate advisors.",
    intro: "Choose how you want to participate in Hire RE Advisors.",
    intents: [
      {
        title: "I want to connect with top advisors in real estate",
        desc: "Find verified experts for property decisions, project evaluation, investment guidance and buying assistance.",
        role: "Advisor Seeker",
        profiles: [
          "Property Buyer – Individual",
          "Property Buyer – Company",
          "Individual Investor",
          "Institutional Investor",
        ],
        details: "advisorSeeker",
        nav: [
          "Discover Advisors",
          "Advisor Categories",
          "Saved Advisors",
          "My Enquiries",
          "Discovery Calls",
          "My Profile",
        ],
      },
      {
        title: "I want to offer advisory services",
        desc: "Create your advisor profile and connect with buyers and investors seeking real estate guidance.",
        role: "Role based on advisory category",
        profiles: ["Freelancer", "Employee", "Business Owner"],
        details: "advisorProvider",
        nav: [
          "Advisor Dashboard",
          "My Advisor Profile",
          "Enquiries & Leads",
          "Discovery Calls",
          "Availability & Booking",
          "Reviews & Ratings",
          "Performance",
        ],
      },
    ],
    notes:
      "Hire RE Advisors connects property buyers and investors with verified real estate advisors. The seeker journey supports advisor discovery and discovery calls. Advisors select a primary advisory category; this determines their distinctive platform role. Categories include Residential, Commercial, Plot, Investment, NRI, Luxury, Rental, Home Loan, Legal and Vastu advisory.",
  },
};

export const N4RE_FREELANCER_ROLES: string[] = [
  "Real Estate Freelancer",
  "Interior Designer",
  "Loan Consultant",
  "Gruha Prep Vendor",
  "Tutor",
  "Franchise Consultant",
  "Influencer",
  "Content Creator",
  "Architect",
];

export function profileFor(selected: string): string {
  return selected.startsWith("Freelancer –") ? "Freelancer" : selected;
}

export function roleFor(
  platform: PlatformKey,
  selectedProfile: string,
  intent: PlatformIntent,
): string {
  if (platform === "hireadvisors") {
    return intent.details === "advisorSeeker"
      ? "Advisor Seeker"
      : "Mapped from advisory category";
  }
  if (platform === "gruhaprep") {
    return intent.details === "gppHomeowner"
      ? "Homeowner"
      : "Mapped from primary business";
  }
  if (platform === "cremp") {
    if (intent.details === "crempBuyer") {
      return selectedProfile.includes("Tenant")
        ? "Commercial Property Tenant"
        : "Commercial Property Buyer";
    }
    if (intent.details === "crempInventory") {
      return selectedProfile === "Freelancer"
        ? "Commercial Inventory Seller"
        : "Commercial Inventory Owner";
    }
    if (intent.details === "franchiseInvestor") {
      return "Franchisee Investor";
    }
    if (intent.details === "franchiseListing") {
      return selectedProfile === "Business Owner"
        ? "Franchisor"
        : "Franchise Consultant";
    }
  }
  if (platform === "realty") {
    if (intent.details === "realtySeller") {
      if (selectedProfile === "Freelancer") return "Inventory Seller";
      if (
        selectedProfile === "Individual Property Owner" ||
        selectedProfile === "Individual Investor"
      ) {
        return "Retail Seller";
      }
      return "Inventory Owner";
    }
    if (intent.details === "creator") {
      return selectedProfile.includes("Influencer")
        ? "Real Estate Influencer"
        : "Real Estate Content Creator";
    }
    return intent.role;
  }
  if (platform === "gully" || platform === "preoh" || platform === "resale") {
    if (intent.details === "buyer") return "Property Buyer";
    if (intent.details === "inventory") {
      return selectedProfile === "Freelancer"
        ? "Inventory Seller"
        : "Inventory Owner";
    }
    return "Retail Seller";
  }
  if (platform === "layouts") {
    if (intent.details === "plotbuyer") {
      return selectedProfile.includes("Investor")
        ? "Property Investor"
        : "Property Buyer";
    }
    return selectedProfile === "Freelancer"
      ? "Inventory Seller"
      : "Inventory Owner";
  }
  return intent.role;
}

export function profileNote(
  platform: PlatformKey,
  intent: PlatformIntent,
): string {
  if (platform === "hireadvisors" && intent.details === "advisorSeeker") {
    return "Profile-to-role reference: Property Buyer / Investor profiles → Advisor Seeker.";
  }
  if (platform === "hireadvisors" && intent.details === "advisorProvider") {
    return "Select your existing profile. Your primary advisory category determines your distinctive Hire RE Advisors role. Freelancer, Employee and Business Owner can offer advisory services.";
  }
  if (platform === "gruhaprep" && intent.details === "gppHomeowner") {
    return "Profile-to-role reference: Homeowner → Homeowner.";
  }
  if (
    platform === "gruhaprep" &&
    (intent.details === "gppVendorShowcase" ||
      intent.details === "gppVendorOutreach")
  ) {
    return "Select your existing profile. Your primary business category in the next step will determine your specific Gruhapravesh Prep role. Both vendor intents use the same role mapping; only the workspace capabilities differ.";
  }
  if (platform === "cremp" && intent.details === "crempBuyer") {
    return "Profile-to-role reference: Property Buyer – Individual / Company → Commercial Property Buyer; Property Tenant – Individual / Company → Commercial Property Tenant.";
  }
  if (platform === "cremp" && intent.details === "crempInventory") {
    return "Profile-to-role reference: Business Owner / Employee → Commercial Inventory Owner; Freelancer → Commercial Inventory Seller. This follows the Gully inventory-owner / inventory-seller structure.";
  }
  if (platform === "cremp" && intent.details === "franchiseInvestor") {
    return "Profile-to-role reference: Investor → Franchisee Investor.";
  }
  if (platform === "cremp" && intent.details === "franchiseListing") {
    return "Suggested mapping: Business Owner → Franchisor; Employee / Freelancer → Franchise Consultant.";
  }
  if (platform === "realty" && intent.details === "realtySeller") {
    return "Profile-to-role reference: Business Owner / Employee → Inventory Owner; Freelancer → Inventory Seller; Individual Property Owner / Individual Investor → Retail Seller.";
  }
  if (platform === "realty" && intent.details === "creator") {
    return "Both options use the Freelancer profile. Select Real Estate Influencer or Real Estate Content Creator as the platform role. Content creators may collaborate with sellers without becoming sellers or inventory owners.";
  }
  if (platform === "realty" && intent.details === "viewer") {
    return "Viewer access is for watching property and real estate market-related videos. A user may also have a separate buyer or professional role.";
  }
  if (intent.details === "inventory") {
    return "Profile-to-role reference: Business Owner / Employee → Inventory Owner; Freelancer → Inventory Seller. Employees must be associated with and authorised by the business.";
  }
  if (intent.details === "retail" || intent.details === "retailPlot") {
    return "Profile-to-role reference: Individual Property Owner / Individual Investor → Retail Seller. Intended for fewer than 5 units.";
  }
  if (platform === "fare" && intent.details === "admin") {
    return "Admin – LMS access is subject to organisation verification and authority. Selecting this option does not itself grant admin permissions.";
  }
  if (platform === "fare" && intent.details === "learner") {
    return "Profile-to-role reference: Fresher / Freelancer / Employee / Business Owner → Learner.";
  }
  if (platform === "fare" && intent.details === "tutor") {
    return "Profile-to-role reference: Freelancer / Employee / Business Owner → Tutor.";
  }
  return "Profile and role are separate master records. The role shown is the suggested platform role for the selected profile.";
}

const simpleOpts = (items: string[]) =>
  items.map((label, idx) => ({ value: idx === 0 ? "" : label, label }));

const fixedOpts = (items: string[]) =>
  items.map((label) => ({ value: label, label }));

const N4RE_DOMAINS = [
  "Select domain",
  "RE - Inventory Owners",
  "RE - Inventory Distributors",
  "Interiors & Furnishing",
  "Inspect & Protect",
  "Software Services",
  "Digital Marketing",
  "Real Estate Portals",
  "Offline Advertising / OOH",
  "Photo & Video Services",
  "Branding & Design",
  "Print Services",
  "Banking & Finance",
  "Legal & Documentation",
  "Relocation & Logistics",
  "Gifting Vendors",
  "Training & Education",
  "Events & Activation",
  "RE - Project Development Services",
  "Property Management",
];

export function getSetupFields(
  kind: SetupKind,
  profile: string,
): SetupFieldConfig[] {
  if (kind === "advisorSeeker") {
    return [
      {
        id: "advisorGuidance",
        label: "What guidance are you looking for?",
        kind: "select",
        options: simpleOpts([
          "Select advisory requirement",
          "Buying a residential property",
          "Commercial property decision",
          "Plot / land purchase",
          "Real estate investment",
          "NRI property guidance",
          "Rental property guidance",
          "Home loan guidance",
          "Legal guidance",
          "Vastu guidance",
        ]),
      },
      {
        id: "advisorLocations",
        label: "Preferred location(s)",
        kind: "input",
        placeholder: "e.g. Hyderabad, Kokapet, Narsingi",
      },
      {
        id: "advisorBrief",
        label: "Briefly describe what you need help with",
        kind: "input",
        placeholder: "Share your property or investment requirement",
      },
    ];
  }

  if (kind === "advisorProvider") {
    const identity: SetupFieldConfig[] =
      profile === "Business Owner"
        ? [
            {
              id: "advisorBusinessName",
              label: "Business / advisory firm name",
              kind: "input",
              placeholder: "Enter business or firm name",
              required: true,
            },
            {
              id: "advisorDesignation",
              label: "Your designation",
              kind: "select",
              options: simpleOpts([
                "Select designation",
                "Owner / Founder",
                "Director",
                "Partner",
                "Principal Advisor",
              ]),
            },
          ]
        : profile === "Employee"
          ? [
              {
                id: "advisorEmployerName",
                label: "Employer / advisory firm name",
                kind: "input",
                placeholder: "Enter employer name",
                required: true,
              },
              {
                id: "advisorDesignation",
                label: "Your designation",
                kind: "select",
                options: simpleOpts([
                  "Select designation",
                  "Advisor",
                  "Senior Advisor",
                  "Consultant",
                  "Team Lead",
                  "Other",
                ]),
              },
            ]
          : [
              {
                id: "advisorProfessionalName",
                label: "Professional name",
                kind: "input",
                placeholder: "Enter your name or practice name",
                required: true,
              },
            ];

    return [
      ...identity,
      {
        id: "advisorCategory",
        label: "Primary advisory category",
        kind: "select",
        required: true,
        updatesRole: true,
        options: [
          { value: "", label: "Select primary advisory category" },
          { value: "Residential Advisor", label: "Residential" },
          { value: "Commercial Advisor", label: "Commercial" },
          { value: "Plot Advisor", label: "Plot" },
          { value: "Investment Advisor", label: "Investment" },
          { value: "NRI Advisor", label: "NRI" },
          { value: "Luxury Advisor", label: "Luxury" },
          { value: "Rental Advisor", label: "Rental" },
          { value: "Home Loan Advisor", label: "Home Loan" },
          { value: "Legal Advisor", label: "Legal" },
          { value: "Vastu Advisor", label: "Vastu" },
        ],
      },
      {
        id: "advisorSpecialisation",
        label: "Specialisation / expertise",
        kind: "input",
        placeholder: "Describe your advisory expertise",
      },
      {
        id: "advisorLocations",
        label: "Locations served",
        kind: "input",
        placeholder: "Enter cities / areas you serve",
      },
      {
        id: "advisorMode",
        label: "Consultation mode",
        kind: "select",
        options: simpleOpts(["Select mode", "Online", "In-person", "Both"]),
      },
      {
        id: "advisorYears",
        label: "Years of experience",
        kind: "input",
        inputType: "number",
        placeholder: "e.g. 8 years",
      },
    ];
  }

  if (kind === "gppHomeowner") {
    return [
      {
        id: "gppPropertyType",
        label: "Property type",
        kind: "select",
        options: simpleOpts([
          "Select property type",
          "Apartment",
          "Villa",
          "Independent House",
        ]),
      },
      {
        id: "gppLocation",
        label: "Property location",
        kind: "input",
        placeholder: "Enter locality / project name",
      },
      {
        id: "gppPossession",
        label: "Possession status",
        kind: "select",
        options: simpleOpts([
          "Select status",
          "Yet to receive possession",
          "Possession received",
          "Already occupied",
        ]),
      },
      {
        id: "gppServices",
        label: "Services required (optional)",
        kind: "select",
        options: simpleOpts([
          "Select service",
          "Interior & Design",
          "Furniture & Modular",
          "Painting & Wall Solutions",
          "Home Cleaning",
          "Pest & Waterproofing",
          "Property Inspection",
          "Relocation & Logistics",
          "Other",
        ]),
      },
    ];
  }

  if (kind === "gppVendorShowcase" || kind === "gppVendorOutreach") {
    const base: SetupFieldConfig[] =
      profile === "Business Owner"
        ? [
            {
              id: "gppBusinessNote",
              label: "",
              kind: "note",
              noteText:
                "Create your Gruhapravesh Prep Business Page to showcase your organisation and services.",
            },
            {
              id: "gppBusinessName",
              label: "Business / vendor name",
              kind: "input",
              placeholder: "Enter business name",
              required: true,
            },
            {
              id: "gppBusinessLocation",
              label: "Business location",
              kind: "input",
              placeholder: "City / operating locations",
            },
            {
              id: "gppWebsite",
              label: "Website / business profile (optional)",
              kind: "input",
              placeholder: "Paste website link",
            },
          ]
        : profile === "Employee"
          ? [
              {
                id: "gppEmployerName",
                label: "Employer / business name",
                kind: "input",
                placeholder: "Enter your employer's business name",
                required: true,
              },
              {
                id: "gppDesignation",
                label: "Your designation",
                kind: "input",
                placeholder: "e.g. Service Manager, Operations Executive",
              },
            ]
          : [
              {
                id: "gppVendorName",
                label: "Professional / vendor name",
                kind: "input",
                placeholder: "Enter your professional name",
                required: true,
              },
            ];

    const fields: SetupFieldConfig[] = [
      ...base,
      {
        id: "gppCategory",
        label: "Primary business category",
        kind: "select",
        required: true,
        updatesRole: true,
        options: [
          { value: "", label: "Select primary business category" },
          { value: "Interior Designer", label: "Interior & Design" },
          {
            value: "Furniture & Modular Solutions Provider",
            label: "Furniture & Modular",
          },
          {
            value: "Painting Solutions Provider",
            label: "Painting & Wall Solutions",
          },
          { value: "Home Decor Specialist", label: "Home Decor & Styling" },
          {
            value: "Home Finishing Specialist",
            label: "Finishing & Minor Works",
          },
          {
            value: "Pest & Waterproofing Specialist",
            label: "Pest & Dampness Solutions",
          },
          { value: "Property Inspection Specialist", label: "Audit & Inspection" },
          { value: "Packers & Movers", label: "Relocation & Logistics" },
          { value: "Gifting Provider", label: "Gifting" },
          {
            value: "Property Management Consultant",
            label: "Property Management",
          },
        ],
      },
      {
        id: "gppSpecialisation",
        label: "Specialisation / services offered",
        kind: "input",
        placeholder: "Describe your services and specialisation",
      },
      {
        id: "gppServiceLocations",
        label: "Service locations",
        kind: "input",
        placeholder: "e.g. Hyderabad, Telangana",
      },
    ];

    if (kind === "gppVendorOutreach") {
      fields.push({
        id: "gppTargetSegment",
        label: "Target homeowner segment",
        kind: "select",
        options: simpleOpts([
          "Select segment",
          "Newly booked homes",
          "Homes awaiting possession",
          "Recently handed-over homes",
          "Newly occupied homes",
          "All new homeowners",
        ]),
      });
    }
    return fields;
  }

  if (kind === "n4reFresher") {
    return [
      {
        id: "n4reInterestArea",
        label: "Areas of real estate interest",
        kind: "select",
        options: simpleOpts([
          "Select interest",
          "Residential Real Estate",
          "Commercial Real Estate",
          "Open Plots & Land",
          "Real Estate Investment",
          "Real Estate Marketing",
          "Real Estate Technology",
        ]),
      },
      {
        id: "n4reExplore",
        label: "What would you like to explore?",
        kind: "select",
        options: simpleOpts([
          "Select interest",
          "Industry content & insights",
          "Professional networking",
          "Career opportunities",
          "Learning & mentorship",
          "Business opportunities",
        ]),
      },
    ];
  }

  if (kind === "n4reEmployee") {
    return [
      {
        id: "n4reEmployerName",
        label: "Employer / company name",
        kind: "input",
        placeholder: "Enter your employer's name",
        required: true,
      },
      {
        id: "n4reDesignation",
        label: "Your designation",
        kind: "input",
        placeholder: "e.g. Sales Manager, Marketing Executive",
      },
      {
        id: "n4reFunctionalArea",
        label: "Functional area (optional)",
        kind: "input",
        placeholder: "e.g. Sales, Marketing, Finance",
      },
    ];
  }

  if (kind === "n4reFreelancer") {
    return [
      {
        id: "n4reDisplayName",
        label: "Professional / display name",
        kind: "input",
        placeholder: "Enter your professional name",
      },
      {
        id: "n4reServiceDomain",
        label: "Primary service domain",
        kind: "select",
        options: simpleOpts(N4RE_DOMAINS),
      },
      {
        id: "n4reSpecialisation",
        label: "Specialisation / services offered",
        kind: "input",
        placeholder: "Enter your key services or specialisation",
      },
      {
        id: "n4reLocations",
        label: "Service locations",
        kind: "input",
        placeholder: "e.g. Hyderabad, Telangana",
      },
      {
        id: "n4rePortfolio",
        label: "Professional profile / portfolio (optional)",
        kind: "input",
        placeholder: "Paste website or social profile link",
      },
    ];
  }

  if (kind === "n4reBusiness") {
    return [
      {
        id: "n4reBusinessNote",
        label: "",
        kind: "note",
        noteText:
          "Create your N4RE Business Page to introduce your organisation and showcase what it offers.",
      },
      {
        id: "n4reBusinessName",
        label: "Business / organisation name",
        kind: "input",
        placeholder: "Enter registered or operating name",
        required: true,
      },
      {
        id: "n4reBusinessDomain",
        label: "Primary business domain",
        kind: "select",
        options: simpleOpts(N4RE_DOMAINS),
      },
      {
        id: "n4reProducts",
        label: "Products / services offered",
        kind: "input",
        placeholder: "Briefly describe your services",
      },
      {
        id: "n4reBusinessLocation",
        label: "Business location",
        kind: "input",
        placeholder: "City / operating locations",
      },
      {
        id: "n4reBusinessWebsite",
        label: "Website / business profile (optional)",
        kind: "input",
        placeholder: "Paste website link",
      },
    ];
  }

  if (kind === "crempBuyer") {
    return [
      {
        id: "crempGoal",
        label: "I am looking to",
        kind: "select",
        options: simpleOpts([
          "Select requirement",
          "Buy",
          "Lease / Rent",
          "Either buy or lease",
        ]),
      },
      {
        id: "crempType",
        label: "Commercial property type",
        kind: "select",
        options: simpleOpts([
          "Select property type",
          "Office Space",
          "Retail Space / Shop",
          "Showroom",
          "Warehouse / Industrial",
          "Co-working Space",
          "Land / Commercial Plot",
          "Other",
        ]),
      },
      {
        id: "crempLocations",
        label: "Preferred location(s)",
        kind: "input",
        placeholder: "e.g. Financial District, HITEC City",
      },
      {
        id: "crempBudget",
        label: "Budget / rental range",
        kind: "select",
        options: simpleOpts([
          "Select range",
          "Below ₹50,000 per month",
          "₹50,000 – ₹1 lakh per month",
          "₹1–5 lakh per month",
          "₹50 lakh – ₹1 crore",
          "₹1–5 crore",
          "Above ₹5 crore",
        ]),
      },
    ];
  }

  if (kind === "crempInventory") {
    return [
      {
        id: "businessName",
        label: "Company / business name",
        kind: "input",
        placeholder: "Enter registered or operating name",
        required: true,
      },
      {
        id: "crempDesignation",
        label: "Your designation",
        kind: "select",
        options: simpleOpts([
          "Select designation",
          "Owner / Founder",
          "Director",
          "Employee",
          "Commercial Broker / Channel Partner",
        ]),
      },
      {
        id: "crempCategory",
        label: "Your business category",
        kind: "select",
        options: simpleOpts([
          "Select category",
          "Commercial Property Owner",
          "Builder / Developer",
          "Commercial Brokerage",
          "Property Management Company",
        ]),
      },
      {
        id: "crempAuth",
        label: "Company association / authorisation",
        kind: "input",
        placeholder: "Enter company contact or authorisation reference",
      },
    ];
  }

  if (kind === "franchiseInvestor") {
    return [
      {
        id: "franchiseSector",
        label: "Preferred franchise sectors",
        kind: "select",
        options: simpleOpts([
          "Select sector",
          "Food & Beverage",
          "Retail",
          "Education",
          "Healthcare",
          "Fitness & Wellness",
          "Services",
          "Other",
        ]),
      },
      {
        id: "franchiseBudget",
        label: "Preferred investment range",
        kind: "input",
        placeholder: "Enter approximate investment budget",
      },
      {
        id: "franchiseLocations",
        label: "Preferred location(s)",
        kind: "input",
        placeholder: "Enter city / preferred areas",
      },
    ];
  }

  if (kind === "franchiseListing") {
    return [
      {
        id: "businessName",
        label: "Company / brand name",
        kind: "input",
        placeholder: "Enter brand or organisation name",
        required: true,
      },
      {
        id: "franchiseDesignation",
        label: "Your designation",
        kind: "select",
        options: simpleOpts([
          "Select designation",
          "Owner / Founder",
          "Director",
          "Employee",
          "Independent Consultant",
        ]),
      },
      {
        id: "franchiseEngagement",
        label: "Your engagement role",
        kind: "select",
        options: simpleOpts([
          "Select role",
          "Franchisor",
          "Franchise Consultant",
        ]),
      },
      {
        id: "franchiseStage",
        label: "Franchise expansion stage",
        kind: "select",
        options: simpleOpts([
          "Select stage",
          "Planning to franchise",
          "Currently offering franchises",
          "Expanding existing franchise network",
        ]),
      },
    ];
  }

  if (kind === "buyer") {
    return [
      {
        id: "buyerLocations",
        label: "Preferred location(s)",
        kind: "input",
        placeholder: "e.g. Kokapet, Narsingi",
      },
      {
        id: "buyerType",
        label: "Property type",
        kind: "select",
        options: simpleOpts([
          "Select property type",
          "Apartment",
          "Villa",
          "Independent house",
        ]),
      },
      {
        id: "buyerBudget",
        label: "Budget range",
        kind: "select",
        options: simpleOpts([
          "Select budget",
          "Below ₹50 lakh",
          "₹50 lakh – ₹1 crore",
          "₹1–2 crore",
          "₹2–5 crore",
          "Above ₹5 crore",
        ]),
      },
    ];
  }

  if (kind === "realtySeller") {
    return [
      {
        id: "realtySellerName",
        label: "Company / business or property owner name",
        kind: "input",
        placeholder: "Enter name",
      },
      {
        id: "realtyShowcase",
        label: "What do you want to showcase?",
        kind: "select",
        options: simpleOpts([
          "Select type",
          "New projects / inventory",
          "Resale properties",
          "My own property",
        ]),
      },
      {
        id: "realtyCompany",
        label: "Company association (if applicable)",
        kind: "input",
        placeholder: "Enter company name",
      },
    ];
  }

  if (kind === "creator") {
    return [
      {
        id: "creatorFocus",
        label: "Primary content focus",
        kind: "select",
        options: simpleOpts([
          "Select focus",
          "Property tours",
          "Real estate market updates",
          "Locality / area content",
          "Real estate education",
          "Industry news & insights",
        ]),
      },
      {
        id: "creatorApproach",
        label: "Content publishing approach",
        kind: "select",
        options: simpleOpts([
          "Select approach",
          "My own content",
          "In collaboration with sellers",
          "Both",
        ]),
      },
      {
        id: "creatorSocial",
        label: "Instagram / YouTube profile (optional)",
        kind: "input",
        placeholder: "Paste profile link",
      },
    ];
  }

  if (kind === "viewer") {
    return [
      {
        id: "viewerInterests",
        label: "Content interests",
        kind: "select",
        options: simpleOpts([
          "Select interest",
          "Property tours",
          "Locality videos",
          "Market updates",
          "Real estate education",
          "Industry news & insights",
        ]),
      },
      {
        id: "viewerLocations",
        label: "Preferred locations (optional)",
        kind: "input",
        placeholder: "e.g. Hyderabad, Kokapet, Narsingi",
      },
    ];
  }

  if (kind === "inventory") {
    return [
      {
        id: "businessName",
        label: "Company / business name",
        kind: "input",
        placeholder: "Enter registered or operating name",
        required: true,
      },
      {
        id: "inventoryDesignation",
        label: "Your designation",
        kind: "select",
        options: simpleOpts([
          "Select designation",
          "Owner / Founder",
          "Director",
          "Employee",
          "Sales / Channel Partner",
        ]),
      },
      {
        id: "inventoryCategory",
        label: "Your business category",
        kind: "select",
        options: simpleOpts([
          "Select category",
          "Builder / Developer",
          "Channel Partner",
          "Real Estate Agency",
          "Plot Layout Developer",
          "Resale Inventory Business",
        ]),
      },
      {
        id: "inventoryAuth",
        label: "Company association / authorisation",
        kind: "input",
        placeholder: "Enter company contact or authorisation reference",
      },
    ];
  }

  if (kind === "retail") {
    return [
      {
        id: "retailType",
        label: "Property type",
        kind: "select",
        options: simpleOpts([
          "Select property type",
          "Apartment",
          "Villa",
          "Independent house",
        ]),
      },
      {
        id: "retailLocation",
        label: "Property location",
        kind: "input",
        placeholder: "Enter locality / project name",
      },
      {
        id: "retailUnits",
        label: "Number of units to sell",
        kind: "select",
        options: fixedOpts(["1 unit", "2 units", "3 units", "4 units"]),
      },
    ];
  }

  if (kind === "retailPlot") {
    return [
      {
        id: "retailPlotLocation",
        label: "Plot location",
        kind: "input",
        placeholder: "Enter layout / locality",
      },
      {
        id: "retailPlotDimensions",
        label: "Plot dimensions",
        kind: "input",
        placeholder: "e.g. 200 sq. yards",
      },
      {
        id: "retailPlotCount",
        label: "Number of plots to sell",
        kind: "select",
        options: fixedOpts(["1 plot", "2 plots", "3 plots", "4 plots"]),
      },
    ];
  }

  if (kind === "plotbuyer") {
    return [
      {
        id: "plotBuyerLocations",
        label: "Preferred location(s)",
        kind: "input",
        placeholder: "Enter preferred areas",
      },
      {
        id: "plotBuyerSize",
        label: "Plot size",
        kind: "select",
        options: simpleOpts([
          "Select plot size",
          "Below 150 sq. yards",
          "150–200 sq. yards",
          "200–300 sq. yards",
          "Above 300 sq. yards",
        ]),
      },
      {
        id: "plotBuyerBudget",
        label: "Budget range",
        kind: "select",
        options: simpleOpts([
          "Select budget",
          "Below ₹25 lakh",
          "₹25–50 lakh",
          "₹50 lakh – ₹1 crore",
          "Above ₹1 crore",
        ]),
      },
    ];
  }

  if (kind === "learner") {
    return [
      {
        id: "learnerExperience",
        label: "Real estate experience",
        kind: "select",
        options: simpleOpts([
          "Select experience",
          "New to real estate",
          "Less than 1 year",
          "1–3 years",
          "3–5 years",
          "5+ years",
        ]),
      },
      {
        id: "learnerInterest",
        label: "Learning interest",
        kind: "select",
        options: simpleOpts([
          "Select interest",
          "Sales & Marketing",
          "Open Plots",
          "Residential Real Estate",
          "Commercial Real Estate",
          "Leadership & Team Management",
          "Real Estate Investment",
        ]),
      },
      {
        id: "learnerCompany",
        label: "Company association (optional)",
        kind: "input",
        placeholder: "Company name, if applicable",
      },
    ];
  }

  if (kind === "tutor") {
    return [
      {
        id: "tutorExpertise",
        label: "Areas of expertise",
        kind: "select",
        options: simpleOpts([
          "Select expertise",
          "Real Estate Fundamentals",
          "Sales & Customer Handling",
          "Leadership & Team Management",
          "Digital Marketing",
          "AI & Automation",
          "Real Estate Investment",
        ]),
      },
      {
        id: "tutorDelivery",
        label: "Training delivery",
        kind: "select",
        options: simpleOpts(["Select format", "Online", "Offline", "Blended"]),
      },
      {
        id: "tutorServices",
        label: "Services offered",
        kind: "select",
        options: simpleOpts([
          "Select service",
          "Corporate training",
          "Live sessions",
          "Mock sessions",
          "Mentoring",
          "Pre-recorded courses",
        ]),
      },
      {
        id: "tutorCompany",
        label: "Company association (optional)",
        kind: "input",
        placeholder: "Company name, if applicable",
      },
    ];
  }

  if (kind === "admin") {
    return [
      {
        id: "orgName",
        label: "Organisation name",
        kind: "input",
        placeholder: "Enter company / organisation name",
        required: true,
      },
      {
        id: "adminDesignation",
        label: "Your designation",
        kind: "select",
        options: simpleOpts([
          "Select designation",
          "Owner / Founder",
          "Director",
          "HR / L&D Manager",
          "Sales / Training Head",
          "Authorised Representative",
        ]),
      },
      {
        id: "adminServices",
        label: "Services required",
        kind: "select",
        options: simpleOpts([
          "Select requirement",
          "LMS for employees",
          "Training programmes",
          "Trainer engagement",
          "Mock sessions and skill assessments",
          "Recruitment and placement services",
          "Multiple services",
        ]),
      },
    ];
  }

  return [];
}

export function validateSetupStep(
  platform: PlatformKey,
  intent: PlatformIntent,
  profile: string,
  values: Record<string, string>,
): string | null {
  const get = (id: string) => (values[id] ?? "").trim();

  if (platform === "hireadvisors" && intent.details === "advisorProvider") {
    const nameId =
      profile === "Business Owner"
        ? "advisorBusinessName"
        : profile === "Employee"
          ? "advisorEmployerName"
          : "advisorProfessionalName";
    if (!get(nameId)) {
      return "Enter your professional or organisation name.";
    }
    if (!get("advisorCategory")) {
      return "Select your primary advisory category.";
    }
  }

  if (
    platform === "gruhaprep" &&
    (intent.details === "gppVendorShowcase" ||
      intent.details === "gppVendorOutreach")
  ) {
    if (profile === "Business Owner" && !get("gppBusinessName")) {
      return "Enter your business / vendor name.";
    }
    if (profile === "Employee" && !get("gppEmployerName")) {
      return "Enter your employer / business name.";
    }
    if (profile === "Freelancer" && !get("gppVendorName")) {
      return "Enter your professional / vendor name.";
    }
    if (!get("gppCategory")) {
      return "Select your primary business category.";
    }
  }

  if (
    (intent.details === "inventory" ||
      intent.details === "crempInventory" ||
      intent.details === "franchiseListing") &&
    !get("businessName")
  ) {
    return "Enter your company / business name.";
  }

  if (intent.details === "admin" && !get("orgName")) {
    return "Enter your organisation name.";
  }

  if (intent.details === "n4reBusiness" && !get("n4reBusinessName")) {
    return "Enter your business / organisation name.";
  }

  if (intent.details === "n4reEmployee" && !get("n4reEmployerName")) {
    return "Enter your employer / company name.";
  }

  return null;
}
