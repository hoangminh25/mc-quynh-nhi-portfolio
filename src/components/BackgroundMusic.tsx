"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface BackgroundMusicProps {
  isVideoPlaying: boolean;
}

const BGM_SRC = "/audio/bgm-sold-out.mp3";
const BGM_VOLUME = 0.28;

function MusicBars({ active }: { active: boolean }) {
  const heights = ["40%", "95%", "60%"];
  return (
    <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          animate={
            active
              ? { height: ["30%", h, "45%", "90%", "35%"] }
              : { height: "35%" }
          }
          transition={
            active
              ? {
                  duration: 0.95 + i * 0.14,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }
              : undefined
          }
          className="w-[2px] bg-[#1446A0]"
          style={{ height: h }}
        />
      ))}
    </span>
  );
}

export function BackgroundMusic({ isVideoPlaying }: BackgroundMusicProps) {
  const { locale } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const propVideoPlayingRef = useRef(isVideoPlaying);
  const [isPlaying, setIsPlaying] = useState(false);

  const hasActiveVideo = useCallback(() => {
    if (propVideoPlayingRef.current) return true;
    const videos = Array.from(document.querySelectorAll("video"));
    return videos.some((v) => !v.paused && !v.ended);
  }, []);

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current || hasActiveVideo()) return;
    audio.volume = BGM_VOLUME;
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [hasActiveVideo]);

  useEffect(() => {
    propVideoPlayingRef.current = isVideoPlaying;
    const audio = audioRef.current;
    if (!audio) return;

    if (isVideoPlaying) {
      audio.pause();
      return;
    }

    if (!userMutedRef.current && !hasActiveVideo()) {
      attemptPlay();
    }
  }, [isVideoPlaying, attemptPlay, hasActiveVideo]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = BGM_VOLUME;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const onDocMediaEvent = (e: Event) => {
      if (!(e.target instanceof HTMLVideoElement)) return;
      if (e.type === "play") {
        audio.pause();
      } else if (!userMutedRef.current && !hasActiveVideo()) {
        attemptPlay();
      }
    };
    document.addEventListener("play", onDocMediaEvent, true);
    document.addEventListener("pause", onDocMediaEvent, true);
    document.addEventListener("ended", onDocMediaEvent, true);

    let unlocked = false;
    const unlockEvents = ["pointerdown", "touchstart", "click", "keydown"] as const;
    let listenersAttached = false;

    const handleFirstInteraction = (e: Event) => {
      if (unlocked || userMutedRef.current || hasActiveVideo()) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-bgm-toggle='true']")) return;

      audio.volume = BGM_VOLUME;
      const p = audio.play();
      if (p) {
        p.then(() => {
          unlocked = true;
          setIsPlaying(true);
          if (listenersAttached) {
            unlockEvents.forEach((evt) =>
              window.removeEventListener(evt, handleFirstInteraction, true)
            );
            listenersAttached = false;
          }
        }).catch(() => {});
      }
    };

    const attachUnlock = () => {
      if (listenersAttached) return;
      unlockEvents.forEach((evt) =>
        window.addEventListener(evt, handleFirstInteraction, {
          capture: true,
          passive: true,
        })
      );
      listenersAttached = true;
    };

    if (!hasActiveVideo() && !userMutedRef.current) {
      const p = audio.play();
      if (p) {
        p.then(() => {
          unlocked = true;
          setIsPlaying(true);
        }).catch(() => {
          attachUnlock();
        });
      }
    } else {
      attachUnlock();
    }

    return () => {
      if (listenersAttached) {
        unlockEvents.forEach((evt) =>
          window.removeEventListener(evt, handleFirstInteraction, true)
        );
      }
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      document.removeEventListener("play", onDocMediaEvent, true);
      document.removeEventListener("pause", onDocMediaEvent, true);
      document.removeEventListener("ended", onDocMediaEvent, true);
    };
  }, [attemptPlay, hasActiveVideo]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userMutedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userMutedRef.current = false;
      audio.volume = BGM_VOLUME;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={BGM_SRC}
        loop
        preload="auto"
        playsInline
      />

      <button
        type="button"
        data-bgm-toggle="true"
        onClick={handleToggle}
        aria-label={
          isPlaying
            ? locale === "vi"
              ? "Tắt nhạc nền"
              : "Mute background music"
            : locale === "vi"
            ? "Bật nhạc nền"
            : "Play background music"
        }
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 border border-[#BFDBFE] bg-white/92 backdrop-blur-md px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A1D3B] shadow-[0_8px_24px_rgba(10,29,59,0.12)] hover:border-[#1446A0] hover:text-[#1446A0] transition-colors cursor-pointer"
      >
        <MusicBars active={isPlaying} />
        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#1446A0]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#647896]" />
        )}
        <span>
          {isPlaying
            ? locale === "vi"
              ? "Đang phát nhạc"
              : "Music on"
            : locale === "vi"
            ? "Bật nhạc nền"
            : "Play music"}
        </span>
      </button>
    </>
  );
}
