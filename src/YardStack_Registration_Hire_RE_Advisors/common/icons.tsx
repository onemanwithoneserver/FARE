import type { SvgIconComponent } from "@mui/icons-material";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import CorporateFareRoundedIcon from "@mui/icons-material/CorporateFareRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import DesignServicesRoundedIcon from "@mui/icons-material/DesignServicesRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import HandshakeRoundedIcon from "@mui/icons-material/HandshakeRounded";
import HolidayVillageRoundedIcon from "@mui/icons-material/HolidayVillageRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import HubRoundedIcon from "@mui/icons-material/HubRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import LandscapeRoundedIcon from "@mui/icons-material/LandscapeRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import MapsHomeWorkRoundedIcon from "@mui/icons-material/MapsHomeWorkRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import RealEstateAgentRoundedIcon from "@mui/icons-material/RealEstateAgentRounded";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";
import ReviewsRoundedIcon from "@mui/icons-material/ReviewsRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import SellRoundedIcon from "@mui/icons-material/SellRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import SmartDisplayRoundedIcon from "@mui/icons-material/SmartDisplayRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import VideoLibraryRoundedIcon from "@mui/icons-material/VideoLibraryRounded";
import VillaRoundedIcon from "@mui/icons-material/VillaRounded";
import WorkHistoryRoundedIcon from "@mui/icons-material/WorkHistoryRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import type { PlatformKey, SetupKind } from "./types";

const TONES = {
  gold: {
    from: "#F7E096",
    mid: "#D5AA45",
    to: "#A97818",
    glow: "rgba(201,154,46,0.52)",
  },
  navy: {
    from: "#3B66B3",
    mid: "#173773",
    to: "#091834",
    glow: "rgba(11,29,58,0.48)",
  },
  indigo: {
    from: "#A5A8FF",
    mid: "#6366F1",
    to: "#3730A3",
    glow: "rgba(79,70,229,0.48)",
  },
  emerald: {
    from: "#6EE7B7",
    mid: "#10B981",
    to: "#047857",
    glow: "rgba(5,150,105,0.46)",
  },
  cyan: {
    from: "#7DD3FC",
    mid: "#0EA5E9",
    to: "#0369A1",
    glow: "rgba(14,165,233,0.46)",
  },
  violet: {
    from: "#D8B4FE",
    mid: "#8B5CF6",
    to: "#5B21B6",
    glow: "rgba(124,58,237,0.46)",
  },
  amber: {
    from: "#FDBA74",
    mid: "#F59E0B",
    to: "#B45309",
    glow: "rgba(217,119,6,0.46)",
  },
} as const;

export type Icon3DTone = keyof typeof TONES;

export function Icon3D({
  icon: Icon,
  tone = "gold",
  size = 56,
  round = false,
}: {
  icon: SvgIconComponent;
  tone?: Icon3DTone;
  size?: number;
  round?: boolean;
}) {
  const t = TONES[tone];
  const shape = round ? "rounded-full" : "rounded-[4px]";
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden ${shape}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${t.from} 0%, ${t.mid} 52%, ${t.to} 100%)`,
        boxShadow: `0 ${Math.round(size * 0.28)}px ${Math.round(size * 0.52)}px -${Math.round(size * 0.2)}px ${t.glow}, inset 0 1.5px 0 rgba(255,255,255,0.55), inset 0 -${Math.round(size * 0.1)}px ${Math.round(size * 0.2)}px rgba(0,0,0,0.22)`,
      }}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-[10%] top-[6%] h-[42%] ${shape} bg-gradient-to-b from-white/45 to-white/0 pointer-events-none`}
      />
      <Icon
        sx={{ fontSize: Math.round(size * 0.5) }}
        className="relative text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.28)]"
      />
    </span>
  );
}

export function PlatformIcon({
  platform,
  size = 15,
}: {
  platform: PlatformKey;
  size?: number;
}) {
  switch (platform) {
    case "gully":
      return <ApartmentRoundedIcon sx={{ fontSize: size }} />;
    case "preoh":
      return <HomeWorkRoundedIcon sx={{ fontSize: size }} />;
    case "layouts":
      return <MapRoundedIcon sx={{ fontSize: size }} />;
    case "resale":
      return <LandscapeRoundedIcon sx={{ fontSize: size }} />;
    case "fare":
      return <SchoolRoundedIcon sx={{ fontSize: size }} />;
    case "realty":
      return <PlayCircleOutlineRoundedIcon sx={{ fontSize: size }} />;
    case "cremp":
      return <StorefrontRoundedIcon sx={{ fontSize: size }} />;
    case "n4re":
      return <HubRoundedIcon sx={{ fontSize: size }} />;
    case "gruhaprep":
      return <CottageRoundedIcon sx={{ fontSize: size }} />;
    case "hireadvisors":
      return <HandshakeRoundedIcon sx={{ fontSize: size }} />;
    default:
      return <LayersRoundedIcon sx={{ fontSize: size }} />;
  }
}

