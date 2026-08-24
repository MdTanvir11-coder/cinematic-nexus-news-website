import { useEffect, useRef, useState } from "react";

interface UseTypewriterOptions {
  speed?: number;
  startDelay?: number;
}

export function useTypewriter(text: string, options: UseTypewriterOptions = {}) {
  const { speed = 38, startDelay = 600 } = options;
  const [output, setOutput] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    let intervalId: number | undefined;
    let cancelled = false;

    const timeoutId = window.setTimeout(() => {
      if (cancelled) return;
      intervalId = window.setInterval(() => {
        indexRef.current += 1;
        setOutput(text.slice(0, indexRef.current));
        if (indexRef.current >= text.length) {
          if (intervalId) window.clearInterval(intervalId);
          setIsDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay]);

  return { output, isDone };
}
