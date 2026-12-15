import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import type { Language } from "../../context/LanguageContext";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, type PlanTabKey } from "./types";

interface TimelineItem {
  date: string;
  text: string;
}

interface PlanTabData {
  key: PlanTabKey;
  label: string;
  ctaLabel: string;
  items: TimelineItem[];
}

interface LaunchPlanContent {
  title: string;
  closeLabel: string;
  note: string;
  tabs: PlanTabData[];
}

const LAUNCH_PLAN_DATA: Record<Language, LaunchPlanContent> = {
  en: {
    title: "FARE launch plan",
    closeLabel: "Close",
    note: "Each date shows when a feature opens. It stays open after that.",
    tabs: [
      {
        key: "professionals",
        label: "RE Professionals",
        ctaLabel: "Create your free profile",
        items: [
          { date: "23 Dec 2026", text: "Register and create your free profile. RE Fundamentals quizzes open." },
          { date: "5 Jan 2027", text: "Quiz: Approval authorities" },
          { date: "12 Jan", text: "Quiz: RERA and legal documents" },
          { date: "15 Jan", text: "Daily habit builder, digital sales planner and video pitch for your profile" },
          { date: "18 Jan", text: "Game: Fix Your Sales Funnel" },
          { date: "19 Jan", text: "Webinars begin, Monday to Friday. Basic location quizzes open." },
          { date: "26 Jan", text: "Quizzes on top Hyderabad projects" },
          { date: "28 Jan", text: "Game: Crack the Deal" },
          { date: "1 Feb", text: "Job openings and the course calendar" },
          { date: "2 Feb", text: "Advanced quizzes, every Tuesday" },
          { date: "15 Feb", text: "Courses, programs and mock practice" },
        ],
      },
      {
        key: "companies",
        label: "Companies",
        ctaLabel: "Register your company free",
        items: [
          { date: "23 Dec 2026", text: "Register your company. Start training your team on the FARE LMS." },
          { date: "15 Jan 2027", text: "Start posting jobs" },
          { date: "26 Jan", text: "Trainer directory opens. Find a trainer for your team." },
          { date: "1 Feb", text: "Learners see your job openings and apply. Applications come directly to you." },
          { date: "15 Feb", text: "Pre-recorded courses for your team. Mentor learners in mock practice." },
        ],
      },
      {
        key: "trainers",
        label: "Trainers & Coaches",
        ctaLabel: "Register free as a trainer",
        items: [
          { date: "23 Dec 2026", text: "Register and create your directory profile. Use the FARE LMS for your own learners." },
          { date: "26 Jan 2027", text: "Companies can find you in the trainer directory" },
          { date: "1 Feb", text: "See training requirements from companies and respond" },
          { date: "15 Feb", text: "Courses and programs go live for learners" },
        ],
      },
      {
        key: "experts",
        label: "Subject Experts",
        ctaLabel: "Apply free as an expert",
        items: [
          { date: "23 Dec 2026", text: "Apply for your path: mock simulation expert, or expert who wants to become a trainer. Shortlisting follows." },
          { date: "18 Jan 2027", text: "Training begins for shortlisted experts" },
          { date: "1 Feb", text: "Demo practice" },
          { date: "15 Feb", text: "Go live with learners" },
        ],
      },
    ],
  },
  te: {
    title: "FARE Launch Plan",
    closeLabel: "Close",
    note: "ఈ dates నుంచి ఆ features open అవుతాయి. తర్వాత కూడా open గానే ఉంటాయి.",
    tabs: [
      {
        key: "professionals",
        label: "RE Professionals",
        ctaLabel: "Free Profile Create చేయండి",
        items: [
          { date: "23 Dec 2026", text: "Register అయ్యి free profile create చేయండి. RE Fundamentals quizzes open." },
          { date: "5 Jan 2027", text: "Quiz: Approval Authorities" },
          { date: "12 Jan", text: "Quiz: RERA & Legal Documents" },
          { date: "15 Jan", text: "Daily Habit Builder, Digital Sales Planner, మీ profile కి Video Pitch" },
          { date: "18 Jan", text: "Game: Fix Your Sales Funnel" },
          { date: "19 Jan", text: "Webinars start, Monday నుంచి Friday వరకు. Basic location quizzes open." },
          { date: "26 Jan", text: "Top Hyderabad projects మీద quizzes" },
          { date: "28 Jan", text: "Game: Crack the Deal" },
          { date: "1 Feb", text: "Job openings, Course calendar" },
          { date: "2 Feb", text: "Advanced quizzes, ప్రతి Tuesday" },
          { date: "15 Feb", text: "Courses, Programs, Mock Practice" },
        ],
      },
      {
        key: "companies",
        label: "Companies",
        ctaLabel: "Free Company Registration",
        items: [
          { date: "23 Dec 2026", text: "మీ company register చేయండి. FARE LMS లో మీ team ని train చేయడం start చేయండి." },
          { date: "15 Jan 2027", text: "Jobs post చేయడం start చేయండి" },
          { date: "26 Jan", text: "Trainer directory open. మీ team కి trainer ని కనుగొనండి." },
          { date: "1 Feb", text: "Learners మీ job openings చూసి apply చేస్తారు. Applications నేరుగా మీకే వస్తాయి." },
          { date: "15 Feb", text: "మీ team కి pre-recorded courses. Mock practice లో learners కి mentor అవ్వండి." },
        ],
      },
      {
        key: "trainers",
        label: "Trainers & Coaches",
        ctaLabel: "Free Trainer Registration",
        items: [
          { date: "23 Dec 2026", text: "Register అయ్యి directory profile create చేయండి. మీ learners కోసం FARE LMS వాడండి." },
          { date: "26 Jan 2027", text: "Trainer directory లో companies మిమ్మల్ని కనుగొనవచ్చు" },
          { date: "1 Feb", text: "Companies training requirements చూసి respond అవ్వండి" },
          { date: "15 Feb", text: "Learners కోసం courses, programs live" },
        ],
      },
      {
        key: "experts",
        label: "Subject Experts",
        ctaLabel: "Free Expert Registration",
        items: [
          { date: "23 Dec 2026", text: "మీ path కి apply చేయండి: Mock Simulation Expert, లేదా Trainer అవ్వాలనుకునే Expert. తర్వాత shortlisting." },
          { date: "18 Jan 2027", text: "Shortlist అయిన experts కి training start" },
          { date: "1 Feb", text: "Demo Practice" },
          { date: "15 Feb", text: "Learners తో live" },
        ],
      },
    ],
  },
};

