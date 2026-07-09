import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const GLYPHS = '!@#$%^&*+=<>?/|\\:;.,"~`abcdefghijklmnopqrstuvwxyz0123456789';

const LOCK_EVERY_MS = 75; // A new char locks every 75ms
const TICK_EVERY_MS = 45; // The rest re-randomize every 45ms
const TAIL_MS = 180;      // Caret-only flash after the last lock

function glyphAt(tick, i) {
  const n = GLYPHS.length;
  let idx = (tick * (7 + i) + 13 * i + (tick ^ i)) % n;
  if (idx < 0) idx += n;
  return GLYPHS.charAt(idx);
}

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useDecodeText(text) {
  const [displayText, setDisplayText] = useState(text);

  const timerRef = useRef(null);
  const startRef = useRef(0);
  const tickRef = useRef(0);

  // If the target text itself changes while idle (e.g. i18n swap),
  // keep displayText in sync without needing begin()/end().
  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const begin = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplayText(text);
      return;
    }

    clearTimer();
    startRef.current = performance.now();
    tickRef.current = 0;

    const step = () => {
      tickRef.current += 1;

      const elapsed = performance.now() - startRef.current;
      const locked = Math.min(
        Math.floor(elapsed / LOCK_EVERY_MS),
        text.length
      );

      let out = "";
      for (let i = 0; i < text.length; i++) {
        out += i < locked ? text.charAt(i) : glyphAt(tickRef.current, i);
      }
      setDisplayText(out);

      if (elapsed >= text.length * LOCK_EVERY_MS + TAIL_MS) {
        setDisplayText(text);
        timerRef.current = null;
        return;
      }

      timerRef.current = setTimeout(step, TICK_EVERY_MS);
    };

    step();
  }, [text, clearTimer]);

  const end = useCallback(() => {
    clearTimer();
    setDisplayText(text);
  }, [text, clearTimer]);

  // Cleanup on amount - prevents setTimeout from firing
  // setState on an unmounted component (React warning + memory leak).
  useEffect(() => clearTimer, [clearTimer]);

  return { displayText, begin, end };
}