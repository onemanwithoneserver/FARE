import { useEffect, useState } from "react";
import type { Variants } from "motion/react";

export const NAVY = "#0B1D3A";
export const NAVY_DEEP = "#071A49";
export const NAVY_SURFACE = "#0D2654";
export const GOLD = "#C99A2E";
export const GOLD_TEXT = "#AA7A20";

export const BG_HERO =
  "radial-gradient(ellipse at 90% 10%, rgba(238, 231, 212, 0.28), transparent 48%), linear-gradient(145deg, #FFFEFA, #F4F7FB)";

export const BG_SOFT =
  "linear-gradient(165deg, #FFFFFF 0%, #F8FAFD 30%, #F0F4FF 60%, #E6EEFF 100%)";

export const BG_NAVY =
  "radial-gradient(ellipse at 12% 18%, rgba(99,102,241,0.22) 0%, transparent 50%), radial-gradient(ellipse at 88% 82%, rgba(201,154,46,0.18) 0%, transparent 50%), linear-gradient(135deg, #071A49 0%, #0B1D3A 50%, #16316A 100%)";

export const sequence: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 160, damping: 22, mass: 0.8 },
  },
};

export const revealScale: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 145, damping: 20, mass: 0.85 },
  },
};

export const IN_VIEW = { once: true, amount: 0.14 } as const;

export const LAUNCH_ISO = "2026-12-23T00:00:00+05:30";

export function useCountdown(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}
