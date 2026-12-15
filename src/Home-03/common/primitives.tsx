import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { GOLD, IN_VIEW, NAVY, reveal, revealScale, sequence } from "./tokens";
import "./home03.css";

export function Eyebrow({
  children,
  icon,
  dark = false,
  center = false,
  telugu = false,
  mobile = false,
}: {
  children: ReactNode;
  icon?: ReactNode;
  dark?: boolean;
  center?: boolean;
  telugu?: boolean;
  mobile?: boolean;
}) {
  return (
    <motion.div
      variants={reveal}
      className={`flex ${center ? "justify-center" : "justify-start"}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border ${
          mobile ? "pl-1.5 pr-3.5 py-1" : "pl-1.5 pr-4 py-1.5"
        } ${
          dark
            ? "bg-white/[0.07] border-white/15 backdrop-blur-md text-white/90"
            : "bg-white border-[#E4EAF4] shadow-[0_2px_10px_rgba(11,29,58,0.05)] text-[#0B1D3A]/80"
        }`}
      >
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center rounded-full text-white shrink-0 ${
            mobile ? "w-5 h-5" : "w-6 h-6"
          }`}
          style={{
            background: "linear-gradient(135deg, #E0B550 0%, #B8871F 100%)",
            boxShadow: "0 4px 10px -2px rgba(201,154,46,0.45)",
          }}
        >
          {icon ?? <AutoAwesomeRoundedIcon sx={{ fontSize: mobile ? 12 : 13 }} />}
        </span>
        <span
          className={`font-bold leading-none ${
            telugu
              ? mobile
                ? "text-[11.5px] tracking-normal"
                : "text-[12.5px] tracking-normal"
              : mobile
                ? "text-[10px] tracking-[0.14em] uppercase"
                : "text-[11px] tracking-[0.17em] uppercase"
          }`}
        >
          {children}
        </span>
      </span>
    </motion.div>
  );
}

export function GoldText({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`font-black bg-clip-text text-transparent animate-gradient-x ${
        light
          ? "bg-gradient-to-r from-[#D5AA45] via-[#F5D98B] to-[#D5AA45]"
          : "bg-gradient-to-r from-[#AA7A20] via-[#D7AD58] to-[#AA7A20]"
      }`}
      style={{ WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}
    >
      {children}
    </span>
  );
}

export function GoldUnderline({
  width = "42%",
  delay = 0.35,
}: {
  width?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute left-0 -bottom-1 h-[2.5px] rounded-full bg-gradient-to-r from-[#C99A2E]/90 via-[#E2C068]/70 to-transparent pointer-events-none"
      style={{ width, transformOrigin: "left" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7, ease: "easeOut" }}
    />
  );
}

export function GoldBar({
  center = true,
  mobile = false,
}: {
  center?: boolean;
  mobile?: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`block h-[2px] rounded-full bg-[#C99A2E] ${
        mobile ? "w-12" : "w-16"
      } ${center ? "mx-auto origin-center" : "origin-left"}`}
    />
  );
}

export function SectionHeading({
  eyebrow,
  icon,
  lead,
  accent,
  telugu = false,
  dark = false,
  mobile = false,
  align = "center",
  compact = false,
}: {
  eyebrow: string;
  icon?: ReactNode;
  lead: string;
  accent?: string;
  telugu?: boolean;
  dark?: boolean;
  mobile?: boolean;
  align?: "center" | "left";
  compact?: boolean;
}) {
  const center = align === "center";
  const titleSize = mobile
    ? telugu
      ? "text-[1.6rem] leading-[1.34]"
      : "text-[1.85rem] leading-[1.12]"
    : compact
      ? telugu
        ? "text-[1.95rem] lg:text-[2.45rem] leading-[1.3]"
        : "text-[2.15rem] lg:text-[2.75rem] leading-[1.1]"
      : telugu
        ? "text-[2.05rem] lg:text-[2.65rem] leading-[1.32]"
        : "text-[2.25rem] lg:text-[2.95rem] leading-[1.1]";

  return (
    <motion.div
      variants={sequence}
      initial="hidden"
      whileInView="visible"
      viewport={IN_VIEW}
      className={`flex flex-col ${
        center
          ? "items-center text-center mx-auto max-w-[860px]"
          : "items-start text-left max-w-[760px]"
      } ${mobile ? "mb-7" : compact ? "mb-8" : "mb-10"}`}
    >
      <div className={mobile ? "mb-2.5" : "mb-3.5"}>
        <Eyebrow
          icon={icon}
          dark={dark}
          center={center}
          telugu={telugu}
          mobile={mobile}
        >
          {eyebrow}
        </Eyebrow>
      </div>

      <motion.h2
        variants={reveal}
        className={`font-black tracking-[-0.025em] ${titleSize} ${
          dark ? "text-white" : "text-[#0B1D3A]"
        } mb-3.5`}
      >
        {lead}
        {accent && <GoldText light={dark}>{accent}</GoldText>}
      </motion.h2>

      <GoldBar center={center} mobile={mobile} />
    </motion.div>
  );
}

export function AccentHairline({
  color = "#C99A2E",
}: {
  color?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none z-20"
      style={{ backgroundColor: color }}
    />
  );
}

/**
 * Crafted speech-bubble message shape with seamless geometric pointer tails.
 * - "down-left" / "down-right": speech tail points downward to a standing speaker below.
 * - "chat-left" / "chat-right": speech tail sits on bottom corner for chat threads.
 */
export function MessageBubble({
  children,
  variant = "customer",
  tail = "chat-left",
  speaker,
  icon,
  className = "",
  compact = false,
}: {
  children: ReactNode;
  variant?: "customer" | "agent";
  tail?: "down-left" | "down-right" | "chat-left" | "chat-right";
  speaker?: string;
  icon?: ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const isAgent = variant === "agent";
  const fill = isAgent ? "#E4C46A" : "#FFFFFF";
  const stroke = isAgent ? "#C99A2E" : "#DCE5F2";

  return (
    <div
      className={`relative ${className}`}
      style={{
        filter: isAgent
          ? "drop-shadow(0 10px 22px rgba(11, 29, 58, 0.22))"
          : "drop-shadow(0 8px 20px rgba(11, 29, 58, 0.14))",
      }}
    >
      <div
        className={`relative rounded-[4px] border ${
          compact ? "px-3 py-2 text-[12.5px]" : "px-4 py-3 text-[14.5px] lg:text-[15.5px]"
        } leading-snug ${
          isAgent
            ? "text-[#0B1D3A] font-extrabold border-[#C99A2E]"
            : "bg-white text-[#0B1D3A] font-bold border-[#DCE5F2]"
        }`}
        style={
          isAgent
            ? {
                background:
                  "linear-gradient(135deg, #F3D98B 0%, #E4C46A 58%, #D8AF4B 100%)",
              }
            : undefined
        }
      >
        {speaker && (
          <span
            className={`block text-[9.5px] font-extrabold uppercase tracking-[0.14em] mb-0.5 ${
              isAgent ? "text-[#785106]" : "text-[#64748B]"
            }`}
          >
            {speaker}
          </span>
        )}
        <div className="flex items-start gap-2">
          {icon && <span className="shrink-0 mt-0.5">{icon}</span>}
          <span>{children}</span>
        </div>
      </div>

      {/* Seamless SVG Speech Pointer Tails (overlapping 2px into box to hide seam) */}
      {(tail === "down-left" || tail === "down-right") && (
        <svg
          aria-hidden="true"
          viewBox="0 -2 22 15"
          className="absolute left-1/2 -translate-x-1/2 -bottom-[11px] w-[22px] h-[15px] overflow-visible pointer-events-none"
        >
          <path d="M0 -2 L11 12 L22 -2 Z" fill={fill} />
          <path
            d="M1 0 L11 12 L21 0"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {tail === "chat-left" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="absolute -left-[7px] bottom-2 w-[9px] h-[10px] overflow-visible pointer-events-none"
        >
          <path d="M11 1 L1 9 L11 10 Z" fill={fill} />
          <path
            d="M10 1 L1 9 L10 10"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {tail === "chat-right" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="absolute -right-[7px] bottom-2 w-[9px] h-[10px] overflow-visible pointer-events-none"
        >
          <path d="M1 1 L11 9 L1 10 Z" fill={fill} />
          <path
            d="M2 1 L11 9 L2 10"
            fill="none"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export function AmbientBackdrop({
  grid = false,
  arcs = true,
  dark = false,
  mobile = false,
}: {
  grid?: boolean;
  arcs?: boolean;
  dark?: boolean;
  mobile?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
    >
      <motion.div
        animate={{ opacity: [0.35, 0.68, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-[6%] right-[8%] rounded-full blur-[110px] ${
          mobile ? "w-[260px] h-[260px]" : "w-[640px] h-[640px]"
        }`}
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(99,102,241,0.34), transparent 70%)"
            : "radial-gradient(circle, rgba(197,217,255,0.55), transparent 70%)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1.05, 1, 1.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute bottom-[4%] left-[6%] rounded-full blur-[100px] ${
          mobile ? "w-[220px] h-[220px]" : "w-[500px] h-[500px]"
        }`}
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(201,154,46,0.28), transparent 70%)"
            : "radial-gradient(circle, rgba(201,154,46,0.1), transparent 70%)",
        }}
      />
      {grid && (
        <div
          className="absolute inset-0"
          style={{
            opacity: dark ? 0.06 : 0.025,
            backgroundImage: dark
              ? "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)"
              : `linear-gradient(${NAVY} 1px, transparent 1px), linear-gradient(90deg, ${NAVY} 1px, transparent 1px)`,
            backgroundSize: mobile ? "36px 36px" : "60px 60px",
            maskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          }}
        />
      )}
      <div
        className="absolute top-[15%] left-[25%] w-2 h-2 rounded-full bg-[#C99A2E] blur-[1px] animate-float-delayed"
        style={{ boxShadow: "0 0 10px rgba(201,154,46,0.6)" }}
      />
      <div
        className="absolute bottom-[22%] right-[30%] w-1.5 h-1.5 rounded-full bg-[#6366F1] blur-[1px] animate-float-delayed-2"
        style={{ boxShadow: "0 0 8px rgba(99,102,241,0.6)" }}
      />
      {arcs && !mobile && (
        <>
          <svg
            className="absolute top-16 left-[8%] w-[400px] h-[400px]"
            style={{ opacity: dark ? 0.12 : 0.05 }}
            viewBox="0 0 400 400"
            fill="none"
          >
            <path
              d="M50 350 Q200 50 350 350"
              stroke={GOLD}
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
          <svg
            className="absolute bottom-16 right-[5%] w-[300px] h-[300px]"
            style={{ opacity: dark ? 0.1 : 0.04 }}
            viewBox="0 0 300 300"
            fill="none"
          >
            <circle
              cx="150"
              cy="150"
              r="140"
              stroke={GOLD}
              strokeWidth="0.8"
              fill="none"
            />
          </svg>
        </>
      )}
    </div>
  );
}

export function PointerGlowSection({
  id,
  ariaLabel,
  className = "",
  style,
  children,
}: {
  id?: string;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const gx = useSpring(x, { stiffness: 120, damping: 24 });
  const gy = useSpring(y, { stiffness: 120, damping: 24 });
  const opacity = useSpring(0, { stiffness: 120, damping: 24 });

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - b.left - 160);
    y.set(e.clientY - b.top - 160);
    opacity.set(1);
  };

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={className}
      style={style}
      onPointerMove={handleMove}
      onPointerLeave={() => opacity.set(0)}
    >
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 w-[320px] h-[320px] pointer-events-none rounded-full bg-gradient-to-br from-[#BFD6F6]/35 via-[#B9DDDD]/15 to-transparent blur-2xl z-0"
          style={{ x: gx, y: gy, opacity }}
        />
      )}
      {children}
    </section>
  );
}

export function ConicFrame({
  children,
  className = "",
  innerClassName = "",
  radius = 4,
  duration = 6,
  opacity = 1,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  radius?: 2 | 4;
  duration?: number;
  opacity?: number;
}) {
  const reduce = useReducedMotion();
  const outerClass = radius === 2 ? "rounded-[2px]" : "rounded-[4px]";
  const innerRadius = radius === 2 ? "rounded-[2px]" : "rounded-[4px]";
  return (
    <div
      className={`relative p-[1.5px] overflow-hidden ${outerClass} ${className}`}
    >
      <motion.div
        aria-hidden="true"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-[200%]"
        style={{
          opacity,
          background:
            "conic-gradient(from 0deg, transparent 0 60%, #C99A2E 80%, #E2C068 90%, transparent 100%)",
        }}
      />
      <div className={`relative h-full ${innerRadius} ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
  max = 5,
  spotlight = "rgba(201,154,46,0.12)",
  disabled = false,
  onClick,
  style,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  spotlight?: string;
  disabled?: boolean;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const bg = useMotionTemplate`radial-gradient(400px circle at ${mx}% ${my}%, ${spotlight}, transparent 60%)`;
  const off = disabled || reduce;

  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (off) return;
    const b = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width;
    const py = (e.clientY - b.top) / b.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    mx.set(px * 100);
    my.set(py * 100);
  };

  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      variants={revealScale}
      onMouseMove={move}
      onMouseLeave={leave}
      onClick={onClick}
      whileHover={off ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200, ...style }}
      className={`group relative ${className}`}
    >
      {!off && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[1]"
          style={{ background: bg }}
        />
      )}
      {children}
    </motion.div>
  );
}

