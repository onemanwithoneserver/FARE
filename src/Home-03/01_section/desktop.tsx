import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { scrollToSection } from "../shared/types";
import { getData } from "./data";

export default function Desktop() {
  const { language, setLanguage } = useLanguage();
  const data = getData(language);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E6EBF3] shadow-[0_2px_14px_-4px_rgba(11,29,58,0.06)] font-['Outfit']">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between gap-6">
        <a
          href="#top"
          aria-label={data.homeAriaLabel}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("top");
          }}
          className="inline-flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] rounded-[6px]"
        >
          <img
            src={logoTrimmed}
            alt={data.logoAlt}
            className="w-[122px] h-auto transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        <div className="flex items-center gap-7 lg:gap-9">
          <nav
            aria-label={data.navAriaLabel}
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {data.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="relative py-2 text-[15.5px] font-semibold text-[#0B1D3A] hover:text-[#16316A] transition-colors group"
              >
                <span>{link.label}</span>
                <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] via-[#E4C46A] to-[#C99A2E] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <div
            role="group"
            aria-label={data.langAriaLabel}
            className="inline-flex items-center rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFD] p-1 shadow-[0_2px_8px_rgba(11,29,58,0.04)] shrink-0"
          >
            <span
              aria-hidden="true"
              className="pl-2 pr-1 text-[#7B8DAA] inline-flex items-center"
            >
              <TranslateRoundedIcon sx={{ fontSize: 17 }} />
            </span>
            <button
              type="button"
              lang="te"
              aria-pressed={language === "te"}
              onClick={() => setLanguage("te")}
              className={`min-h-[36px] px-3.5 rounded-[7px] text-[14.5px] font-bold transition-all cursor-pointer ${
                language === "te"
                  ? "bg-gradient-to-r from-[#16316A] to-[#0B1D3A] text-white shadow-sm"
                  : "text-[#0B1D3A] hover:bg-white/80"
              }`}
            >
              {data.languages.te}
            </button>
            <button
              type="button"
              lang="en"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
              className={`min-h-[36px] px-3.5 rounded-[7px] text-[14.5px] font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-gradient-to-r from-[#16316A] to-[#0B1D3A] text-white shadow-sm"
                  : "text-[#0B1D3A] hover:bg-white/80"
              }`}
            >
              {data.languages.en}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
