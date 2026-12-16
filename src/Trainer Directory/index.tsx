import { useState, useEffect, useMemo, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import Header from "../Home/00_header";
import Footer from "../Home/05_section";
import SidebarFilters, { emptyFilters } from "./SidebarFilters";
import type { FilterKey, FilterState } from "./SidebarFilters";
import TrainerCard from "./TrainerCard";
import TrainerProfile from "./TrainerProfile";
import { trainersData } from "./listing_data";
import type { Trainer } from "./listing_data";
import {
  Search,
  Award,
  SlidersHorizontal,
  X,
  SearchX,
  RotateCcw,
} from "lucide-react";
import trainersHero from "../assets/re_trainers_hero.jpg";
import { CustomSelect } from "./section-17-corporate-request-form/FormControls";
import { useLanguage } from "../context/LanguageContext";
import { translateDirectoryText } from "./translations";
import {
  AccentHairline,
  AmbientBackdrop,
  Eyebrow,
  GoldBar,
  GoldText,
  PointerGlowSection,
} from "../Home-03/common/primitives";
import { BG_HERO, IN_VIEW } from "../Home-03/common/tokens";

const NAVY = "#0B1D3A";
const GOLD = "#C99A2E";
const GOLD_MID = "#D5AA45";

const SORT_OPTIONS = ["Relevance", "Experience (High to Low)", "Training Years (High to Low)", "A-Z"];
const DEMO_LISTING_CAP = 36;

interface TrainerDirectoryProps {
  isMobile: boolean;
}

const matchesText = (trainer: Trainer, q: string, language: "en" | "te") => {
  const values = [
    trainer.name,
    trainer.title,
    trainer.location,
    ...trainer.location.split(",").map((part) => part.trim()),
    trainer.positioning,
    ...trainer.expertise,
    ...trainer.segments,
    ...trainer.formats,
  ];
  const haystack = [...values, ...values.map((value) => translateDirectoryText(value, language))]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
};

export default function TrainerDirectory({ isMobile }: TrainerDirectoryProps) {
  const { language } = useLanguage();
  const t = (text: string) => translateDirectoryText(text, language);
  const reduce = useReducedMotion();
  const [selectedTrainerId, setSelectedTrainerId] = useState<string | null>(null);
  const profileContainerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [sortBy, setSortBy] = useState("Relevance");
  const [filters, setFilters] = useState<FilterState>(emptyFilters);

  const [visibleCount, setVisibleCount] = useState(12);
  const { ref, inView } = useInView({ threshold: 0 });

  const toggleFilter = (key: FilterKey, option: string) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(option) ? prev[key].filter((o) => o !== option) : [...prev[key], option],
    }));

  const clearAll = () => {
    setFilters(emptyFilters);
    setActiveTag(null);
    setSearchQuery("");
  };

  const activeChips = useMemo(
    () =>
      (Object.keys(filters) as FilterKey[]).flatMap((key) => filters[key].map((value) => ({ key, value }))),
    [filters]
  );

  const isFiltering = searchQuery.trim() !== "" || activeTag !== null || activeChips.length > 0;

  const filteredTrainers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = trainersData.filter((t) => {
      if (q && !matchesText(t, q, language)) return false;
      if (activeTag && !matchesText(t, activeTag.toLowerCase(), language)) return false;
      if (filters.segments.length && !filters.segments.some((s) => t.segments.includes(s))) return false;
      if (filters.expertise.length && !filters.expertise.some((s) => t.expertise.includes(s))) return false;
      if (filters.delivery.length && !filters.delivery.some((s) => t.delivery.includes(s))) return false;
      if (filters.availability.length && !filters.availability.includes(t.availability)) return false;
      if (filters.languages.length) {
        const known = ["English", "Telugu", "Hindi"];
        const ok = filters.languages.some((l) =>
          l === "Other" ? t.languages.some((tl) => !known.includes(tl)) : t.languages.includes(l)
        );
        if (!ok) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "Experience (High to Low)") sorted.sort((a, b) => b.industryExperience - a.industryExperience);
    else if (sortBy === "Training Years (High to Low)") sorted.sort((a, b) => b.trainingExperience - a.trainingExperience);
    else if (sortBy === "A-Z") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [searchQuery, activeTag, filters, sortBy, language]);

  const totalListing = isFiltering ? filteredTrainers.length : Math.min(DEMO_LISTING_CAP, Math.max(filteredTrainers.length, DEMO_LISTING_CAP));
  const hasMore = visibleCount < totalListing;

  useEffect(() => {
    if (inView && hasMore) setVisibleCount((prev) => prev + 6);
  }, [inView, hasMore]);

  useEffect(() => {
    setVisibleCount(12);
  }, [searchQuery, activeTag, filters, sortBy]);

  useEffect(() => {
    if (selectedTrainerId) {
      profileContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedTrainerId]);

  const displayedTrainers: (Trainer & { uniqueId: string })[] = [];
  if (filteredTrainers.length > 0) {
    const count = Math.min(visibleCount, totalListing);
    for (let i = 0; i < count; i++) {
      const originalTrainer = filteredTrainers[i % filteredTrainers.length];
      displayedTrainers.push({ ...originalTrainer, uniqueId: `${originalTrainer.id}-${i}` });
    }
  }

  const quickTags = ["Sales", "Digital", "Communication", "Leadership", "Residential", "Plotted", "Commercial", "Workshops", "Mocks"];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  if (selectedTrainerId) {
    return (
      <div ref={profileContainerRef} className="w-full flex flex-col min-h-screen shrink-0 bg-[#F8FAFD] font-['Outfit']">
        <Header isMobile={isMobile} />
        <TrainerProfile isMobile={isMobile} onBack={() => setSelectedTrainerId(null)} trainerId={selectedTrainerId} />
        <Footer isMobile={isMobile} />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen shrink-0 bg-[#F8FAFD] flex flex-col font-['Outfit']">
      <Header isMobile={isMobile} />

      <PointerGlowSection
        ariaLabel={t("Trainer Directory")}
        className="w-full relative overflow-hidden font-['Outfit'] text-[#0B1D3A]"
        style={{ background: BG_HERO }}
      >
        <AmbientBackdrop grid mobile={isMobile} arcs={false} />

        <div
          className={`w-full max-w-[1440px] mx-auto relative z-10 ${
            isMobile
              ? "px-5 pt-7 pb-10 flex flex-col"
              : "px-6 sm:px-10 xl:px-14 pt-12 pb-16 lg:pt-14 lg:pb-20 grid grid-cols-1 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] items-center gap-10 xl:gap-14"
          }`}
        >
          <motion.div
            variants={containerVariants}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={IN_VIEW}
            className="flex flex-col items-start text-left relative z-10"
          >
            <motion.div variants={itemVariants} className={isMobile ? "mb-3" : "mb-4"}>
              <Eyebrow
                icon={<WorkspacePremiumRoundedIcon sx={{ fontSize: isMobile ? 12 : 13 }} />}
                telugu={language === "te"}
                mobile={isMobile}
              >
                {t("Trainer Directory")}
              </Eyebrow>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className={`font-black text-[#0B1D3A] tracking-[-0.03em] ${
                isMobile
                  ? language === "te"
                    ? "text-[1.65rem] leading-[1.32]"
                    : "text-[2rem] leading-[1.1]"
                  : language === "te"
                    ? "text-[2.15rem] xl:text-[2.8rem] leading-[1.3]"
                    : "text-[2.35rem] sm:text-[2.85rem] xl:text-[3.35rem] leading-[1.08]"
              }`}
            >
              {language === "te" ? (
                <>
                  <span className="block">మీ రియల్ ఎస్టేట్ బృందం కోసం</span>
                  <span className="block mt-1">
                    <GoldText>సరైన ట్రైనర్‌ను కనుగొనండి</GoldText>
                  </span>
                </>
              ) : (
                <>
                  <span className="block">
                    Find the <GoldText>Right Trainer</GoldText>
                  </span>
                  <span className="block mt-1">for Your Real Estate Team</span>
                </>
              )}
            </motion.h1>

            <div className={isMobile ? "mt-3 mb-3.5" : "mt-4 mb-5"}>
              <GoldBar center={false} mobile={isMobile} />
            </div>

            <motion.p
              variants={itemVariants}
              className={`font-medium text-[#475569] leading-[1.68] ${
                isMobile
                  ? "text-[14px] max-w-[360px] mb-5"
                  : "text-[15.5px] xl:text-[16.5px] max-w-[530px] mb-6"
              }`}
            >
              {t("Discover trainers by expertise, real estate segment, training format, delivery mode and experience.")}
            </motion.p>

            {isMobile && (
              <motion.div
                variants={itemVariants}
                className="relative w-full rounded-[4px] border border-[#DCE5F2] bg-white p-1.5 shadow-[0_14px_34px_-10px_rgba(11,29,58,0.16)] mb-5 overflow-hidden"
              >
                <AccentHairline />
                <div className="relative h-[196px] rounded-[4px] overflow-hidden">
                  <img
                    src={trainersHero}
                    alt={t("Trainer Directory")}
                    className="w-full h-full object-cover object-[center_35%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/85 via-[#0B1D3A]/15 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-white">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] bg-[#C99A2E] text-[#0B1D3A] text-[9.5px] font-extrabold uppercase tracking-[0.12em]">
                      40+ {t("Verified Trainers")}
                    </span>
                    <span className="text-[10.5px] font-semibold text-white/90 truncate">
                      {t("Workshops")} · {t("Mocks")}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              variants={itemVariants}
              className="relative w-full max-w-[540px] mb-4"
            >
              <div className="flex items-center bg-white border border-[#DCE5F2] focus-within:border-[#C99A2E] focus-within:ring-2 focus-within:ring-[#C99A2E]/20 rounded-[4px] shadow-[0_12px_28px_-10px_rgba(11,29,58,0.12)] transition-all duration-200">
                <span className="pl-3.5 pr-2 text-[#7B8DAA] flex items-center shrink-0">
                  <Search size={17} strokeWidth={2.2} />
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("Search trainers, expertise or training areas...")}
                  className="w-full py-3 pr-2 bg-transparent text-[13.5px] lg:text-[14.5px] text-[#0B1D3A] font-medium outline-none placeholder:text-[#7B8DAA]"
                />
                {searchQuery.trim() !== "" && (
                  <button
                    type="button"
                    aria-label={t("Clear")}
                    onClick={() => setSearchQuery("")}
                    className="mr-1.5 p-1 rounded-[2px] text-[#7B8DAA] hover:text-[#0B1D3A] hover:bg-[#F4F7FC] transition-colors cursor-pointer"
                  >
                    <X size={14} strokeWidth={2.5} />
                  </button>
                )}
                {!isMobile && (
                  <span className="mr-2 px-2.5 py-1 rounded-[2px] bg-[#F4F7FC] border border-[#DCE5F2] text-[11px] font-bold text-[#0B1D3A]/80 tabular-nums whitespace-nowrap shrink-0">
                    {filteredTrainers.length} {t("Available")}
                  </span>
                )}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2 max-w-[540px] relative z-20"
            >
              {quickTags.map((tag) => {
                const isSelected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(isSelected ? null : tag)}
                    className={`px-3 py-1 lg:px-3.5 lg:py-1.5 rounded-full text-[11px] lg:text-[12px] font-semibold transition-all duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]/50 ${
                      isSelected
                        ? "bg-[#0B1D3A] text-white border-[#C99A2E] shadow-[0_6px_16px_-4px_rgba(11,29,58,0.3)]"
                        : "bg-white border-[#DCE5F2] text-[#0B1D3A]/80 hover:border-[#C99A2E]/70 hover:text-[#0B1D3A] hover:bg-[#FBF5E7]/45"
                    }`}
                  >
                    {isSelected ? (
                      <span className="inline-flex items-center gap-1.5">
                        {t(tag)}
                        <X size={11} strokeWidth={3} className="text-[#E2C068]" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E]" />
                        {t(tag)}
                      </span>
                    )}
                  </button>
                );
              })}
            </motion.div>
          </motion.div>

          {!isMobile && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={IN_VIEW}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[540px] ml-auto"
            >
              <div className="relative rounded-[4px] bg-white shadow-[0_24px_56px_-14px_rgba(11,29,58,0.16)] overflow-hidden">
                <AccentHairline />
                <div className="relative h-[340px] xl:h-[372px] rounded-[4px] overflow-hidden">
                  <motion.img
                    animate={reduce ? undefined : { scale: [1, 1.035, 1] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    src={trainersHero}
                    alt={t("Trainer Directory")}
                    className="w-full h-full object-cover object-[center_32%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D3A]/88 via-[#0B1D3A]/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[2px] bg-[#C99A2E] text-[#0B1D3A] text-[9.5px] font-extrabold uppercase tracking-[0.14em]">
                        {t("Verified Trainers")}
                      </span>
                      <p className="text-white text-[14px] font-bold mt-1.5 leading-snug">
                        {t("Residential")} · {t("Plotted")} · {t("Commercial")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
                viewport={IN_VIEW}
                transition={{
                  opacity: { delay: 0.25, duration: 0.45 },
                  y: { delay: 0.8, duration: 5.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -top-4 -right-2 xl:-right-4 bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_16px_36px_-8px_rgba(11,29,58,0.18)] px-3.5 py-2.5 flex items-center gap-2.5 z-20"
              >
                <div className="w-8 h-8 rounded-[4px] bg-[#0B1D3A] text-[#E2C068] flex items-center justify-center shrink-0">
                  <Award size={16} strokeWidth={2.2} />
                </div>
                <div>
                  <div className="text-[14px] font-black text-[#0B1D3A] leading-none">
                    40+
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#5A6B82] mt-0.5 whitespace-nowrap">
                    {t("Verified Trainers")}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -4, 0] }}
                viewport={IN_VIEW}
                transition={{
                  opacity: { delay: 0.4, duration: 0.45 },
                  y: { delay: 1.6, duration: 6, repeat: Infinity, ease: "easeInOut" },
                }}
                className="hidden sm:block absolute -bottom-4 -left-3 xl:-left-5 bg-white rounded-[4px] border border-[#DCE5F2] shadow-[0_16px_36px_-8px_rgba(11,29,58,0.18)] px-3.5 py-2.5 z-20"
              >
                <div className="flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#047857]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span>
                    {t("Online")} · {t("Offline")} · {t("Blended")}
                  </span>
                </div>
                <p className="text-[12px] font-bold text-[#0B1D3A] mt-0.5 whitespace-nowrap">
                  {t("Workshops")} · {t("Mocks")} · {t("Bootcamps")}
                </p>
              </motion.div>
            </motion.div>
          )}
        </div>
      </PointerGlowSection>

      <div
        className={`flex-1 w-full max-w-[1400px] mx-auto flex ${
          isMobile ? "flex-col px-5 pt-2 pb-4 gap-4" : "flex-row items-start gap-7 px-6  pt-2  pb-8"
        }`}
      >
        <SidebarFilters
          isMobile={isMobile}
          isOpen={showMobileFilters}
          onClose={() => setShowMobileFilters(false)}
          selected={filters}
          onToggle={toggleFilter}
          onClear={() => setFilters(emptyFilters)}
          resultCount={filteredTrainers.length}
        />

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="relative z-30 flex flex-col gap-3 mb-6">
            {!isMobile && (
              <div className="flex items-center justify-end gap-3 shrink-0">
                <span className="text-[12.5px] text-[#5A6B82] font-medium whitespace-nowrap">{t("Sort by")}</span>
                <div className="w-[220px]">
                  <CustomSelect
                    options={SORT_OPTIONS.map(t)}
                    value={t(sortBy)}
                    onChange={(value: string) => {
                      const selectedOption = SORT_OPTIONS.find((option) => t(option) === value);
                      if (selectedOption) setSortBy(selectedOption);
                    }}
                    placeholder={t("Sort by")}
                  />
                </div>
              </div>
              )}
            {isMobile && (
              <div className="flex items-center gap-2.5">
                <div className="flex-1 min-w-0">
                  <CustomSelect
                    options={SORT_OPTIONS.map(t)}
                    value={t(sortBy)}
                    onChange={(value: string) => {
                      const selectedOption = SORT_OPTIONS.find((option) => t(option) === value);
                      if (selectedOption) setSortBy(selectedOption);
                    }}
                    placeholder={t("Sort by")}
                  />
                </div>
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="relative shrink-0 flex items-center justify-center gap-2 h-[42px] px-4 rounded-[8px] text-[13px] font-bold text-white luxury-shadow-sm hover:luxury-shadow-float transition-all duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E]/50"
                  style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #1A3463 100%)` }}
                >
                  <SlidersHorizontal size={15} strokeWidth={2.5} style={{ color: GOLD_MID }} />
                  {t("Filters")}
                  {activeChips.length > 0 && (
                    <span
                      className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black"
                      style={{ background: GOLD_MID, color: NAVY }}
                    >
                      {activeChips.length}
                    </span>
                  )}
                </button>
              </div>
            )}

            <AnimatePresence initial={false}>
              {(activeChips.length > 0 || activeTag || searchQuery.trim()) && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-dashed border-[#0B1D3A]/10">
                    {searchQuery.trim() && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="inline-flex items-center gap-1.5 h-7 pl-3 pr-2 rounded-full text-[12px] font-semibold bg-[#0B1D3A] text-white hover:bg-[#1A3463] transition-colors"
                      >
                        “{searchQuery.trim()}”
                        <X size={12} strokeWidth={3} className="text-[#D5AA45]" />
                      </button>
                    )}
                    {activeTag && (
                      <button
                        onClick={() => setActiveTag(null)}
                        className="inline-flex items-center gap-1.5 h-7 pl-3 pr-2 rounded-full text-[12px] font-semibold bg-[#0B1D3A] text-white hover:bg-[#1A3463] transition-colors"
                      >
                        {t(activeTag)}
                        <X size={12} strokeWidth={3} className="text-[#D5AA45]" />
                      </button>
                    )}
                    {activeChips.map((chip) => (
                      <button
                        key={`${chip.key}-${chip.value}`}
                        onClick={() => toggleFilter(chip.key, chip.value)}
                        className="inline-flex items-center gap-1.5 h-7 pl-3 pr-2 rounded-full text-[12px] font-semibold bg-[#FBF4E4] text-[#8A6516] border border-[#C99A2E]/25 hover:border-[#C99A2E]/60 transition-colors"
                      >
                        {t(chip.value)}
                        <X size={12} strokeWidth={3} />
                      </button>
                    ))}
                    <button
                      onClick={clearAll}
                      className="inline-flex items-center gap-1 h-7 px-2 text-[12px] font-bold text-[#7B8DAA] hover:text-[#0B1D3A] transition-colors"
                    >
                      <RotateCcw size={12} strokeWidth={2.5} />
                      {t("Clear all")}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {displayedTrainers.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center bg-white rounded-[8px] border border-dashed border-[#E2E8F0] py-16 px-6 luxury-shadow-sm hover:luxury-shadow-float transition-all duration-400"
            >
              <div className="w-14 h-14 rounded-[8px] flex items-center justify-center mb-4" style={{ background: "#FBF4E4", color: GOLD }}>
                <SearchX size={26} strokeWidth={2.2} />
              </div>
              <h3 className="text-[18px] font-black" style={{ color: NAVY }}>{t("No trainers match these filters")}</h3>
              <p className="text-[13.5px] text-[#5A6B82] mt-1.5 max-w-[360px]">
                {t("Try removing a filter or broadening your search to discover more trainers.")}
              </p>
              <button
                onClick={clearAll}
                className="mt-5 h-10 px-5 rounded-[8px] text-[13px] font-bold text-white luxury-shadow-sm hover:luxury-shadow-float transition-all duration-400"
                style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #1A3463 100%)` }}
              >
                {t("Reset all filters")}
              </button>
            </motion.div>
          ) : (
            <div className={`grid gap-5 auto-rows-fr ${isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 min-[1360px]:grid-cols-3"}`}>
              {displayedTrainers.map((trainer, index) => (
                <motion.div
                  key={trainer.uniqueId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <TrainerCard
                    isMobile={isMobile}
                    trainer={trainer}
                    onViewProfile={() => setSelectedTrainerId(trainer.id)}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {hasMore && displayedTrainers.length > 0 && (
            <div ref={ref} className="flex items-center justify-center gap-2 py-10 text-[12px] font-semibold text-[#7B8DAA]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] animate-bounce [animation-delay:-0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] animate-bounce [animation-delay:-0.1s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] animate-bounce" />
            </div>
          )}
          {!hasMore && displayedTrainers.length > 0 && (
            <div className="flex items-center gap-4 py-10">
              <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#0B1D3A]/10" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7B8DAA]">{t("You've seen all trainers")}</span>
              <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#0B1D3A]/10" />
            </div>
          )}
        </div>
      </div>

      <Footer isMobile={isMobile} />
    </div>
  );
}
