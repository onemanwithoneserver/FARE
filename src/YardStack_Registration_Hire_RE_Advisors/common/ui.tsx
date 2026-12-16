import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import AddHomeWorkRoundedIcon from "@mui/icons-material/AddHomeWorkRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DomainVerificationRoundedIcon from "@mui/icons-material/DomainVerificationRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import MapsHomeWorkRoundedIcon from "@mui/icons-material/MapsHomeWorkRounded";
import RealEstateAgentRoundedIcon from "@mui/icons-material/RealEstateAgentRounded";
import type { PlatformKey, SelectOption } from "./types";
import { PLATFORM_ORDER, PLATFORMS } from "./platforms";
import { Icon3D, PlatformIcon, type Icon3DTone } from "./icons";
import { GoldBar } from "../../Home-03/common/primitives";

const STEP_ITEMS: readonly {
  id: number;
  label: string;
  hint: string;
  icon: typeof AddHomeWorkRoundedIcon;
  tone: Icon3DTone;
}[] = [
    { id: 0, label: "Account", hint: "Create your login", icon: AddHomeWorkRoundedIcon, tone: "indigo" },
    { id: 1, label: "Verify", hint: "Confirm your mobile", icon: DomainVerificationRoundedIcon, tone: "cyan" },
    { id: 2, label: "Intent", hint: "Choose your goal", icon: MapsHomeWorkRoundedIcon, tone: "violet" },
    { id: 3, label: "Profile", hint: "Tell us who you are", icon: RealEstateAgentRoundedIcon, tone: "navy" },
    { id: 4, label: "Setup", hint: "Launch your workspace", icon: KeyRoundedIcon, tone: "amber" },
  ];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function StepHeader({
  title,
  subtitle,
  mobile = false,
}: {
  title: string;
  subtitle?: string;
  mobile?: boolean;
}) {
  return (
    <header className={mobile ? "mb-5" : "mb-6"}>
      <h1
        className={`font-black text-[#0B1D3A] ${mobile
            ? "text-[21px] leading-tight tracking-[-0.02em]"
            : "text-[27px] lg:text-[30px] leading-[1.12] tracking-[-0.025em]"
          }`}
      >
        {title}
      </h1>
      <div className={mobile ? "mt-2 mb-2.5" : "mt-3 mb-3"}>
        <GoldBar center={false} mobile={mobile} />
      </div>
      {subtitle && (
        <p
          className={`font-medium text-[#546175] leading-relaxed ${mobile ? "text-[13px]" : "text-[14.5px] max-w-[620px]"
            }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}

export function TagBadge({
  variant,
  children,
}: {
  variant: "profile" | "role" | "neutral";
  children: ReactNode;
}) {
  const tone =
    variant === "profile"
      ? "text-[#1D4ED8]"
      : variant === "role"
        ? "text-[#8A5A00]"
        : "text-[#475569]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.08em] leading-snug ${tone}`}
    >
      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {children}
    </span>
  );
}

export function InfoNote({
  children,
  tone = "slate",
}: {
  children: ReactNode;
  tone?: "slate" | "gold";
}) {
  const cls =
    tone === "gold"
      ? "border-[#C99A2E] text-[#6F4B08]"
      : "border-[#CBD5E1] text-[#475569]";
  return (
    <p className={`pl-3 border-l-2 text-[12.5px] font-medium leading-relaxed ${cls}`}>
      {children}
    </p>
  );
}

export function ErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      role="alert"
      className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-[4px] bg-[#FFF1F2] text-[#BE123C] text-[12.5px] font-semibold mt-5"
    >
      <ErrorOutlineRoundedIcon sx={{ fontSize: 16 }} className="shrink-0 mt-0.5" />
      <span>{message}</span>
    </motion.div>
  );
}

const FIELD_BASE =
  "w-full h-10.5 rounded-[4px] border border-[#D5DDE9] bg-[#FBFCFE] text-[13.5px] font-medium text-[#0B1D3A] placeholder:text-[#94A3B8] hover:border-[#B6C2D3] focus:outline-none focus:bg-white focus:border-[#C99A2E] focus:ring-4 focus:ring-[#C99A2E]/15 transition-all";

export function FieldLabel({
  htmlFor,
  label,
  required,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="text-[12.5px] font-bold text-[#0B1D3A] flex items-center gap-1"
    >
      <span>{label}</span>
      {required && <span className="text-[#C99A2E]">*</span>}
    </label>
  );
}

export function FieldInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength,
  required,
  hint,
  icon,
  inputClassName = "",
  widthClassName = "w-full",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
  required?: boolean;
  hint?: string;
  icon?: ReactNode;
  inputClassName?: string;
  widthClassName?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 group ${widthClassName}`}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <div className="relative flex items-center">
        {icon && (
          <span className="absolute left-3.5 text-[#94A3B8] group-focus-within:text-[#C99A2E] transition-colors pointer-events-none flex items-center">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${FIELD_BASE} ${icon ? "pl-10" : "pl-3.5"} pr-3.5 ${inputClassName}`}
        />
      </div>
      {hint && <p className="text-[11.5px] font-medium text-[#64748B]">{hint}</p>}
    </div>
  );
}

