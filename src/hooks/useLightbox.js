import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";

export function useLightbox(items) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const lastFocusedRef = useRef(null);
  const nextButtonRef = useRef(null);

  const wrapIndex = useCallback(
    (index) => (index + items.length) % items.length,
    [items.length]
  );

  const open = useCallback(
    (index) => {
      lastFocusedRef.current = document.activeElement;
      setCurrentIndex(wrapIndex(index));
      setIsOpen(true);
    },
    [wrapIndex]
  );

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => wrapIndex(prev + 1));
  }, [wrapIndex]);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => wrapIndex(prev - 1));
  }, [wrapIndex]);

  // Move focus into the modal on open; restore it to the trigger on close.
  // Mirrors on nav.js: btnNext.focus() on open, lastFocus.focus() on close.
  useEffect(() => {
    if (isOpen) {
      nextButtonRef.current?.focus();
    } else if (lastFocusedRef.current) {
      lastFocusedRef.current.focus();
      lastFocusedRef.current = null;
    }
  }, [isOpen]);

  // Lock background scroll while the modal is open.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Global keyboard nav - Escape closes, arrows navigate.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close, showPrev, showNext]);

  return {
    isOpen,
    currentIndex,
    activeItem: items[currentIndex] ?? null,
    open,
    close,
    showNext,
    showPrev,
    nextButtonRef,
  };
}