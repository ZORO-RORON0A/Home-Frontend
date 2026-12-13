
import { useState, useEffect, useRef, useCallback } from "react";

const usePauseOnInteraction = (duration, onComplete) => {
  const [paused, setPaused] = useState(false);

  const timerRef = useRef(null);
  const remainingRef = useRef(duration);
  const startedAtRef = useRef(null);
  const pausedRef = useRef(false);
  const callbackRef = useRef(onComplete);

  useEffect(() => {
    callbackRef.current = onComplete;
  }, [onComplete]);

  const startTimer = useCallback(() => {
    if (pausedRef.current || remainingRef.current <= 0) return;

    startedAtRef.current = Date.now();

    timerRef.current = setTimeout(() => {
      remainingRef.current = 0;
      callbackRef.current?.();
    }, remainingRef.current);
  }, []);

  const pauseTimer = useCallback(() => {
    if (pausedRef.current) return;

    pausedRef.current = true;

    clearTimeout(timerRef.current);

    if (startedAtRef.current !== null) {
      const elapsed = Date.now() - startedAtRef.current;

      remainingRef.current = Math.max(
        0,
        remainingRef.current - elapsed
      );
    }

    setPaused(true);
  }, []);

  const resumeTimer = useCallback(() => {
    if (!pausedRef.current) return;

    pausedRef.current = false;
    setPaused(false);

    if (remainingRef.current <= 0) {
      callbackRef.current?.();
      return;
    }

    startTimer();
  }, [startTimer]);

  useEffect(() => {
    startTimer();

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [startTimer]);

  const interactionProps = {
    onPointerEnter: (e) => {
      if (e.pointerType === "mouse") pauseTimer();
    },

    onPointerLeave: (e) => {
      if (e.pointerType === "mouse") resumeTimer();
    },

    onPointerDown: (e) => {
      if (e.pointerType !== "mouse") {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        pauseTimer();
      }
    },

    onPointerUp: (e) => {
      if (e.pointerType !== "mouse") resumeTimer();
    },

    onPointerCancel: resumeTimer,
    onLostPointerCapture: resumeTimer,
  };

  return {
    paused,
    interactionProps,
  };
};

export default usePauseOnInteraction;