const INTENT_ICON_MAP: Record<SetupKind, SvgIconComponent> = {
  buyer: HomeRoundedIcon,
  gppHomeowner: VillaRoundedIcon,
  inventory: ApartmentRoundedIcon,
  crempInventory: LocationCityRoundedIcon,
  retail: SellRoundedIcon,
  retailPlot: LandscapeRoundedIcon,
  plotbuyer: MapRoundedIcon,
  learner: SchoolRoundedIcon,
  n4reFresher: SchoolRoundedIcon,
  tutor: RecordVoiceOverRoundedIcon,
  admin: CorporateFareRoundedIcon,
  n4reBusiness: LocationCityRoundedIcon,
  realtySeller: VideocamRoundedIcon,
  creator: HomeWorkRoundedIcon,
  viewer: SmartDisplayRoundedIcon,
  crempBuyer: CorporateFareRoundedIcon,
  n4reEmployee: ApartmentRoundedIcon,
  franchiseInvestor: StorefrontRoundedIcon,
  franchiseListing: StorefrontRoundedIcon,
  gppVendorShowcase: HolidayVillageRoundedIcon,
  gppVendorOutreach: MapsHomeWorkRoundedIcon,
  n4reFreelancer: RealEstateAgentRoundedIcon,
  advisorSeeker: RealEstateAgentRoundedIcon,
  advisorProvider: HomeWorkRoundedIcon,
};

export function IntentIcon3D({
  details,
  tone = "navy",
  size = 44,
}: {
  details: SetupKind;
  tone?: Icon3DTone;
  size?: number;
}) {
  return <Icon3D icon={INTENT_ICON_MAP[details] ?? LayersRoundedIcon} tone={tone} size={size} />;
}

function resolveProfileIcon(label: string): SvgIconComponent {
  const lower = label.toLowerCase();
  if (lower.includes("company") || lower.includes("business") || lower.includes("institutional")) {
    return LocationCityRoundedIcon;
  }
  if (lower.includes("employee")) {
    return ApartmentRoundedIcon;
  }
  if (lower.includes("freelancer")) {
    return RealEstateAgentRoundedIcon;
  }
  if (lower.includes("investor")) {
    return VillaRoundedIcon;
  }
  if (lower.includes("fresher")) {
    return SchoolRoundedIcon;
  }
  if (lower.includes("tenant")) {
    return StorefrontRoundedIcon;
  }
  if (lower.includes("owner") || lower.includes("homeowner") || lower.includes("buyer")) {
    return HomeRoundedIcon;
  }
  return HomeWorkRoundedIcon;
}

export function ProfileIcon3D({
  label,
  tone = "navy",
  size = 44,
}: {
  label: string;
  tone?: Icon3DTone;
  size?: number;
}) {
  return <Icon3D icon={resolveProfileIcon(label)} tone={tone} size={size} />;
}

export function FieldIcon({
  fieldId,
  label,
  size = 17,
}: {
  fieldId: string;
  label: string;
  size?: number;
}) {
  const key = `${fieldId} ${label}`.toLowerCase();
  if (key.includes("location") || key.includes("city")) {
    return <LocationOnRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("budget") || key.includes("investment") || key.includes("range")) {
    return <CurrencyRupeeRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("experience") || key.includes("years")) {
    return <WorkHistoryRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("website") || key.includes("portfolio") || key.includes("social") || key.includes("link")) {
    return <LanguageRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("designation") || key.includes("engagement") || key.includes("auth")) {
    return <WorkspacePremiumRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("business") || key.includes("employer") || key.includes("company") || key.includes("org") || key.includes("seller") || key.includes("vendor") || key.includes("displayname")) {
    return <BusinessRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("property") || key.includes("showcase") || key.includes("possession") || key.includes("unit") || key.includes("plot")) {
    return <HomeWorkRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("category") || key.includes("domain") || key.includes("sector") || key.includes("guidance") || key.includes("segment") || key.includes("focus") || key.includes("interest") || key.includes("goal")) {
    return <CategoryRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("specialisation") || key.includes("expertise") || key.includes("service") || key.includes("product") || key.includes("brief")) {
    return <DesignServicesRoundedIcon sx={{ fontSize: size }} />;
  }
  if (key.includes("mode") || key.includes("delivery") || key.includes("approach") || key.includes("stage")) {
    return <TuneRoundedIcon sx={{ fontSize: size }} />;
  }
  return <BusinessRoundedIcon sx={{ fontSize: size }} />;
}

export function NavItemIcon({
  label,
  size = 17,
}: {
  label: string;
  size?: number;
}) {
  const lower = label.toLowerCase();
  if (lower.includes("dashboard") || lower.includes("pulse") || lower.includes("feed")) {
    return <DashboardRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("discover") || lower.includes("explore") || lower.includes("spotlight") || lower.includes("categories")) {
    return <ExploreRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("saved")) {
    return <BookmarkRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("call") || lower.includes("booking") || lower.includes("enquir") || lower.includes("lead")) {
    return <CallRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("video")) {
    return <VideoLibraryRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("team") || lower.includes("member") || lower.includes("group") || lower.includes("connection") || lower.includes("learner") || lower.includes("seller") || lower.includes("follow")) {
    return <GroupsRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("wallet")) {
    return <AccountBalanceWalletRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("review")) {
    return <ReviewsRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("ad ") || lower.includes("campaign") || lower.includes("marketing")) {
    return <CampaignRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("report") || lower.includes("performance") || lower.includes("activity")) {
    return <AssessmentRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("course") || lower.includes("knowledge") || lower.includes("question") || lower.includes("skill") || lower.includes("mock") || lower.includes("habit") || lower.includes("assessment")) {
    return <MenuBookRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("inventory") || lower.includes("project") || lower.includes("layout") || lower.includes("property") || lower.includes("properties") || lower.includes("plot")) {
    return <Inventory2RoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("business") || lower.includes("franchise") || lower.includes("service") || lower.includes("directory") || lower.includes("opportunit")) {
    return <StorefrontRoundedIcon sx={{ fontSize: size }} />;
  }
  if (lower.includes("setting") || lower.includes("subscription") || lower.includes("designation")) {
    return <SettingsRoundedIcon sx={{ fontSize: size }} />;
  }
  return <PersonRoundedIcon sx={{ fontSize: size }} />;
}