type BtnBase = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  mobile?: boolean;
  full?: boolean;
};

function BtnShell({
  href,
  onClick,
  className,
  children,
}: {
  href?: string;
  onClick?: () => void;
  className: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const motionProps = {
    whileHover: reduce ? undefined : { y: -2, scale: 1.01 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 300, damping: 20 },
  };
  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={className}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}

export function HoverArrow({
  size = 18,
  nestedGroup = false,
}: {
  size?: number;
  nestedGroup?: boolean;
}) {
  const chevronHover = nestedGroup
    ? "group-hover/btn:opacity-0 group-hover/btn:translate-x-1"
    : "group-hover:opacity-0 group-hover:translate-x-1";
  const arrowHover = nestedGroup
    ? "group-hover/btn:opacity-100 group-hover/btn:translate-x-0.5"
    : "group-hover:opacity-100 group-hover:translate-x-0.5";

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <ChevronRightRoundedIcon
        sx={{ fontSize: size }}
        className={`absolute inset-0 transition-all duration-300 opacity-100 ${chevronHover}`}
      />
      <ArrowForwardRoundedIcon
        sx={{ fontSize: size - 1 }}
        className={`absolute inset-0 transition-all duration-300 opacity-0 -translate-x-1 ${arrowHover}`}
      />
    </span>
  );
}

