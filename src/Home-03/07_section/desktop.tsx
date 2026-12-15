import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { scrollToSection, type PlanTabKey } from "../shared/types";
import { getData } from "./data";

interface DesktopProps {
  onOpenPlan: (tab: PlanTabKey) => void;
}

export default function Desktop({ onOpenPlan }: DesktopProps) {
  const { language } = useLanguage();
  const data = getData(language);

  return (
    <footer className="w-full bg-[#F8FAFD] border-t border-[#E6EBF3] text-[#475569] font-['Outfit'] pt-14 pb-8">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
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
                className="w-[148px] h-auto"
              />
            </a>
            <p className="mt-3 font-extrabold text-[16px] leading-snug text-[#8A5A00]">
              {data.taglineLines[0]}
              <br />
              {data.taglineLines[1]}
            </p>
          </div>

          {/* Join FARE Column */}
          <nav aria-label={data.joinHeading} className="flex flex-col">
            <b className="text-[17.5px] font-extrabold text-[#0B1D3A] mb-3">
              {data.joinHeading}
            </b>
            <div className="flex flex-col gap-2">
              {data.joinLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="text-[16px] font-medium text-[#475569] hover:text-[#0B1D3A] hover:translate-x-0.5 transition-all w-fit py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Launch Plan Column */}
          <div className="flex flex-col">
            <b className="text-[17.5px] font-extrabold text-[#0B1D3A] mb-3">
              {data.launchPlanHeading}
            </b>
            <button
              type="button"
              onClick={() => onOpenPlan("professionals")}
              className="group inline-flex items-center gap-2 text-left text-[16px] font-semibold text-[#0B1D3A] hover:text-[#8A5A00] transition-colors w-fit py-1 cursor-pointer"
            >
              <EventAvailableRoundedIcon
                sx={{ fontSize: 19, color: "#C99A2E" }}
              />
              <span className="underline decoration-[#C99A2E] underline-offset-4">
                {data.launchPlanCta}
              </span>
            </button>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col">
            <b className="text-[17.5px] font-extrabold text-[#0B1D3A] mb-3">
              {data.contactHeading}
            </b>
            <div className="flex flex-col gap-2.5 text-[15.5px] font-medium">
              <a
                href={data.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#475569] hover:text-[#0B1D3A] transition-colors w-fit"
              >
                <LanguageRoundedIcon sx={{ fontSize: 18, color: "#C99A2E" }} />
                <span>{data.websiteLabel}</span>
              </a>
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-2 text-[#475569] hover:text-[#0B1D3A] transition-colors w-fit"
              >
                <EmailRoundedIcon sx={{ fontSize: 18, color: "#C99A2E" }} />
                <span>{data.email}</span>
              </a>
              <a
                href={data.phoneHref}
                className="inline-flex items-center gap-2 text-[#475569] hover:text-[#0B1D3A] transition-colors w-fit"
              >
                <PhoneRoundedIcon sx={{ fontSize: 18, color: "#C99A2E" }} />
                <span>{data.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-[#64748B]">
                <ScheduleRoundedIcon sx={{ fontSize: 18, color: "#7B8DAA" }} />
                <span>{data.hours}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3 text-[14.5px] font-medium text-[#64748B]">
          <p>{data.copyright}</p>
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#8A5A00]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E]" />
            FARE — Finishing Academy for Real Estate
          </span>
        </div>
      </div>
    </footer>
  );
}
