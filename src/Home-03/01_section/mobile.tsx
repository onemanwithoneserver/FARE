import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useLanguage } from "../../context/LanguageContext";
import logoTrimmed from "../../Components/FARE_Logo/SVG/Primary Logo Trimmed.svg";
import { scrollToSection } from "../shared/types";
import { getData } from "./data";

export default function Mobile() {
  const { language, setLanguage } = useLanguage();
  const data = getData(language);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E6EBF3] shadow-[0_2px_12px_-4px_rgba(11,29,58,0.06)] font-['Outfit']">
      <div className="px-4 h-[64px] flex items-center justify-between gap-2">
        <a
          href="#top"
          aria-label={data.homeAriaLabel}
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            scrollToSection("top");
          }}
          className="inline-flex items-center shrink-0"
        >
          <img
            src={logoTrimmed}
            alt={data.logoAlt}
            className="w-[96px] h-auto"
          />
        </a>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={data.langAriaLabel}
            className="inline-flex items-center rounded-[8px] border border-[#CBD5E1] bg-[#F8FAFD] p-0.5 shrink-0"
          >
            <button
              type="button"
              lang="te"
              aria-pressed={language === "te"}
              onClick={() => setLanguage("te")}
              className={`min-h-[34px] px-2.5 rounded-[6px] text-[13px] font-bold transition-all cursor-pointer ${
                language === "te"
                  ? "bg-[#0B1D3A] text-white shadow-xs"
                  : "text-[#0B1D3A]"
              }`}
            >
              {data.languages.te}
            </button>
            <button
              type="button"
              lang="en"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
              className={`min-h-[34px] px-2.5 rounded-[6px] text-[13px] font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-[#0B1D3A] text-white shadow-xs"
                  : "text-[#0B1D3A]"
              }`}
            >
              {data.languages.en}
            </button>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="w-9 h-9 rounded-[8px] border border-[#E6EBF3] bg-white text-[#0B1D3A] inline-flex items-center justify-center cursor-pointer hover:bg-[#F8FAFD]"
          >
            {menuOpen ? (
              <CloseRoundedIcon sx={{ fontSize: 20 }} />
            ) : (
              <MenuRoundedIcon sx={{ fontSize: 20 }} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label={data.navAriaLabel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#E6EBF3] bg-[#FAFBFF]"
          >
            <div className="px-4 py-3 flex flex-col gap-1.5">
              {data.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    scrollToSection(link.id);
                  }}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-[8px] bg-white border border-[#E6EBF3] text-[14.5px] font-bold text-[#0B1D3A] active:scale-[0.99]"
                >
                  <span>{link.label}</span>
                  <ChevronRightRoundedIcon
                    sx={{ fontSize: 18, color: "#C99A2E" }}
                  />
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