export function NavyButton({
  children,
  href,
  onClick,
  className = "",
  mobile,
  full,
}: BtnBase) {
  return (
    <BtnShell
      href={href}
      onClick={onClick}
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-[4px] font-semibold text-white bg-gradient-to-br from-[#16316A] to-[#0B1D3A] hover:from-[#1E3F85] hover:to-[#0F274D] shadow-[0_10px_26px_-8px_rgba(11,29,58,0.45),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_14px_30px_-8px_rgba(11,29,58,0.58)] transition-all cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
        mobile ? "px-5 py-3.5 text-[14px]" : "px-6 py-3.5 text-[15px]"
      } ${full ? "w-full" : ""} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      />
      <span className="relative tracking-wide">{children}</span>
      <HoverArrow size={18} />
    </BtnShell>
  );
}

export function GoldButton({
  children,
  href,
  onClick,
  className = "",
  mobile,
  full,
}: BtnBase) {
  return (
    <BtnShell
      href={href}
      onClick={onClick}
      className={`relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-[4px] font-bold text-[#0B1D3A] shadow-[0_10px_28px_-8px_rgba(201,154,46,0.6)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
        mobile ? "px-5 py-3.5 text-[14px]" : "px-7 py-3.5 text-[15.5px]"
      } ${full ? "w-full" : ""} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #E4C46A 0%, #D5AA45 55%, #C99A2E 100%)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      />
      <span className="relative">{children}</span>
      <HoverArrow size={18} />
    </BtnShell>
  );
}

export function GlassButton({
  children,
  onClick,
  icon,
  className = "",
  mobile,
  full,
  dark = false,
}: Omit<BtnBase, "href"> & { icon?: ReactNode; dark?: boolean }) {
  return (
    <BtnShell
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2.5 rounded-[4px] font-semibold backdrop-blur-md border transition-all cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
        dark
          ? "text-white bg-white/[0.08] hover:bg-white/[0.15] border-white/20 hover:border-white/40"
          : "text-[#0B1D3A] bg-white/90 hover:bg-white border-[#DCE5F2] hover:border-[#C99A2E]/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_12px_rgba(11,29,58,0.05)] hover:shadow-[0_10px_22px_rgba(11,29,58,0.1)]"
      } ${mobile ? "px-4 py-3 text-[13.5px]" : "px-5 py-3 text-[14.5px]"} ${
        full ? "w-full" : ""
      } ${className}`}
    >
      {icon && (
        <span
          className={`relative flex items-center justify-center w-7 h-7 rounded-full shrink-0 group-hover:scale-105 transition-transform ${
            dark ? "bg-white text-[#0B1D3A]" : "bg-[#0B1D3A] text-white"
          }`}
        >
          <span
            className={`absolute -inset-1 rounded-full border animate-ping opacity-40 pointer-events-none ${
              dark ? "border-white/40" : "border-[#0B1D3A]/30"
            }`}
          />
          {icon}
        </span>
      )}
      <span>{children}</span>
    </BtnShell>
  );
}
