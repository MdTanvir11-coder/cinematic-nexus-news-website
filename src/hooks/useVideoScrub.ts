import { useEffect, useRef } from "react";

const SENSITIVITY = 0.8;

/**
 * Custom mouse-driven video scrubbing.
 * Converts horizontal mouse movement into playback-time offsets,
 * without flooding the video element with seek calls.
 */
export function useVideoScrub<T extends HTMLVideoElement>() {
  const videoRef = useRef<T | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const readyRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoaded = () => {
      readyRef.current = true;
      targetTimeRef.current = video.currentTime || 0;
    };

    const performSeek = (time: number) => {
      if (!video || !readyRef.current) return;
      isSeekingRef.current = true;
      try {
        video.currentTime = time;
      } catch {
        isSeekingRef.current = false;
      }
    };

    const onSeeked = () => {
      isSeekingRef.current = false;
      const latestTarget = targetTimeRef.current;
      if (video && Math.abs(latestTarget - video.currentTime) > 0.03) {
        performSeek(latestTarget);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!video || !readyRef.current || !isFinite(video.duration) || video.duration <= 0) {
        prevXRef.current = e.clientX;
        return;
      }

      if (prevXRef.current === null) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      prevXRef.current = e.clientX;

      if (delta === 0) return;

      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration;
      let targetTime = targetTimeRef.current + timeOffset;
      targetTime = Math.max(0, Math.min(video.duration, targetTime));
      targetTimeRef.current = targetTime;

      if (!isSeekingRef.current) {
        performSeek(targetTime);
      }
    };

    video.addEventListener("loadedmetadata", onLoaded);
    video.addEventListener("seeked", onSeeked);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    if (video.readyState >= 1) {
      onLoaded();
    }

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      video.removeEventListener("seeked", onSeeked);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return videoRef;
}
