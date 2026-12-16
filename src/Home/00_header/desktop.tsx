import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { getData } from "./data";
import logo from "../../Components/FARE_Logo/SVG/Primary Logo.svg";
import {
  Search,
  ArrowRight,
  X,
  ChevronDown,
  ChevronRight,
  Globe,
  Check,
} from "lucide-react";
import Modal from "../../Components/Forms/Modal";
import RECompaniesForm from "../../Components/Forms/Desktop/RECompaniesForm";
export default function Desktop() {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobileMode = location.pathname.startsWith("/mobile");
  const currentMode = isMobileMode ? "mobile" : "desktop";
  const { language, setLanguage } = useLanguage();
  const data = getData(language);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeForm, setActiveForm] = useState<string | null>(null);
  const [activeLearnerItem, setActiveLearnerItem] = useState<string | null>(
    null,
  );
  const searchInputRef = useRef<HTMLInputElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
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
    const handleClickOutside = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener("scroll", handleScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    handleScroll();
    return () => {
      document.removeEventListener("scroll", handleScroll, { capture: true });
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    if (isSearchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchExpanded]);
  const LogoElement = (
    <div
      onClick={() => navigate(`/${currentMode}/home`)}
      className={`flex items-center cursor-pointer group py-0 shrink-0 ${isScrolled ? "justify-center" : "justify-start"}`}
    >
      <img
        src={logo}
        alt="FARE"
        className={`w-auto max-w-none transition-all duration-300 group-hover:scale-[1.04] ${isScrolled ? "brightness-0 invert" : ""} ${
          isScrolled
            ? "h-[70px] my-[-8px] scale-[1.25] origin-center"
            : "h-[90px] my-[-12px] origin-left"
        }`}
      />
    </div>
  );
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
  const renderNavLink = (link: (typeof data.navLinks)[0], idx: number) => {
    const hasSubItems = link.subItems && link.subItems.length > 0;
    const isDropdownOpen = activeDropdown === link.title;
    const targetRoute = getRouteForHref(link.href, link.title);
    const subItemsList = (link.subItems ?? []) as Array<{
      title: string;
      href: string;
      formKey?: string;
    }>;
    const hasFormSubItems = subItemsList.some((sub) => !!sub.formKey);
    const subRoutes = subItemsList
      .map((sub) => getRouteForHref(sub.href, sub.title))
      .filter((r) => r !== "#");
    const isActive = !hasSubItems
      ? currentRoute === targetRoute
      : subRoutes.includes(currentRoute) ||
        (hasFormSubItems && activeLearnerItem !== null);
    if (hasSubItems) {
      return (
        <div
          key={idx}
          className="relative"
          onMouseEnter={() => setActiveDropdown(link.title)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <button
            onClick={(e) => {
              e.preventDefault();
              setActiveDropdown(isDropdownOpen ? null : link.title);
            }}
            className={`flex items-center gap-1 text-[13px] lg:text-[13.5px] xl:text-[14px] font-medium transition-colors duration-300 cursor-pointer py-1.5 group whitespace-nowrap ${
              isActive
                ? "text-[#C99A2E] font-bold"
                : isScrolled
                  ? "text-white/90 hover:text-[#C99A2E]"
                  : "text-[#0B1D3A]/90 hover:text-[#C99A2E]"
            }`}
          >
            <span className="relative inline-block py-0.5">
              <span
                className={`transition-colors duration-200 ${isDropdownOpen || isActive ? "text-[#C99A2E] font-semibold" : ""}`}
              >
                {link.title}
              </span>
              <span
                className={`absolute -bottom-[4px] left-0 h-[2px] bg-[#C99A2E] transition-all duration-300 ease-out ${
                  isDropdownOpen || isActive
                    ? "w-full shadow-[0_0_8px_rgba(201,154,46,0.7)] opacity-100"
                    : "w-0 opacity-0 group-hover:w-full group-hover:opacity-45"
                }`}
              />
            </span>
            <ChevronDown
              size={13}
              strokeWidth={2.5}
              className={`transition-transform duration-200 ${
                isDropdownOpen
                  ? "rotate-180 text-[#C99A2E]"
                  : isScrolled
                    ? "text-white/60 group-hover:text-[#C99A2E]"
                    : "text-[#0B1D3A]/60 group-hover:text-[#C99A2E]"
              }`}
            />
          </button>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="absolute top-full left-0 pt-2.5 z-50 pointer-events-auto"
              >
                <div
                  className={`relative w-[252px] rounded-[4px] border border-t-[2px] border-t-[#C99A2E] backdrop-blur-xl overflow-visible ${
                    isScrolled
                      ? "bg-[#091834]/98 border-white/15 shadow-[0_22px_48px_-12px_rgba(3,9,24,0.75)]"
                      : "bg-white border-[#DCE5F2] shadow-[0_20px_44px_-12px_rgba(11,29,58,0.18),0_4px_12px_-4px_rgba(11,29,58,0.06)]"
                  }`}
                >
                  <div
                    className={`absolute -top-[6px] left-5 w-2.5 h-2.5 rotate-45 border-l-[2px] border-t-[2px] border-[#C99A2E] ${
                      isScrolled ? "bg-[#091834]" : "bg-white"
                    }`}
                  />
                  <div className="p-1.5 flex flex-col gap-0.5">
                    {subItemsList.map((sub, sIdx) => {
                      const subRoute = getRouteForHref(sub.href, sub.title);
                      const isSubActive = sub.formKey
                        ? activeLearnerItem === sub.formKey
                        : currentRoute === subRoute;
                      return (
                        <motion.a
                          key={sIdx}
                          href={`#${subRoute}`}
                          initial={{ opacity: 0, x: -5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.16,
                            delay: sIdx * 0.028,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          onClick={(e) => {
                            e.preventDefault();
                            setActiveDropdown(null);
                            if (sub.formKey) {
                              setActiveLearnerItem(sub.formKey);
                              setActiveForm(sub.formKey);
                            } else {
                              setActiveLearnerItem(null);
                              navigate(`/${currentMode}/${subRoute}`);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                          }}
                          className={`relative w-full px-3 py-2.5 rounded-[4px] border transition-all duration-150 flex items-center justify-between gap-2.5 text-left cursor-pointer group/sub ${
                            isSubActive
                              ? isScrolled
                                ? "bg-[#C99A2E]/15 border-[#C99A2E]/45"
                                : "bg-[#FDF8EC] border-[#C99A2E]/45"
                              : isScrolled
                                ? "border-transparent hover:border-white/10 hover:bg-white/[0.07]"
                                : "border-transparent hover:border-[#E2EAF4] hover:bg-[#F5F8FD]"
                          }`}
                        >
                          {isSubActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] bg-[#C99A2E] rounded-full" />
                          )}
                          <span
                            className={`text-[13px] font-semibold transition-all duration-150 leading-tight whitespace-nowrap group-hover/sub:translate-x-0.5 ${
                              isSubActive
                                ? isScrolled
                                  ? "text-[#E2C068] font-bold"
                                  : "text-[#0B1D3A] font-bold"
                                : isScrolled
                                  ? "text-white/90 group-hover/sub:text-white"
                                  : "text-[#0B1D3A]/90 group-hover/sub:text-[#0B1D3A]"
                            }`}
                          >
                            {sub.title}
                          </span>
                          <span
                            className={`relative w-5 h-5 rounded-[2px] inline-flex items-center justify-center shrink-0 transition-colors duration-150 ${
                              isSubActive
                                ? isScrolled
                                  ? "bg-[#C99A2E]/20"
                                  : "bg-[#C99A2E]/15"
                                : isScrolled
                                  ? "group-hover/sub:bg-white/10"
                                  : "group-hover/sub:bg-[#0B1D3A]/[0.06]"
                            }`}
                          >
                            <ChevronRight
                              size={12}
                              strokeWidth={2.4}
                              className={`absolute transition-all duration-200 ${
                                isSubActive
                                  ? "opacity-0 translate-x-1"
                                  : isScrolled
                                    ? "text-white/45 opacity-100 translate-x-0 group-hover/sub:opacity-0 group-hover/sub:translate-x-1"
                                    : "text-[#0B1D3A]/40 opacity-100 translate-x-0 group-hover/sub:opacity-0 group-hover/sub:translate-x-1"
                              }`}
                            />
                            <ArrowRight
                              size={12}
                              strokeWidth={2.4}
                              className={`absolute transition-all duration-200 ${
                                isSubActive
                                  ? isScrolled
                                    ? "text-[#E2C068] opacity-100 translate-x-0"
                                    : "text-[#8B6D1F] opacity-100 translate-x-0"
                                  : isScrolled
                                    ? "text-[#E2C068] opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0"
                                    : "text-[#0B1D3A] opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0"
                              }`}
                            />
                          </span>
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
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
          setActiveLearnerItem(null);
          navigate(`/${currentMode}/${targetRoute}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`relative inline-flex items-center text-[13px] lg:text-[13.5px] xl:text-[14px] font-medium transition-colors duration-300 whitespace-nowrap py-1.5 group cursor-pointer ${
          isActive
            ? "text-[#C99A2E] font-bold"
            : isScrolled
              ? "text-white/90 hover:text-[#C99A2E]"
              : "text-[#0B1D3A]/90 hover:text-[#C99A2E]"
        }`}
      >
        <span className="relative inline-block py-0.5">
          {link.title}
          <span
            className={`absolute -bottom-[4px] left-0 h-[2px] bg-[#C99A2E] transition-all duration-300 ease-out ${
              isActive 
                ? "w-full shadow-[0_0_8px_rgba(201,154,46,0.8)] opacity-100" 
                : "w-0 opacity-0 group-hover:w-full group-hover:opacity-40"
            }`}
          />
        </span>
      </a>
    );
  };
  const RightControls = (
    <div className="flex items-center gap-2.5 lg:gap-3.5 shrink-0">
      <button
        onClick={() => setIsSearchExpanded(!isSearchExpanded)}
        aria-label="Toggle search dialog"
        className={`flex items-center justify-center w-9 h-9 transition-all duration-200 cursor-pointer ${
          isSearchExpanded
            ? (isScrolled
                ? "bg-white text-[#0B1D3A]"
                : "bg-[#0B1D3A] text-white") + " shadow-md rounded-full"
            : (isScrolled
                ? "text-white/75 hover:text-white hover:bg-white/10"
                : "text-[#0B1D3A]/75 hover:text-[#0B1D3A] hover:bg-[#0B1D3A]/[0.06]") +
              ` ${isScrolled ? "rounded-full" : "rounded-[4px]"}`
        }`}
        title="Search platform"
      >
        {isSearchExpanded ? (
          <X size={18} strokeWidth={2.5} />
        ) : (
          <Search size={19} strokeWidth={2} />
        )}
      </button>
      <div className="relative" ref={langDropdownRef}>
        <button
          onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-semibold border transition-all duration-200 cursor-pointer ${
            isLangDropdownOpen
              ? isScrolled
                ? "bg-white/15 border-[#C99A2E]/70 text-white shadow-sm"
                : "bg-[#0B1D3A] border-[#0B1D3A] text-white shadow-sm"
              : isScrolled
                ? "border-white/15 text-white/85 hover:text-white hover:border-white/30 hover:bg-white/10"
                : "border-[#DCE5F2] text-[#0B1D3A]/85 hover:text-[#0B1D3A] hover:border-[#0B1D3A]/30 hover:bg-[#F5F8FD]"
          } ${isScrolled ? "rounded-full" : "rounded-[4px]"}`}
          title="Change language / భాషను మార్చండి"
          aria-label="Change language"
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
            size={12}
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
              className={`absolute top-[calc(100%+10px)] right-0 w-[188px] rounded-[4px] border border-t-[2px] border-t-[#C99A2E] backdrop-blur-xl z-[90] pointer-events-auto overflow-visible ${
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
                className={`flex items-center justify-between px-3 py-2 border-b ${
                  isScrolled
                    ? "border-white/10 bg-white/[0.03]"
                    : "border-[#EEF3FA] bg-[#F8FAFD]"
                }`}
              >
                <span
                  className={`text-[9.5px] font-bold uppercase tracking-[0.14em] ${
                    isScrolled ? "text-[#E2C068]" : "text-[#8B6D1F]"
                  }`}
                >
                  {language === "te" ? "భాషను ఎంచుకోండి" : "Select Language"}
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
                      className={`relative w-full flex items-center justify-between px-2.5 py-2 rounded-[4px] border text-[13px] transition-all duration-150 cursor-pointer ${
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
                          className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-[2px] ${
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
                          size={14}
                          strokeWidth={2.5}
                          className={isScrolled ? "text-[#E2C068]" : "text-[#8B6D1F]"}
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
      <div
        className={`w-[1px] h-4 shrink-0 hidden sm:block ${isScrolled ? "bg-white/20" : "bg-[#0B1D3A]/10"}`}
      ></div>
      <a
        href="#login"
        className={`text-[13.5px] font-medium px-1.5 py-1 transition-colors duration-300 shrink-0 hidden lg:inline-block ${isScrolled ? "text-white hover:text-[#C99A2E]" : "text-[#0B1D3A] hover:text-[#C99A2E]"}`}
      >
        Login
      </a>
      <button
        onClick={() => {
          navigate(`/${currentMode}/contact-us`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`group text-[13px] lg:text-[13.5px] font-semibold px-4 lg:px-5 py-2 hover:luxury-shadow-float active:scale-[0.98] transition-all duration-300 shadow-[0_2px_8px_rgba(11,29,58,0.15)] flex items-center gap-1.5 shrink-0 cursor-pointer ${isScrolled ? "bg-white text-[#0B1D3A] hover:bg-[#E2C068] rounded-full" : "bg-[#0B1D3A] text-white hover:bg-[#102B63] rounded-[4px]"}`}
      >
        <span>{language === "te" ? "ప్రారంభించండి" : "Get Started"}</span>
        <span className="relative w-3.5 h-3.5 inline-flex items-center justify-center">
          <ChevronRight size={12} strokeWidth={2.5} className="absolute transition-all duration-300 opacity-100 text-current group-hover:opacity-0 group-hover:translate-x-1" />
          <ArrowRight size={12} strokeWidth={2.5} className="absolute transition-all duration-300 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0.5 text-current" />
        </span>
      </button>
    </div>
  );
  return (
    <>
    <div className="w-full sticky top-0 z-[80] pointer-events-auto">
      <AnimatePresence>
        {isSearchExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#0B1D3A]/20 backdrop-blur-sm z-[-1] h-[100vh] pointer-events-auto"
            onClick={() => setIsSearchExpanded(false)}
          />
        )}
      </AnimatePresence>
      <div
        className={`w-full transition-all duration-300 ease-out ${
          isScrolled
            ? "pt-2.5 pb-1 flex justify-center px-4 lg:px-6"
            : "py-0 w-full"
        }`}
      >
        <header
          className={`transition-all duration-300 pointer-events-auto flex items-center justify-between relative ${
            isScrolled
              ? "w-full max-w-[1320px] h-[58px] px-5 lg:px-7 bg-[#0B1D3A]/95 backdrop-blur-xl border-t border-x border-white/10 border-b border-b-[#C99A2E]/40 luxury-shadow-float rounded-full mx-auto"
              : "w-full h-[68px] px-6 lg:px-10 xl:px-12 bg-white/90 backdrop-blur-md border-b border-[#0B1D3A]/[0.07] shadow-[0_2px_10px_-4px_rgba(11,29,58,0.04)] rounded-none"
          }`}
        >
          {(() => {
            const leftNavLinks = data.navLinks.slice(0, 4);
            const rightNavLinks = data.navLinks.slice(4);
            return isScrolled ? (
              <>
                <div className="hidden lg:flex flex-1 items-center justify-start gap-2.5 lg:gap-3.5 xl:gap-5">
                  {leftNavLinks.map((link, idx) => renderNavLink(link, idx))}
                </div>
                <div className="flex items-center justify-center shrink-0 px-2 lg:px-5">
                  {LogoElement}
                </div>
                <div className="flex-1 flex items-center justify-end gap-2.5 lg:gap-3.5 xl:gap-5">
                  <div className="hidden lg:flex items-center gap-2.5 lg:gap-3.5 xl:gap-5">
                    {rightNavLinks.map((link, idx) => renderNavLink(link, idx + 4))}
                  </div>
                  {RightControls}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center shrink-0">{LogoElement}</div>
                <nav className="hidden lg:flex items-center justify-center flex-1 gap-4 lg:gap-6 xl:gap-7.5 mx-4">
                  {data.navLinks.map((link, idx) => renderNavLink(link, idx))}
                </nav>
                <div className="flex items-center justify-end shrink-0">
                  {RightControls}
                </div>
              </>
            );
          })()}
          <AnimatePresence>
            {isSearchExpanded && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`absolute top-[calc(100%+10px)] right-4 lg:right-10 w-[420px] max-w-[90vw] ${isScrolled ? "bg-[#0B1D3A]/95 border-white/10" : "bg-white/98 border-[#0B1D3A]/15"} backdrop-blur-2xl border luxury-shadow-float p-4 z-50 pointer-events-auto rounded-[4px]`}
              >
                <div
                  className={`flex items-center gap-3 ${isScrolled ? "bg-[#040C1E] border-white/10" : "bg-[#F8FAFD] border-[#0B1D3A]/15"} border focus-within:border-[#C99A2E] focus-within:ring-2 focus-within:ring-[#C99A2E]/20 px-3.5 py-2.5 rounded-[4px] transition-all shadow-inner`}
                >
                  <Search size={18} className="text-[#C99A2E] shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setIsSearchExpanded(false);
                    }}
                    placeholder="Search courses, skills, benchmarks..."
                    className={`bg-transparent text-[14px] ${isScrolled ? "text-white" : "text-[#0B1D3A]"} placeholder-[#0B1D3A]/40 outline-none w-full font-medium`}
                  />
                  <button
                    onClick={() => {
                      if (searchQuery) setSearchQuery("");
                      else setIsSearchExpanded(false);
                    }}
                    aria-label="Close search"
                    className={`${isScrolled ? "text-white/40 hover:text-white hover:bg-white/10" : "text-[#0B1D3A]/40 hover:text-[#0B1D3A] hover:bg-[#0B1D3A]/10"} p-1 rounded-full transition-colors cursor-pointer shrink-0`}
                  >
                    <X size={15} strokeWidth={2.5} />
                  </button>
                </div>
                <div
                  className={`mt-3.5 pt-3 border-t ${isScrolled ? "border-white/10" : "border-[#0B1D3A]/[0.07]"}`}
                >
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${isScrolled ? "text-white/50" : "text-[#0B1D3A]/50"}`}
                  >
                    Popular Searches
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "RERA Compliance",
                      "Negotiation Labs",
                      "Capability Diagnostic",
                      "Peer Benchmarks",
                    ].map((tag, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSearchQuery(tag)}
                        className={`text-[11.5px] font-medium bg-[#0B1D3A]/[0.04] px-2.5 py-1 rounded-[4px] transition-colors cursor-pointer ${isScrolled ? "text-white/75 hover:bg-[#C99A2E]/15 hover:text-white" : "text-[#0B1D3A]/75 hover:bg-[#C99A2E]/15 hover:text-[#0B1D3A]"}`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>
    </div>
    <Modal isOpen={activeForm !== null} onClose={() => setActiveForm(null)}>
      {activeForm === "freelancer-open-plot" && <RECompaniesForm />}
    </Modal>
    </>
  );
}
