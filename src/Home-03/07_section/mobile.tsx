import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { scrollToSection, type PlanTabKey } from "../shared/types";
import { getData } from "./data";

interface MobileProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Mobile({ onOpenPlan }: MobileProps) {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <footer className="w-full bg-[#F8FAFD] border-t border-[#E6EBF3] text-[#475569] font-['Outfit'] pt-10 pb-7 px-5">
      <div className="flex flex-col gap-7">
        {/* Brand */}
        <div>
          <a
            href="#top"
            aria-label={data.homeAriaLabel}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top");
            }}
            className="inline-block"
          >
            <img
              src={logoTrimmed}
              alt={data.logoAlt}
              className="w-[128px] h-auto"
            />
          </a>
          <p className="mt-2 font-extrabold text-[14.5px] leading-snug text-[#8A5A00]">
            {data.taglineLines[0]}
            <br />
            {data.taglineLines[1]}
          </p>
        </div>

        {/* Join FARE */}
        <nav aria-label={data.joinHeading} className="flex flex-col">
          <b className="text-[16px] font-extrabold text-[#0B1D3A] mb-2">
            {data.joinHeading}
          </b>
          <div className="flex flex-col gap-1.5">
            {data.joinLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-[14.5px] font-medium text-[#475569] py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Launch Plan */}
        <div className="flex flex-col">
          <b className="text-[16px] font-extrabold text-[#0B1D3A] mb-2">
            {data.launchPlanHeading}
          </b>
          <button
            type="button"
            onClick={() => onOpenPlan("professionals")}
            className="inline-flex items-center gap-2 text-left text-[14.5px] font-semibold text-[#0B1D3A] py-1 cursor-pointer"
          >
            <EventAvailableRoundedIcon
              sx={{ fontSize: 18, color: "#C99A2E" }}
            />
            <span className="underline decoration-[#C99A2E] underline-offset-4">
              {data.launchPlanCta}
            </span>
          </button>
        </div>

        {/* Contact */}
        <div className="flex flex-col">
          <b className="text-[16px] font-extrabold text-[#0B1D3A] mb-2">
            {data.contactHeading}
          </b>
          <div className="flex flex-col gap-2 text-[14.5px] font-medium">
            <a
              href={data.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#475569]"
            >
              <LanguageRoundedIcon sx={{ fontSize: 17, color: "#C99A2E" }} />
              <span>{data.websiteLabel}</span>
            </a>
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 text-[#475569]"
            >
              <EmailRoundedIcon sx={{ fontSize: 17, color: "#C99A2E" }} />
              <span>{data.email}</span>
            </a>
            <a
              href={data.phoneHref}
              className="inline-flex items-center gap-2 text-[#475569]"
            >
              <PhoneRoundedIcon sx={{ fontSize: 17, color: "#C99A2E" }} />
              <span>{data.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-2 text-[#64748B] text-[13.5px]">
              <ScheduleRoundedIcon sx={{ fontSize: 17, color: "#7B8DAA" }} />
              <span>{data.hours}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-7 pt-4 border-t border-[#E2E8F0] text-[13px] font-medium text-[#64748B]">
        {data.copyright}
      </div>
    </footer>
  );
}