export function OtpPinInput({
  id,
  label,
  value,
  onChange,
  length = 6,
  required,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  length?: number;
  required?: boolean;
  hint?: string;
}) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const chars = Array.from({ length }, (_, idx) => value[idx] ?? "");

  const updateAt = (index: number, char: string) => {
    const next = [...chars];
    next[index] = char;
    onChange(next.join("").slice(0, length));
  };

  const handleDigitChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\s+/g, "");
    if (!cleaned) {
      updateAt(index, "");
      return;
    }
    if (cleaned.length > 1) {
      onChange(cleaned.slice(0, length));
      const focusIdx = Math.min(cleaned.length, length - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }
    updateAt(index, cleaned);
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (chars[index]) {
        updateAt(index, "");
      } else if (index > 0) {
        updateAt(index - 1, "");
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <FieldLabel htmlFor={`${id}-0`} label={label} required={required} />
      <div className="flex items-center gap-2 sm:gap-2.5">
        {chars.map((char, idx) => (
          <input
            key={`${id}-${idx}`}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            id={`${id}-${idx}`}
            type="text"
            inputMode="numeric"
            autoComplete={idx === 0 ? "one-time-code" : "off"}
            maxLength={length}
            aria-label={`${label} digit ${idx + 1}`}
            value={char}
            placeholder="•"
            onChange={(e) => handleDigitChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onFocus={(e) => e.currentTarget.select()}
            className={`w-11 h-12 sm:w-12 sm:h-13 rounded-[4px] border text-center text-[18px] font-extrabold transition-all focus:outline-none focus:bg-white focus:border-[#C99A2E] focus:ring-4 focus:ring-[#C99A2E]/15 placeholder:text-[#CBD5E1] ${char
                ? "border-[#C99A2E]/70 bg-[#FFFDF7] text-[#0B1D3A]"
                : "border-[#D5DDE9] bg-[#FBFCFE] text-[#0B1D3A] hover:border-[#B6C2D3]"
              }`}
          />
        ))}
      </div>
      {hint && <p className="text-[12px] font-medium text-[#64748B]">{hint}</p>}
    </div>
  );
}

export function ModernSelect({
  id,
  value,
  onChange,
  options,
  ariaLabel,
  icon,
  className = "",
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  ariaLabel?: string;
  icon?: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const [menuPos, setMenuPos] = useState<{
    top: number;
    left: number;
    width: number;
    openUp: boolean;
  } | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOpt = selectedIndex >= 0 ? options[selectedIndex] : options[0];
  const isPlaceholder = !value && selectedOpt?.value === "";

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const estimatedHeight = Math.min(options.length * 40 + 12, 268);
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUp = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;
    const menuWidth = Math.max(rect.width, 200);
    const clampedLeft = Math.min(rect.left, Math.max(12, window.innerWidth - menuWidth - 12));

    setMenuPos({
      top: openUp ? rect.top - 6 : rect.bottom + 6,
      left: clampedLeft,
      width: menuWidth,
      openUp,
    });
  }, [options.length]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || listRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    const handleScroll = (e: Event) => {
      if (listRef.current && e.target instanceof Node && listRef.current.contains(e.target)) {
        return;
      }
      setOpen(false);
    };

    const handleResize = () => updatePosition();

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, [open, updatePosition]);

  const toggleOpen = () => {
    if (!open) {
      setHighlighted(selectedIndex >= 0 ? selectedIndex : 0);
    }
    setOpen((prev) => !prev);
  };

  const handleSelect = (opt: SelectOption) => {
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setHighlighted(selectedIndex >= 0 ? selectedIndex : 0);
        setOpen(true);
      } else {
        setHighlighted((prev) => Math.min(options.length - 1, prev + 1));
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setHighlighted(selectedIndex >= 0 ? selectedIndex : 0);
        setOpen(true);
      } else {
        setHighlighted((prev) => Math.max(0, prev - 1));
      }
    } else if (e.key === "Enter" || e.key === " ") {
      if (open) {
        e.preventDefault();
        const opt = options[highlighted];
        if (opt) handleSelect(opt);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
      }
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={toggleOpen}
        onKeyDown={handleKeyDown}
        className={`group/sel w-full h-10.5 flex items-center justify-between gap-2 rounded-[4px] border px-3 text-left text-[13.5px] transition-all cursor-pointer ${open
            ? "border-[#C99A2E] bg-white ring-4 ring-[#C99A2E]/15"
            : "border-[#D5DDE9] bg-[#FBFCFE] hover:border-[#B6C2D3]"
          } ${className}`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {icon && (
            <span
              className={`shrink-0 inline-flex transition-colors ${open ? "text-[#C99A2E]" : "text-[#94A3B8] group-hover/sel:text-[#0B1D3A]"
                }`}
            >
              {icon}
            </span>
          )}
          <span
            className={`truncate ${isPlaceholder ? "text-[#94A3B8] font-medium" : "text-[#0B1D3A] font-semibold"
              }`}
          >
            {selectedOpt?.label ?? ""}
          </span>
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className={`shrink-0 inline-flex transition-colors ${open ? "text-[#C99A2E]" : "text-[#64748B]"
            }`}
        >
          <KeyboardArrowDownRoundedIcon sx={{ fontSize: 19 }} />
        </motion.span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && menuPos && (
      <motion.ul
        role="listbox"
        ref={listRef}
        id={listboxId}
        initial={{ opacity: 0, y: menuPos.openUp ? 4 : -4, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: menuPos.openUp ? 4 : -4, scale: 0.985 }}
        transition={{ duration: 0.14, ease: EASE_OUT }}
                style={{
                  position: "fixed",
                  top: menuPos.top,
                  left: menuPos.left,
                  width: menuPos.width,
                  transform: menuPos.openUp ? "translateY(-100%)" : undefined,
                  zIndex: 9999,
                }}
                className="max-h-[260px] overflow-y-auto scrollbar-hide rounded-[4px] border border-[#DCE5F2] bg-white p-1.5 shadow-[0_20px_44px_-12px_rgba(11,29,58,0.26)]"
              >
                {options.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = idx === highlighted;
                  const isEmptyPlaceholder = opt.value === "" && idx === 0;
                  return (
                    <li
                      key={`${opt.value}-${opt.label}`}
                      role="option"
                      aria-selected={isSelected}
                      onPointerEnter={() => setHighlighted(idx)}
                      onClick={() => handleSelect(opt)}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[2px] text-[13px] cursor-pointer transition-colors ${isSelected
                          ? "bg-[#FBF5E7] text-[#0B1D3A] font-bold"
                          : isHighlighted
                            ? "bg-[#F4F7FC] text-[#0B1D3A] font-medium"
                            : isEmptyPlaceholder
                              ? "text-[#94A3B8] font-medium"
                              : "text-[#334155] font-medium"
                        }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && (
                        <CheckRoundedIcon
                          sx={{ fontSize: 15 }}
                          className="shrink-0 text-[#C99A2E]"
                        />
                      )}
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

export function FieldSelect({
  id,
  label,
  value,
  onChange,
  options,
  required,
  ariaLabel,
  icon,
  widthClassName = "w-full",
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  required?: boolean;
  ariaLabel?: string;
  icon?: ReactNode;
  widthClassName?: string;
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${widthClassName}`}>
      {label && <FieldLabel htmlFor={id} label={label} required={required} />}
      <ModernSelect
        id={id}
        ariaLabel={ariaLabel ?? label}
        value={value}
        onChange={onChange}
        options={options}
        icon={icon}
      />
    </div>
  );
}

export function ChoiceCard({
  selected,
  onClick,
  title,
  description,
  tags,
  icon,
  multi = false,
}: {
  selected: boolean;
  onClick?: () => void;
  title: string;
  description?: string;
  tags?: ReactNode;
  icon?: ReactNode;
  multi?: boolean;
}) {
  return (
    <motion.button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      whileTap={onClick ? { scale: 0.99 } : undefined}
      className={`group relative w-full text-left flex items-start gap-3.5 px-4 py-3.5 rounded-[4px] transition-colors duration-200 ${onClick ? "cursor-pointer" : "cursor-default"
        } ${selected
          ? "bg-[#FBF5E7] shadow-[inset_0_0_0_1.5px_rgba(201,154,46,0.65)]"
          : "bg-[#F7F9FC] hover:bg-[#F0F4FA]"
        }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 w-5 h-5 shrink-0 inline-flex items-center justify-center border-2 transition-colors duration-200 ${multi ? "rounded-[4px]" : "rounded-full"
          } ${selected
            ? "border-[#C99A2E] bg-[#C99A2E] text-white"
            : "border-[#CBD5E1] bg-white group-hover:border-[#94A3B8]"
          }`}
      >
        <motion.span
          initial={false}
          animate={{ scale: selected ? 1 : 0.6, opacity: selected ? 1 : 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT }}
          className="inline-flex"
        >
          <CheckRoundedIcon sx={{ fontSize: 13 }} />
        </motion.span>
      </span>

      <span className="min-w-0 flex-1">
        <strong className="block text-[14px] font-extrabold text-[#0B1D3A] leading-snug">
          {title}
        </strong>
        {description && (
          <span className="block text-[12.5px] font-medium text-[#546175] leading-relaxed mt-1">
            {description}
          </span>
        )}
        {tags && <span className="flex flex-wrap gap-x-4 gap-y-1 mt-2">{tags}</span>}
      </span>

      {icon && (
        <span
          className={`inline-flex shrink-0 mt-0.5 transition-colors duration-200 ${selected ? "text-[#C99A2E]" : "text-[#A3B1C6] group-hover:text-[#64748B]"
            }`}
        >
          {icon}
        </span>
      )}
    </motion.button>
  );
}

export function StepActions({
  onBack,
  backLabel = "Back",
  onNext,
  nextLabel,
  mobile = false,
}: {
  onBack?: () => void;
  backLabel?: string;
  onNext: () => void;
  nextLabel: string;
  mobile?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 pt-5 mt-6  ${onBack ? "justify-between" : "justify-end"
        }`}
    >
      {onBack && (
        <motion.button
          type="button"
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.985 }}
          onClick={onBack}
          className={`inline-flex items-center justify-center gap-1.5 h-11 rounded-[4px] text-[#475569] hover:text-[#0B1D3A] hover:bg-[#F2F5FA] text-[13.5px] font-bold transition-colors cursor-pointer shrink-0 ${mobile ? "px-3.5" : "px-4"
            }`}
        >
          <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
          <span>{backLabel}</span>
        </motion.button>
      )}

      <motion.button
        type="button"
        whileHover={{ y: -1.5 }}
        whileTap={{ scale: 0.985 }}
        onClick={onNext}
        className={`group relative overflow-hidden inline-flex items-center justify-center gap-1.5 rounded-[4px] border border-[#B8871F]/35 text-[13.5px] font-extrabold text-[#0B1D3A] cursor-pointer shrink-0 ${mobile ? "h-10 px-4" : "h-10.5 px-4.5"
          }`}
        style={{
          background:
            "linear-gradient(135deg, #F3D683 0%, #D5AA45 55%, #C49328 100%)",
          boxShadow:
            "0 8px 18px -6px rgba(169,120,24,0.42), inset 0 1px 0 rgba(255,255,255,0.5)",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out pointer-events-none"
        />
        <span className="relative whitespace-nowrap">{nextLabel}</span>
        <span className="relative inline-flex w-4 h-4 text-[#0B1D3A] items-center justify-center shrink-0">
          <ChevronRightRoundedIcon
            sx={{ fontSize: 17 }}
            className="absolute transition-all duration-200 opacity-100 group-hover:opacity-0 group-hover:translate-x-1"
          />
          <ArrowForwardRoundedIcon
            sx={{ fontSize: 15 }}
            className="absolute transition-all duration-200 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
          />
        </span>
      </motion.button>
    </div>
  );
}

export function PlatformTabsBar({
  activePlatform,
  onSelect,
  mobile = false,
}: {
  activePlatform: PlatformKey;
  onSelect: (key: PlatformKey) => void;
  mobile?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      role="tablist"
      aria-label="Choose platform"
      className={`p-1 rounded-[4px] bg-[#F2F5FA] mb-6 flex items-center gap-0.5 overflow-x-auto scrollbar-hide ${mobile ? "" : "lg:justify-between"
        }`}
    >
      {PLATFORM_ORDER.map((key) => {
        const cfg = PLATFORMS[key];
        const isActive = key === activePlatform;
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(key)}
            className={`relative inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-[4px] text-[11.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${isActive
                ? "text-white"
                : "text-[#546175] hover:text-[#0B1D3A] hover:bg-white/60"
              }`}
          >
            {isActive && (
              <motion.span
                layoutId={mobile ? "ysPlatTabMob" : "ysPlatTabDesk"}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="absolute inset-0 rounded-[4px] bg-[#0B1D3A] shadow-[0_6px_14px_-6px_rgba(11,29,58,0.55)]"
              />
            )}
            <span
              className={`relative z-10 inline-flex ${isActive ? "text-[#E4C46A]" : "text-[#94A3B8]"
                }`}
            >
              <PlatformIcon platform={key} size={13} />
            </span>
            <span className="relative z-10">{cfg.tabLabel}</span>
          </button>
        );
      })}
    </motion.div>
  );
}

function StepConnector({
  filled,
  travelling,
  mobile,
}: {
  filled: boolean;
  travelling: boolean;
  mobile: boolean;
}) {
  return (
    <li
      aria-hidden="true"
      className={`flex-1 relative h-[3px] rounded-full bg-gradient-to-r from-[#E2E8F0] via-[#EBF0F7] to-[#E2E8F0] overflow-hidden ${mobile ? "mx-1.5" : "mx-3 lg:mx-4"
        }`}
    >
      <motion.span
        className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#10B981] via-[#C99A2E] to-[#E4C46A] will-change-transform"
        initial={false}
        animate={{ scaleX: filled ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE_OUT }}
      />
      {travelling && (
        <motion.span
          className="absolute inset-y-0 left-0 w-10 rounded-full bg-gradient-to-r from-transparent via-[#C99A2E]/75 to-transparent will-change-transform"
          animate={{ x: ["-40px", "180px"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </li>
  );
}

export function RegistrationStepper({
  currentStep,
  onStepClick,
  mobile = false,
}: {
  currentStep: number;
  onStepClick?: (step: number) => void;
  mobile?: boolean;
}) {
  const lastIndex = STEP_ITEMS.length - 1;
  const tileSize = mobile ? 36 : 48;
  const activeItem = STEP_ITEMS[Math.min(currentStep, lastIndex)];
  const allDone = currentStep > lastIndex;

  return (
    <motion.nav
      aria-label="Registration progress"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE_OUT }}
      className={`w-full rounded-[4px] bg-white shadow-[0_18px_44px_-18px_rgba(11,29,58,0.24)] ${mobile ? "px-4 py-3.5" : "px-6 lg:px-8 py-4"
        }`}
    >
      <ol className="flex items-center">
        {STEP_ITEMS.map((s, index) => {
          const isActive = currentStep === s.id;
          const isCompleted = currentStep > s.id;
          const canJump = isCompleted && Boolean(onStepClick);

          return (
            <Fragment key={s.id}>
              <li className="shrink-0">
                <button
                  type="button"
                  disabled={!canJump}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${s.id + 1}: ${s.label}`}
                  onClick={() => canJump && onStepClick?.(s.id)}
                  className={`group relative inline-flex items-center gap-3 rounded-[4px] transition-colors ${mobile ? "" : "py-1 px-1.5"
                    } ${canJump ? "cursor-pointer" : "cursor-default"}`}
                >
                  <span className="relative inline-flex shrink-0">
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute -inset-1 rounded-[4px] bg-[#C99A2E]/18"
                        animate={{ opacity: [0.65, 0.25, 0.65] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                    <motion.span
                      initial={false}
                      animate={{
                        scale: isActive ? 1.05 : 0.96,
                        y: isActive ? -1 : 0,
                      }}
                      whileHover={{ y: -1.5, scale: isActive ? 1.06 : 1 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className={`relative inline-flex transition-opacity duration-200 ${isActive || isCompleted
                          ? "opacity-100"
                          : "opacity-85 group-hover:opacity-100"
                        }`}
                    >
                      <Icon3D
                        icon={isCompleted ? CheckRoundedIcon : s.icon}
                        tone={isActive ? "gold" : isCompleted ? "emerald" : s.tone}
                        size={tileSize}
                      />
                    </motion.span>
                  </span>

                  {!mobile && (
                    <span
                      className={`text-left leading-none ${isActive ? "block" : "hidden lg:block"
                        }`}
                    >
                      <span
                        className={`block text-[10px] font-extrabold uppercase tracking-[0.17em] ${isActive
                            ? "text-[#C99A2E]"
                            : isCompleted
                              ? "text-[#059669]"
                              : "text-[#64748B]"
                          }`}
                      >
                        Step 0{s.id + 1}
                      </span>
                      <span
                        className={`block text-[15px] font-extrabold mt-1 whitespace-nowrap ${isActive
                            ? "text-[#0B1D3A]"
                            : isCompleted
                              ? "text-[#0B1D3A]"
                              : "text-[#334155]"
                          }`}
                      >
                        {s.label}
                      </span>
                      <span
                        className={`hidden xl:block text-[11.5px] font-medium mt-1 whitespace-nowrap ${isActive ? "text-[#546175]" : "text-[#64748B]"
                          }`}
                      >
                        {s.hint}
                      </span>
                    </span>
                  )}

                  {!mobile && isActive && (
                    <motion.span
                      layoutId="ysActiveStepBar"
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                      aria-hidden="true"
                      className="hidden lg:block absolute -bottom-1.5 left-1.5 right-1.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E] via-[#E4C46A] to-[#C99A2E]"
                    />
                  )}
                </button>
              </li>

              {index < lastIndex && (
                <StepConnector
                  filled={currentStep > s.id}
                  travelling={isActive}
                  mobile={mobile}
                />
              )}
            </Fragment>
          );
        })}
      </ol>

      {mobile && (
        <motion.div
          key={allDone ? "done" : activeItem.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="mt-3.5 pt-3 border-t border-[#EDF1F6] flex items-center justify-between gap-3"
        >
          <span className="min-w-0">
            <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C99A2E]">
              {allDone ? "Complete" : `Step 0${activeItem.id + 1} of 05`}
            </span>
            <span className="block text-[15px] font-extrabold text-[#0B1D3A] mt-0.5 truncate">
              {allDone ? "Workspace ready" : activeItem.label}
            </span>
          </span>
          {!allDone && (
            <span className="text-[11.5px] font-medium text-[#64748B] text-right shrink-0">
              {activeItem.hint}
            </span>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
