import { useEffect, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import type { SvgIconComponent } from "@mui/icons-material";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import DomainVerificationRoundedIcon from "@mui/icons-material/DomainVerificationRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import HomeWorkRoundedIcon from "@mui/icons-material/HomeWorkRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import LocationCityRoundedIcon from "@mui/icons-material/LocationCityRounded";
import MapsHomeWorkRoundedIcon from "@mui/icons-material/MapsHomeWorkRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import RealEstateAgentRoundedIcon from "@mui/icons-material/RealEstateAgentRounded";
import SmsRoundedIcon from "@mui/icons-material/SmsRounded";
import VillaRoundedIcon from "@mui/icons-material/VillaRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import type { CountryCode } from "./types";
import { PLATFORM_ORDER, PLATFORMS } from "./platforms";
import { Icon3D, PlatformIcon, type Icon3DTone } from "./icons";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const NAVY_PANEL =
  "radial-gradient(circle at 18% 12%, rgba(99,102,241,0.28), transparent 46%), radial-gradient(circle at 86% 88%, rgba(201,154,46,0.26), transparent 50%), linear-gradient(155deg, #0F2A5C 0%, #0B1D3A 55%, #071A49 100%)";

function Floating({
  children,
  className,
  delay = 0,
  distance = 5,
  duration = 6,
}: {
  children: ReactNode;
  className: string;
  delay?: number;
  distance?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute will-change-transform ${className}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{
        opacity: 1,
        y: [0, -distance, 0],
      }}
      transition={{
        opacity: { duration: 0.35, delay, ease: EASE_OUT },
        y: { duration, delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.div>
  );
}

function Orb({
  className,
  color,
  x,
  y,
  duration,
}: {
  className: string;
  color: string;
  x: number;
  y: number;
  duration: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full will-change-transform ${className}`}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
      animate={{ x: [0, x, 0], y: [0, y, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

const DRIFT_TILES: {
  icon: SvgIconComponent;
  tone: Icon3DTone;
  className: string;
  size: number;
}[] = [
  { icon: ApartmentRoundedIcon, tone: "navy", className: "top-[14%] left-[3%]", size: 46 },
  { icon: RealEstateAgentRoundedIcon, tone: "gold", className: "bottom-[16%] left-[5%]", size: 40 },
  { icon: VillaRoundedIcon, tone: "indigo", className: "top-[22%] right-[4%]", size: 42 },
  { icon: MapsHomeWorkRoundedIcon, tone: "cyan", className: "bottom-[12%] right-[3%]", size: 48 },
];

export function RegistrationBackdrop({ mobile = false }: { mobile?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(11,29,58,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(11,29,58,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
        }}
      />
      <Orb
        className="-top-40 -left-32 w-[520px] h-[520px]"
        color="rgba(201,154,46,0.22)"
        x={48}
        y={32}
        duration={26}
      />
      <Orb
        className="-bottom-48 -right-40 w-[580px] h-[580px]"
        color="rgba(99,102,241,0.18)"
        x={-48}
        y={-28}
        duration={30}
      />
      <Orb
        className="top-1/3 left-1/2 w-[340px] h-[340px]"
        color="rgba(6,182,212,0.11)"
        x={-36}
        y={42}
        duration={34}
      />
      {!mobile &&
        DRIFT_TILES.map((tile, idx) => (
          <Floating
            key={tile.className}
            className={`hidden xl:block opacity-30 ${tile.className}`}
            delay={idx * 0.25}
            distance={8}
            duration={7 + idx}
          >
            <Icon3D icon={tile.icon} tone={tile.tone} size={tile.size} />
          </Floating>
        ))}
    </div>
  );
}

function OrbitRing({
  size,
  duration,
  reverse = false,
  dotClass,
  dashed = false,
}: {
  size: number;
  duration: number;
  reverse?: boolean;
  dotClass: string;
  dashed?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        className={`relative rounded-full border ${
          dashed ? "border-dashed border-white/20" : "border-white/10"
        }`}
        style={{ width: size, height: size }}
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        <span
          className={`absolute -top-[5px] left-1/2 -ml-[5px] w-2.5 h-2.5 rounded-full ${dotClass}`}
        />
      </motion.div>
    </div>
  );
}

const FORM_ROWS: { icon: SvgIconComponent; width: string }[] = [
  { icon: HomeRoundedIcon, width: "78%" },
  { icon: ApartmentRoundedIcon, width: "92%" },
  { icon: RealEstateAgentRoundedIcon, width: "64%" },
];

function AccountIllustration() {
  return (
    <div className="relative w-full h-[225px]">
      <OrbitRing size={215} duration={42} dashed dotClass="bg-[#E4C46A] shadow-[0_0_12px_rgba(228,196,106,0.9)]" />
      <OrbitRing size={150} duration={30} reverse dotClass="bg-[#6FE2F3] shadow-[0_0_10px_rgba(111,226,243,0.9)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { duration: 0.35, ease: EASE_OUT },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="w-[214px] rounded-[4px] bg-white p-4 shadow-[0_28px_54px_-22px_rgba(0,0,0,0.55)] will-change-transform"
        >
          <div className="flex items-center gap-3">
            <Icon3D icon={PersonRoundedIcon} tone="navy" size={42} round />
            <div className="flex-1 min-w-0">
              <span className="block h-2.5 w-24 rounded-full bg-[#0B1D3A]/85" />
              <span className="block h-2 w-16 rounded-full bg-[#CBD5E1] mt-1.5" />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2.5">
            {FORM_ROWS.map((row, idx) => (
              <div key={row.width} className="flex items-center gap-2">
                <row.icon sx={{ fontSize: 14 }} className="text-[#94A3B8] shrink-0" />
                <div className="relative flex-1 h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <motion.span
                    style={{ width: row.width }}
                    className="absolute inset-y-0 left-0 origin-left rounded-full bg-gradient-to-r from-[#C99A2E] to-[#E4C46A] will-change-transform"
                    animate={{ scaleX: [0, 1, 1, 0] }}
                    transition={{
                      duration: 5.4,
                      times: [0, 0.32, 0.86, 1],
                      delay: idx * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.div
            className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#059669]"
            animate={{ opacity: [0, 0, 1, 1, 0] }}
            transition={{ duration: 5.4, times: [0, 0.48, 0.58, 0.88, 1], repeat: Infinity, ease: "easeInOut" }}
          >
            <CheckCircleRoundedIcon sx={{ fontSize: 15 }} />
            Profile ready
          </motion.div>
        </motion.div>
      </div>

      <Floating className="top-[2%] left-[7%]" delay={0.1}>
        <Icon3D icon={HomeWorkRoundedIcon} tone="indigo" size={46} />
      </Floating>
      <Floating className="bottom-[4%] left-[11%]" delay={0.3} duration={6.4}>
        <Icon3D icon={LocationCityRoundedIcon} tone="emerald" size={42} />
      </Floating>
      <Floating className="top-[4%] right-[8%]" delay={0.2} duration={5.8}>
        <Icon3D icon={RealEstateAgentRoundedIcon} tone="gold" size={50} />
      </Floating>
      <Floating className="bottom-[6%] right-[9%]" delay={0.4} duration={6.8}>
        <Icon3D icon={KeyRoundedIcon} tone="cyan" size={40} round />
      </Floating>
    </div>
  );
}

function VerifyIllustration({
  code,
  country,
}: {
  code: string;
  country: CountryCode;
}) {
  const [filled, setFilled] = useState(0);
  const digits = code.split("");
  const done = filled >= digits.length;
  const ChannelIcon = country === "INT" ? WhatsAppIcon : SmsRoundedIcon;
  const channelLabel = country === "INT" ? "WhatsApp" : "SMS";

  useEffect(() => {
    const id = window.setInterval(() => {
      setFilled((f) => (f >= digits.length + 4 ? 0 : f + 1));
    }, 480);
    return () => window.clearInterval(id);
  }, [digits.length]);

  return (
    <div className="relative w-full h-[230px]">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 1].map((ring) => (
          <motion.span
            key={ring}
            className="absolute rounded-full border border-[#E4C46A]/35"
            style={{ width: 145, height: 145 }}
            animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
            transition={{ duration: 4, delay: ring * 2, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -4, 0] }}
          transition={{
            opacity: { duration: 0.35, ease: EASE_OUT },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-[196px] rounded-[4px] bg-[#091631] border border-white/15 p-3.5 shadow-[0_28px_54px_-20px_rgba(0,0,0,0.65)] will-change-transform"
        >
          <span className="block mx-auto w-14 h-1.5 rounded-full bg-white/15 mb-3.5" />

          <motion.div
            key={channelLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="rounded-[4px] bg-white/[0.08] px-2.5 py-2"
          >
            <div className="flex items-center gap-1.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#E4C46A]">
              <ChannelIcon sx={{ fontSize: 12 }} />
              {channelLabel} · Yard Stack
            </div>
            <p className="text-[10.5px] font-medium text-white/80 mt-1 leading-snug">
              Your 6-digit verification code has arrived.
            </p>
          </motion.div>

          <div className="grid grid-cols-6 gap-1.5 mt-4">
            {digits.map((digit, idx) => {
              const isFilled = idx < filled;
              const isCaret = idx === filled && !done;
              return (
                <span
                  key={`${digit}-${idx}`}
                  className={`relative h-9 rounded-[4px] inline-flex items-center justify-center text-[14px] font-black transition-colors duration-200 ${
                    isFilled
                      ? done
                        ? "bg-[#059669]/25 text-[#6EE7B7] border border-[#34D399]/50"
                        : "bg-white/12 text-white border border-[#E4C46A]/60"
                      : "bg-white/[0.04] border border-white/12"
                  }`}
                >
                  {isFilled && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className={`w-2 h-2 rounded-full ${
                        done ? "bg-[#6EE7B7]" : "bg-white"
                      }`}
                    />
                  )}
                  {isCaret && (
                    <motion.span
                      className="absolute w-[2px] h-4 bg-[#E4C46A]"
                      animate={{ opacity: [0.9, 0.15, 0.9] }}
                      transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                </span>
              );
            })}
          </div>

          <div className="h-8 mt-3 flex items-center justify-center">
            <AnimatePresence>
              {done && (
                <motion.span
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-[#6EE7B7]"
                >
                  <CheckRoundedIcon sx={{ fontSize: 16 }} />
                  Number verified
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <Floating className="top-[2%] right-[7%]" delay={0.15} duration={5.8}>
        <Icon3D icon={DomainVerificationRoundedIcon} tone="gold" size={50} />
      </Floating>
      <Floating className="top-[8%] left-[8%]" delay={0.3}>
        <Icon3D icon={ApartmentRoundedIcon} tone="indigo" size={42} />
      </Floating>
      <Floating className="bottom-[4%] left-[12%]" delay={0.45} duration={6.2}>
        <Icon3D icon={ChannelIcon} tone="emerald" size={44} round />
      </Floating>
      <Floating className="bottom-[6%] right-[10%]" delay={0.25} duration={6.6}>
        <Icon3D icon={KeyRoundedIcon} tone="cyan" size={40} />
      </Floating>
    </div>
  );
}

function PlatformMarquee() {
  const items = [...PLATFORM_ORDER, ...PLATFORM_ORDER];
  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max items-center gap-5"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {items.map((key, idx) => (
          <span
            key={`${key}-${idx}`}
            className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-white/70 whitespace-nowrap"
          >
            <span className="text-[#E4C46A] inline-flex">
              <PlatformIcon platform={key} size={14} />
            </span>
            {PLATFORMS[key].tabLabel}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export interface ShowcaseContent {
  eyebrow?: string;
  title: string;
  copy?: string;
  points: readonly string[];
}

const MOBILE_TILES: Record<
  0 | 1,
  { icon: SvgIconComponent; tone: Icon3DTone; size: number; className: string }[]
> = {
  0: [
    { icon: RealEstateAgentRoundedIcon, tone: "gold", size: 46, className: "top-[18px] left-[28px]" },
    { icon: HomeWorkRoundedIcon, tone: "indigo", size: 30, className: "top-0 left-0" },
    { icon: KeyRoundedIcon, tone: "emerald", size: 30, className: "bottom-0 right-0" },
  ],
  1: [
    { icon: DomainVerificationRoundedIcon, tone: "gold", size: 46, className: "top-[18px] left-[28px]" },
    { icon: ApartmentRoundedIcon, tone: "indigo", size: 30, className: "top-0 left-0" },
    { icon: KeyRoundedIcon, tone: "emerald", size: 30, className: "bottom-0 right-0" },
  ],
};

export function RegisterShowcase({
  step,
  content,
  country,
  demoCode,
  mobile = false,
}: {
  step: 0 | 1;
  content: ShowcaseContent;
  country: CountryCode;
  demoCode: string;
  mobile?: boolean;
}) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 90, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 90, damping: 24 });

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 5);
    rotateX.set(py * -5);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  if (mobile) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: EASE_OUT }}
        className="shrink-0 relative overflow-hidden text-white px-4 py-4 flex items-center gap-3"
        style={{ background: NAVY_PANEL }}
      >
        <div className="min-w-0 flex-1">
          {content.eyebrow && (
            <span className="block text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#E4C46A]">
              {content.eyebrow}
            </span>
          )}
          <h2 className="text-[16px] font-black leading-tight mt-1">{content.title}</h2>
          {content.copy && (
            <p className="text-[11.5px] font-medium text-white/70 leading-snug mt-1 line-clamp-2">
              {content.copy}
            </p>
          )}
        </div>
        <div className="relative w-[104px] h-[84px] shrink-0">
          {MOBILE_TILES[step].map((tile, idx) => (
            <Floating
              key={tile.className}
              className={tile.className}
              delay={idx * 0.15}
              distance={4}
              duration={6}
            >
              <Icon3D icon={tile.icon} tone={tile.tone} size={tile.size} />
            </Floating>
          ))}
        </div>
      </motion.div>
    );
  }

  const tiltStyle: CSSProperties = { transformStyle: "preserve-3d" };

  return (
    <motion.aside
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="relative overflow-hidden text-white flex flex-col p-6 lg:p-7"
      style={{ background: NAVY_PANEL }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          className="relative z-10 flex flex-col flex-1"
        >
          <h2 className="text-[23px] font-black leading-[1.15] tracking-[-0.02em] mt-2 max-w-[340px]">
            {content.title}
          </h2>
          {content.copy && (
            <p className="text-[13px] font-medium text-white/70 leading-relaxed mt-2 max-w-[340px]">
              {content.copy}
            </p>
          )}

          <div className="flex-1 flex items-center justify-center my-2" style={{ perspective: 1100 }}>
            <motion.div className="w-full" style={{ ...tiltStyle, rotateX, rotateY }}>
              {step === 0 ? (
                <AccountIllustration />
              ) : (
                <VerifyIllustration code={demoCode} country={country} />
              )}
            </motion.div>
          </div>

          <ul className="flex items-center justify-between gap-2 whitespace-nowrap">
            {content.points.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-1 text-[10.5px] font-bold text-white/85 shrink-0"
              >
                <CheckRoundedIcon sx={{ fontSize: 13 }} className="text-[#E4C46A] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {step === 0 && (
            <div className="mt-5 pt-4 border-t border-white/10">
              <PlatformMarquee />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.aside>
  );
}
