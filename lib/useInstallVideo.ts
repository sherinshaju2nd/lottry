"use client";

import { useCallback, useRef, useState } from "react";

export const INSTALL_VIDEO_SRC = "/ios-install-steps.mp4";
export const INSTALL_VIDEO_POSTER = "/ios-install-steps-poster.jpg";

/**
 * Shared player state for the iOS install-steps video.
 * Bandwidth: the <video> is rendered with only a poster and NO src, so nothing is downloaded
 * on page load or when it scrolls into view. The file is attached and fetched only when the
 * user presses Play (`hasStarted` flips then, so the UI can swap the big Play button for controls).
 * `videoRef` is a callback ref so it also works for videos mounted later (e.g. in a dialog).
 */
export const useInstallVideo = (logLabel: string) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const videoElRef = useRef<HTMLVideoElement | null>(null);

  const videoRef = useCallback((el: HTMLVideoElement | null) => {
    videoElRef.current = el;
    if (!el) return undefined;
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    el.addEventListener("play", handlePlay);
    el.addEventListener("pause", handlePause);
    return () => {
      el.removeEventListener("play", handlePlay);
      el.removeEventListener("pause", handlePause);
    };
  }, []);

  const playVideo = async (el: HTMLVideoElement) => {
    // First play: attach the source now, inside the click, so the download starts only here.
    if (!el.getAttribute("src")) {
      el.src = INSTALL_VIDEO_SRC;
      setHasStarted(true);
    }
    try {
      await el.play();
    } catch (err: unknown) {
      console.warn(`[${logLabel}] install video could not play:`, err instanceof Error ? err.message : String(err));
    }
  };

  const togglePlay = () => {
    const el = videoElRef.current;
    if (!el) return;
    if (el.paused) {
      void playVideo(el);
    } else {
      el.pause();
    }
  };

  const restartVideo = () => {
    const el = videoElRef.current;
    if (!el) return;
    el.currentTime = 0;
    void playVideo(el);
  };

  const toggleMute = () => {
    const el = videoElRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return { videoRef, isPlaying, isMuted, hasStarted, togglePlay, restartVideo, toggleMute };
};
