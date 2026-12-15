import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import BusinessRoundedIcon from "@mui/icons-material/BusinessRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import type { Language } from "../../context/LanguageContext";
import { useLanguage } from "../../context/LanguageContext";
import { FARE_LINKS, type PlanTabKey } from "./types";
import { NavyButton } from "./primitives";
import { LAUNCH_ISO, useCountdown } from "./tokens";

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
  countdownLabel: string;
  tabs: PlanTabData[];
}

const LAUNCH_PLAN_DATA: Record<Language, LaunchPlanContent> = {
  en: {
    title: "FARE launch plan",
    closeLabel: "Close",
    note: "Each date shows when a feature opens. It stays open after that.",
    countdownLabel: "First wave opens in",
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
    countdownLabel: "మొదటి దశ ప్రారంభం",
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
  const countdown = useCountdown(LAUNCH_ISO);
  const currentTab = data.tabs.find((t) => t.key === activeTab) || data.tabs[0];

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [activeTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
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
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#0B1D3A]/75 backdrop-blur-md p-3 sm:p-5 font-['Outfit']"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${
              isMobile ? "max-w-[398px] max-h-[84vh]" : "max-w-[760px] max-h-[88vh]"
            } bg-white rounded-[4px] overflow-hidden flex flex-col border border-white/20 shadow-[0_28px_84px_-12px_rgba(7,26,73,0.55)]`}
          >
            {/* Header */}
            <div
              className="px-5 sm:px-7 pt-5 sm:pt-6 pb-0 text-white shrink-0 relative overflow-hidden"
              style={{
                background:
                  "radial-gradient(ellipse at 85% 15%, rgba(201,154,46,0.22), transparent 55%), linear-gradient(135deg, #071A49 0%, #0B1D3A 55%, #16316A 100%)",
              }}
            >
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-10 h-10 rounded-[4px] inline-flex items-center justify-center shrink-0 shadow-md"
                    style={{
                      background: "linear-gradient(135deg, #E4C46A, #B8871F)",
                      color: "#0B1D3A",
                    }}
                  >
                    <EventAvailableRoundedIcon sx={{ fontSize: 21 }} />
                  </span>
                  <div>
                    <h2
                      id="fare-launch-plan-heading"
                      className={`${
                        isMobile ? "text-[20px]" : "text-[25px] sm:text-[27px]"
                      } font-black tracking-tight leading-tight text-white`}
                    >
                      {data.title}
                    </h2>
                    {!countdown.done && (
                      <div className="flex items-center gap-1.5 mt-0.5 text-[11.5px] font-semibold text-[#E4C46A]">
                        <ScheduleRoundedIcon sx={{ fontSize: 13 }} />
                        <span>
                          {data.countdownLabel}: {countdown.days}d {countdown.hours}h{" "}
                          {countdown.minutes}m
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={data.closeLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[4px] border border-white/25 bg-white/[0.08] hover:bg-white/15 text-white text-[13px] font-bold transition-colors cursor-pointer"
                >
                  <CloseRoundedIcon sx={{ fontSize: 18 }} />
                  <span className="hidden sm:inline">{data.closeLabel}</span>
                </button>
              </div>

              {/* Animated Role Tabs */}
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
                      className={`relative flex-1 min-w-max inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-t-[4px] text-[13px] sm:text-[14px] font-bold transition-colors cursor-pointer ${
                        selected ? "text-[#0B1D3A]" : "text-white/75 hover:text-white"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="h3-modal-tab-bg"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 bg-[#FAFBFF] rounded-t-[4px]"
                        />
                      )}
                      <TabIcon
                        sx={{ fontSize: 16 }}
                        className={`relative z-10 ${
                          selected ? "text-[#C99A2E]" : "text-white/60"
                        }`}
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body with Timeline Rail */}
            <div
              ref={bodyRef}
              className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 bg-[#FAFBFF]"
            >
              <p className="text-[14px] sm:text-[15px] font-medium text-[#546175] mb-5">
                {data.note}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.key}
                  role="tabpanel"
                  id={`panel-${currentTab.key}`}
                  aria-labelledby={`tab-${currentTab.key}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <ol className="relative flex flex-col gap-2.5 mb-6 pl-5 before:content-[''] before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[#C99A2E] before:via-[#DDEAFF] before:to-[#C99A2E]/30">
                    {currentTab.items.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className={`relative grid ${
                          isMobile
                            ? "grid-cols-1 gap-0.5"
                            : "grid-cols-[118px_minmax(0,1fr)] gap-4"
                        } items-baseline bg-white border border-[#E6EBF3] hover:border-[#C99A2E]/40 rounded-[4px] px-4 py-3 shadow-[0_2px_8px_rgba(11,29,58,0.03)] transition-colors`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[18px] top-4 w-3 h-3 rounded-full border-2 border-white shadow-xs ${
                            i === 0 ? "bg-[#C99A2E] ring-4 ring-[#C99A2E]/20" : "bg-[#16316A]"
                          }`}
                        />
                        <span className="font-extrabold text-[13.5px] text-[#AA7A20] whitespace-nowrap">
                          {item.date}
                        </span>
                        <span className="text-[14px] sm:text-[14.5px] font-medium text-[#0B1D3A] leading-snug">
                          {item.text}
                        </span>
                      </motion.li>
                    ))}
                  </ol>

                  <NavyButton href={FARE_LINKS[currentTab.key]} full mobile={isMobile}>
                    {currentTab.ctaLabel}
                  </NavyButton>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
