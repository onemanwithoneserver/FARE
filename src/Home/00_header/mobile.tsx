import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import {
  Menu,
  X,
  Search,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Check,
} from "lucide-react";
import logo from "../../Components/FARE_Logo/SVG/Primary Logo.svg";
import { getData } from "./data";
export default function Mobile() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobileMode = location.pathname.startsWith("/mobile");
  const currentMode = isMobileMode ? "mobile" : "desktop";
  const { language, setLanguage } = useLanguage();
  const data = getData(language);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const pathSegments = location.pathname.split("/").filter(Boolean);
  const currentRoute = pathSegments[1] || "home";
  const getRouteForHref = (href: string, title?: string): string => {
    if (
      title === "Trainer Directory" ||
      title === "ట్రైనర్ డైరెక్టరీ" ||
      href === "trainer-directory"
    )
      return "trainer-directory";
    if (href === "#") return "#";
    if (href === "home" || href === "#platform") return "home";
    if (href === "open-plots" || href === "#open-plots") return "open-plots";
    if (
      href === "re-companies" ||
      href === "#for-companies" ||
      href === "#residential-commercial"
    )
      return "re-companies";
    if (href === "re-trainers-coaches" || href === "#for-trainers")
      return "re-trainers-coaches";
    if (href === "contact-us" || href === "#contact") return "contact-us";
    if (title === "Trainer Directory" || title === "ట్రైనర్ డైరెక్టరీ")
      return "trainer-directory";
    if (title === "Knowledge Bank" || title === "నాలెడ్జ్ బ్యాంక్") return "fare-knowledge-bank";
    if (title === "Mocks" || title === "మాక్స్") return "fare-mocks";
    if (title === "Live Mocks" || title === "లైవ్ మాక్స్") return "fare-live-mocks";
    if (title === "Contact Us" || title === "సంప్రదించండి") return "contact-us";
    if (title === "For Trainers" || title === "ట్రైనర్ల కోసం")
      return "re-trainers-coaches";
    if (
      title === "For Companies" ||
      title === "కంపెనీల కోసం" ||
      title === "Residential & Commercial" ||
      title === "రెసిడెన్షియల్ & కమర్షియల్"
    )
      return "re-companies";
    if (title === "Open Plots" || title === "ఓపెన్ ప్లాట్స్")
      return "open-plots";
    if (title === "Platform" || title === "ప్లాట్‌ఫారమ్") return "home";
    return href.replace("#", "") || "home";
  };
  useEffect(() => {
    const handleScroll = (e?: Event) => {
      let scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      if (e && e.target && (e.target as HTMLElement).scrollTop !== undefined) {
        scrollTop = (e.target as HTMLElement).scrollTop;
      }
      if (scrollTop > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    document.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      document.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className="w-full sticky top-0 z-[80] pointer-events-auto">
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled ? "pt-2 pb-1 flex justify-center px-3.5" : "py-0 w-full"
        }`}
      >
        <header
          className={`transition-all duration-300 pointer-events-auto flex items-center justify-between relative ${
            isScrolled
              ? "w-full h-[48px] px-5 bg-[#0B1D3A]/95 backdrop-blur-xl border border-white/10 luxury-shadow-float rounded-full"
              : "w-full h-[60px] px-5 bg-white/90 backdrop-blur-md border-b border-[#0B1D3A]/[0.06] shadow-[0_2px_10px_-4px_rgba(11,29,58,0.04)] rounded-none"
          }`}
        >
          <div
            onClick={() => navigate(`/${currentMode}/home`)}
            className="flex items-center cursor-pointer py-0 shrink-0"
          >
            <img
              src={logo}
              alt="FARE"
              className={`w-auto max-w-none transition-all duration-300 ${isScrolled ? "brightness-0 invert" : ""} ${
                isScrolled ? "h-[56px] my-[-4px]" : "h-[72px] my-[-6px]"
              }`}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <button
                onClick={() => {
                  setIsLangDropdownOpen(!isLangDropdownOpen);
                  if (isSearchExpanded) setIsSearchExpanded(false);
                }}
                aria-label="Change language"
                title="Change language / భాషను మార్చండి"
                className={`px-2 py-1.5 border transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                  isLangDropdownOpen
                    ? isScrolled
                      ? "bg-white/15 border-[#C99A2E]/70 text-white shadow-xs"
                      : "bg-[#0B1D3A] border-[#0B1D3A] text-white shadow-xs"
                    : isScrolled
                      ? "border-white/15 text-white/85 hover:text-white hover:border-white/30 hover:bg-white/10"
                      : "border-[#DCE5F2] text-[#0B1D3A]/85 hover:text-[#0B1D3A] hover:border-[#0B1D3A]/30 hover:bg-[#F5F8FD]"
                } ${isScrolled ? "rounded-full" : "rounded-[4px]"}`}
              >
                <Globe
                  size={14}
                  strokeWidth={2.1}
                  className={
                    isLangDropdownOpen
                      ? "text-[#E2C068]"
                      : isScrolled
                        ? "text-[#E2C068]"
                        : "text-[#0B1D3A]/65"
                  }
                />
                <span className="text-[11px] font-bold uppercase tracking-wider">
                  {language === "te" ? "తెలుగు" : "EN"}
                </span>
                <ChevronDown
                  size={11}
                  strokeWidth={2.4}
                  className={`transition-transform duration-200 ${
                    isLangDropdownOpen
                      ? "rotate-180 text-[#E2C068]"
                      : isScrolled
                        ? "text-white/50"
                        : "text-[#0B1D3A]/50"
                  }`}
                />
              </button>
              <AnimatePresence>
                {isLangDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute top-[calc(100%+10px)] right-0 w-[172px] rounded-[4px] border border-t-[2px] border-t-[#C99A2E] backdrop-blur-xl z-[90] pointer-events-auto overflow-visible ${
                      isScrolled
                        ? "bg-[#091834]/98 border-white/15 shadow-[0_20px_42px_-12px_rgba(3,9,24,0.75)]"
                        : "bg-white border-[#DCE5F2] shadow-[0_18px_38px_-12px_rgba(11,29,58,0.18)]"
                    }`}
                  >
                    <div
                      className={`absolute -top-[6px] right-4 w-2.5 h-2.5 rotate-45 border-l-[2px] border-t-[2px] border-[#C99A2E] ${
                        isScrolled ? "bg-[#091834]" : "bg-white"
                      }`}
                    />
                    <div
                      className={`flex items-center justify-between px-3 py-1.5 border-b ${
                        isScrolled
                          ? "border-white/10 bg-white/[0.03]"
                          : "border-[#EEF3FA] bg-[#F8FAFD]"
                      }`}
                    >
                      <span
                        className={`text-[9px] font-bold uppercase tracking-[0.14em] ${
                          isScrolled ? "text-[#E2C068]" : "text-[#8B6D1F]"
                        }`}
                      >
                        {language === "te"
                          ? "భాషను ఎంచుకోండి"
                          : "Select Language"}
                      </span>
                    </div>
                    <div className="p-1.5 flex flex-col gap-1">
                      {(
                        [
                          { code: "en", badge: "EN", label: "English" },
                          { code: "te", badge: "TE", label: "తెలుగు" },
                        ] as const
                      ).map((item) => {
                        const isSelected = language === item.code;
                        return (
                          <button
                            key={item.code}
                            onClick={() => {
                              setLanguage(item.code);
                              setIsLangDropdownOpen(false);
                            }}
                            className={`relative w-full flex items-center justify-between px-2.5 py-2 rounded-[4px] border text-[12.5px] transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? isScrolled
                                  ? "bg-[#C99A2E]/15 border-[#C99A2E]/45 text-[#E2C068] font-bold"
                                  : "bg-[#FDF8EC] border-[#C99A2E]/45 text-[#0B1D3A] font-bold"
                                : isScrolled
                                  ? "border-transparent text-white/85 hover:bg-white/[0.08] font-medium"
                                  : "border-transparent text-[#0B1D3A]/85 hover:bg-[#F5F8FD] font-medium"
                            }`}
                          >
                            {isSelected && (
                              <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[#C99A2E] rounded-full" />
                            )}
                            <span className="flex items-center gap-2">
                              <span
                                className={`text-[9.5px] font-extrabold px-1.5 py-0.5 rounded-[2px] ${
                                  isSelected
                                    ? "bg-[#C99A2E] text-[#0B1D3A]"
                                    : isScrolled
                                      ? "bg-white/10 text-white/80"
                                      : "bg-[#0B1D3A]/[0.07] text-[#0B1D3A]"
                                }`}
                              >
                                {item.badge}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            {isSelected && (
                              <Check
                                size={13}
                                strokeWidth={2.5}
                                className={
                                  isScrolled ? "text-[#E2C068]" : "text-[#8B6D1F]"
                                }
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button
              onClick={() => {
                setIsSearchExpanded(!isSearchExpanded);
                if (isOpen) setIsOpen(false);
              }}
              aria-label="Search"
              className={`p-1.5 transition-colors ${isScrolled ? "text-white/75 hover:text-white hover:bg-white/10 rounded-full" : "text-[#0B1D3A]/75 hover:text-[#0B1D3A] hover:bg-[#0B1D3A]/[0.04] rounded-[4px]"}`}
            >
              <Search size={18} strokeWidth={2} />
            </button>
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                if (isSearchExpanded) setIsSearchExpanded(false);
              }}
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className={`p-2 transition-colors duration-200 cursor-pointer ${isScrolled ? "text-white hover:bg-white/10 rounded-full" : "text-[#0B1D3A] hover:bg-[#0B1D3A]/[0.04] rounded-[4px]"}`}
            >
              {isOpen ? (
                <X size={22} strokeWidth={2} />
              ) : (
                <Menu size={22} strokeWidth={2} />
              )}
            </button>
          </div>
          <AnimatePresence>
            {isSearchExpanded && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className={`absolute top-[70px] left-3 right-3 ${isScrolled ? "bg-[#0B1D3A]/95 border-white/80" : "bg-white/98 border-[#0B1D3A]/15"} backdrop-blur-xl border luxury-shadow-float rounded-[4px] p-3 z-50 pointer-events-auto flex items-center gap-2`}
              >
                <Search
                  size={16}
                  className={`${isScrolled ? "text-white/50" : "text-[#0B1D3A]/50"} shrink-0`}
                />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, skills..."
                  className={`bg-transparent text-[13.5px] ${isScrolled ? "text-white" : "text-[#0B1D3A]"} placeholder-[#0B1D3A]/40 outline-none w-full`}
                />
                <button
                  onClick={() => {
                    setIsSearchExpanded(false);
                    setSearchQuery("");
                  }}
                  className={`p-1 rounded-[2px] ${isScrolled ? "text-white/50 hover:text-white" : "text-[#0B1D3A]/50 hover:text-[#0B1D3A]"}`}
                >
                  <X size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-[70px] left-3 right-3 bg-[#0B1D3A]/95 backdrop-blur-xl border border-white/10 luxury-shadow-float rounded-[4px] flex flex-col p-6 gap-5 z-50 pointer-events-auto"
              >
                <nav className="flex flex-col gap-3">
                  {data.navLinks.map((link, idx) => {
                    const hasSubItems =
                      link.subItems && link.subItems.length > 0;
                    const isSubOpen = openSubMenu === link.title;
                    const targetRoute = getRouteForHref(link.href, link.title);
                    const isActive = !hasSubItems
                      ? currentRoute === targetRoute
                      : currentRoute === "re-companies" ||
                        currentRoute === "open-plots";
                    if (hasSubItems) {
                      return (
                        <div
                          key={idx}
                          className="flex flex-col border-b border-white/10 pb-2.5"
                        >
                          <button
                            onClick={() =>
                              setOpenSubMenu(isSubOpen ? null : link.title)
                            }
                            className={`flex items-center justify-between text-[15px] font-bold py-2 w-full text-left cursor-pointer transition-colors ${
                              isActive || isSubOpen
                                ? "text-[#E2C068]"
                                : "text-white hover:text-[#E2C068]"
                            }`}
                          >
                            <span>{link.title}</span>
                            <div
                              className={`w-7 h-7 rounded-[4px] border flex items-center justify-center transition-all duration-200 ${
                                isSubOpen
                                  ? "bg-[#C99A2E] border-[#C99A2E] text-[#0B1D3A]"
                                  : "bg-white/[0.06] border-white/15 text-white/80"
                              }`}
                            >
                              <ChevronDown
                                size={15}
                                strokeWidth={2.5}
                                className={`transition-transform duration-200 ${isSubOpen ? "rotate-180" : ""}`}
                              />
                            </div>
                          </button>
                          <AnimatePresence>
                            {isSubOpen && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{
                                  duration: 0.2,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="overflow-hidden pl-2.5 ml-1 mt-1 border-l-2 border-[#C99A2E]/40 flex flex-col gap-1.5 py-1"
                              >
                                {link.subItems?.map((sub, sIdx) => {
                                  const subRoute = getRouteForHref(
                                    sub.href,
                                    sub.title,
                                  );
                                  const isSubActive = currentRoute === subRoute;
                                  return (
                                    <a
                                      key={sIdx}
                                      href={`#${subRoute}`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        setIsOpen(false);
                                        navigate(`/${currentMode}/${subRoute}`);
                                        window.scrollTo({
                                          top: 0,
                                          behavior: "smooth",
                                        });
                                      }}
                                      className={`relative flex items-center justify-between px-3 py-2.5 rounded-[4px] border transition-all duration-150 cursor-pointer group ${
                                        isSubActive
                                          ? "bg-[#C99A2E]/15 border-[#C99A2E]/50"
                                          : "bg-[#07142C] border-white/10 hover:border-white/20 hover:bg-white/[0.08]"
                                      }`}
                                    >
                                      {isSubActive && (
                                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[#C99A2E] rounded-full" />
                                      )}
                                      <span
                                        className={`text-[13px] font-semibold transition-colors truncate ${
                                          isSubActive
                                            ? "text-[#E2C068] font-bold"
                                            : "text-white/90 group-hover:text-white"
                                        }`}
                                      >
                                        {sub.title}
                                      </span>
                                      <span className="relative w-5 h-5 rounded-[2px] inline-flex items-center justify-center shrink-0 ml-1 group-hover:bg-white/10">
                                        <ChevronRight
                                          size={12}
                                          strokeWidth={2.4}
                                          className={`absolute transition-all duration-200 ${isSubActive ? "opacity-0 translate-x-1" : "text-white/45 opacity-100 translate-x-0 group-hover:opacity-0 group-hover:translate-x-1 group-active:opacity-0 group-active:translate-x-1"}`}
                                        />
                                        <ArrowRight
                                          size={12}
                                          strokeWidth={2.4}
                                          className={`absolute transition-all duration-200 text-[#E2C068] ${isSubActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-active:opacity-100 group-active:translate-x-0"}`}
                                        />
                                      </span>
                                    </a>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }
                    return (
                      <a
                        key={idx}
                        href={`#${targetRoute}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setIsOpen(false);
                          navigate(`/${currentMode}/${targetRoute}`);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={`text-[15px] font-semibold transition-colors py-2 border-b border-white/10 ${
                          isActive
                            ? "text-[#C99A2E] font-bold"
                            : "text-white hover:text-[#C99A2E]"
                        }`}
                      >
                        {link.title}
                      </a>
                    );
                  })}
                </nav>
                <div className="h-[1px] w-full bg-white/10"></div>
                <div className="flex flex-col gap-3.5">
                  <div
                    className="flex items-center gap-2 bg-[#040C1E] border border-white/10 rounded-[4px] px-3 py-2"
                  >
                    <Search
                      size={16}
                      className="text-white/50"
                    />
                    <input
                      type="text"
                      placeholder="Search platform..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-[13px] text-white placeholder-white/40 outline-none w-full"
                    />
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <a
                      href="#login"
                      onClick={() => setIsOpen(false)}
                      className="text-[14px] font-semibold text-white hover:text-[#C99A2E]"
                    >
                      Login
                    </a>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/${currentMode}/contact-us`);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="group bg-[#C99A2E] text-[#0B1D3A] text-[13px] font-semibold px-5 py-2 rounded-[4px] shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>
                        {language === "te" ? "ప్రారంభించండి" : "Get Started"}
                      </span>
                      <span className="relative w-3 h-3 inline-flex items-center justify-center shrink-0">
                        <ChevronRight size={11} strokeWidth={2.5} className="absolute transition-all duration-300 opacity-100 text-current group-hover:opacity-0 group-hover:translate-x-1 group-active:opacity-0 group-active:translate-x-1" />
                        <ArrowRight size={11} strokeWidth={2.5} className="absolute transition-all duration-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0.5 group-active:opacity-100 group-active:translate-x-0.5 text-current" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>
    </div>
  );
}
