import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion, type Variants } from "motion/react";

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

export const IN_VIEW = { once: false, amount: 0.12 } as const;

export function useAutoStageCycle(
  length: number,
  intervalMs = 2400,
  pauseMs = 7000
) {
  const reduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const pauseUntilRef = useRef(0);
  const hoveringRef = useRef(false);

  const selectStage = useCallback(
    (next: number | ((prev: number) => number)) => {
      setActiveIdx((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        return ((resolved % length) + length) % length;
      });
      pauseUntilRef.current = Date.now() + pauseMs;
      setPaused(true);
    },
    [length, pauseMs]
  );

  const setHovering = useCallback((isHovering: boolean) => {
    hoveringRef.current = isHovering;
    if (isHovering) {
      setPaused(true);
    } else if (Date.now() >= pauseUntilRef.current) {
      setPaused(false);
    }
  }, []);

  useEffect(() => {
    if (reduce || length <= 1) return;
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      if (Date.now() < pauseUntilRef.current) return;
      setPaused(false);
      setActiveIdx((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [length, intervalMs, reduce]);

  return { activeIdx, paused, selectStage, setHovering };
}