const TAB_ICONS: Record<PlanTabKey, typeof WorkOutlineRoundedIcon> = {
  professionals: WorkOutlineRoundedIcon,
  companies: BusinessRoundedIcon,
  trainers: SchoolRoundedIcon,
  experts: PsychologyRoundedIcon,
};

interface LaunchPlanModalProps {
  isOpen: boolean;
  activeTab: PlanTabKey;
  onSelectTab: (tab: PlanTabKey) => void;
  onClose: () => void;
  isMobile?: boolean;
}

export default function LaunchPlanModal({
  isOpen,
  activeTab,
  onSelectTab,
  onClose,
  isMobile = false,
}: LaunchPlanModalProps) {
  const { language } = useLanguage();
  const data = LAUNCH_PLAN_DATA[language];
  const bodyRef = useRef<HTMLDivElement>(null);
  const currentTab = data.tabs.find((t) => t.key === activeTab) || data.tabs[0];

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const dir = e.key === "ArrowRight" ? 1 : -1;
      const next = data.tabs[(idx + dir + data.tabs.length) % data.tabs.length];
      onSelectTab(next.key);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fare-launch-plan-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0B1D3A]/70 backdrop-blur-sm p-3 sm:p-5 font-['Outfit']"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              isMobile ? "max-w-[395px] max-h-[82vh]" : "max-w-[740px] max-h-[86vh]"
            } bg-white rounded-[16px] overflow-hidden flex flex-col border border-[#E6EBF3] shadow-[0_24px_80px_-12px_rgba(7,26,73,0.45)]`}
          >
            {/* Header */}
            <div
              className="px-5 sm:px-7 pt-5 sm:pt-6 pb-0 text-white shrink-0 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[60px] pointer-events-none"
                style={{ background: "rgba(201,154,46,0.16)" }}
              />
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-9 h-9 rounded-[10px] inline-flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #E0B550, #B8871F)",
                      color: "#0B1D3A",
                    }}
                  >
                    <EventAvailableRoundedIcon sx={{ fontSize: 20 }} />
                  </span>
                  <h2
                    id="fare-launch-plan-heading"
                    className={`${isMobile ? "text-[22px]" : "text-[26px] sm:text-[28px]"} font-black tracking-tight leading-tight text-white`}
                  >
                    {data.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={data.closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-white/25 bg-white/[0.06] hover:bg-white/15 text-white text-[13.5px] font-bold transition-colors cursor-pointer"
                >
                  <CloseRoundedIcon sx={{ fontSize: 18 }} />
                  <span className="hidden sm:inline">{data.closeLabel}</span>
                </button>
              </div>

              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Choose your role"
                className="relative z-10 flex gap-1.5 overflow-x-auto scrollbar-hide mt-5"
              >
                {data.tabs.map((tab, idx) => {
                  const selected = tab.key === activeTab;
                  const TabIcon = TAB_ICONS[tab.key];
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      id={`tab-${tab.key}`}
                      aria-selected={selected}
                      aria-controls={`panel-${tab.key}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => onSelectTab(tab.key)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`flex-1 min-w-max inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-t-[10px] text-[13.5px] sm:text-[14.5px] font-bold transition-all cursor-pointer ${
                        selected
                          ? "bg-white text-[#0B1D3A] shadow-sm"
                          : "text-white/75 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <TabIcon
                        sx={{ fontSize: 16 }}
                        className={selected ? "text-[#C99A2E]" : "text-white/60"}
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div
              ref={bodyRef}
              className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 bg-[#FAFBFF]"
            >
              <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#475569] mb-5">
                {data.note}
              </p>

              <div
                role="tabpanel"
                id={`panel-${currentTab.key}`}
                aria-labelledby={`tab-${currentTab.key}`}
              >
                <ol className="flex flex-col gap-3 mb-6">
                  {currentTab.items.map((item, i) => (
                    <li
                      key={i}
                      className={`grid ${
                        isMobile
                          ? "grid-cols-1 gap-1"
                          : "grid-cols-[120px_minmax(0,1fr)] gap-4"
                      } items-baseline bg-white border border-[#E6EBF3] rounded-[10px] px-4 py-3 shadow-[0_2px_8px_rgba(11,29,58,0.03)]`}
                    >
                      <span className="font-extrabold text-[14px] text-[#8A5A00] whitespace-nowrap">
                        {item.date}
                      </span>
                      <span className="text-[14.5px] sm:text-[15px] font-medium text-[#0B1D3A] leading-snug">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ol>

                <a
                  href={FARE_LINKS[currentTab.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-[10px] font-bold text-[15px] text-white shadow-[0_10px_28px_-10px_rgba(11,29,58,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    background:
                      "linear-gradient(135deg, #16316A 0%, #0B1D3A 100%)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer pointer-events-none"
                  />
                  <span className="relative z-10">{currentTab.ctaLabel}</span>
                  <ArrowForwardRoundedIcon
                    sx={{ fontSize: 18 }}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
