"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { introduction } from "@/lib/introduction";

function setCaptionMode(player: HTMLVideoElement | null, enabled: boolean) {
  const track = player?.textTracks[0];
  if (track) track.mode = enabled ? "showing" : "disabled";
}

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(notify: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const attemptedAutoplay = useRef(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const [manual, setManual] = useState(false);
  const [ready, setReady] = useState(false);
  const [opaque, setOpaque] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [captions, setCaptions] = useState(false);
  const [error, setError] = useState(false);
  const [playBlocked, setPlayBlocked] = useState(false);
  const showFallback = error || (prefersReducedMotion && !manual);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (window.matchMedia(reducedMotion).matches) {
      if (!manual) player.pause();
      return;
    }
    if (attemptedAutoplay.current) return;
    attemptedAutoplay.current = true;
    // Muted inline autoplay can still be blocked by a browser or power-saving mode.
    player.play().catch(() => {});
  }, [prefersReducedMotion, manual]);

  useEffect(() => {
    const target = section.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.25) video.current?.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    const onVisibility = () => {
      if (document.hidden) video.current?.pause();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const player = video.current;
    const finalSource = player?.querySelector("source:last-of-type");
    if (!player || !finalSource) return;

    function markUnavailable() {
      setPlaying(false);
      setError(true);
    }

    // A preloaded source can finish or fail before React hydrates this component.
    let current = true;
    queueMicrotask(() => {
      if (!current) return;
      if (
        player.error ||
        player.networkState === HTMLMediaElement.NETWORK_NO_SOURCE
      ) {
        markUnavailable();
      } else if (player.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        setOpaque(player.currentSrc.endsWith(".mp4"));
        setReady(true);
      }
    });
    finalSource.addEventListener("error", markUnavailable);
    player.addEventListener("error", markUnavailable);
    return () => {
      current = false;
      finalSource.removeEventListener("error", markUnavailable);
      player.removeEventListener("error", markUnavailable);
    };
  }, []);

  function play(player: HTMLVideoElement) {
    setManual(true);
    setPlayBlocked(false);
    player.play().catch(() => setPlayBlocked(true));
  }

  function togglePlay() {
    const player = video.current;
    if (!player) return;
    if (player.paused) play(player);
    else player.pause();
  }

  function toggleSound() {
    const player = video.current;
    if (!player) return;
    if (!player.muted) {
      player.muted = true;
      return;
    }
    // Start from the beginning so visitors hear the complete introduction.
    player.muted = false;
    player.currentTime = 0;
    play(player);
  }

  return (
    <section
      className="hero"
      id="top"
      ref={section}
      aria-labelledby="hero-title"
    >
      <div className="hero-word" aria-hidden="true">
        CINTHIA
      </div>
      <div className="hero-media">
        {showFallback && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="hero-fallback"
            src="/hero/intro-fallback.webp"
            alt="Cinthia’s illustrated character in a white blouse and navy trousers"
            width="840"
            height="1080"
          />
        )}
        <video
          ref={video}
          className={[
            ready && !showFallback && "ready",
            opaque && "opaque-fallback",
          ]
            .filter(Boolean)
            .join(" ")}
          playsInline
          preload={showFallback ? "metadata" : "auto"}
          muted={muted}
          aria-hidden={showFallback || undefined}
          aria-label="Cinthia’s spoken introduction"
          onLoadedData={(event) => {
            const player = event.currentTarget;
            setOpaque(player.currentSrc.endsWith(".mp4"));
            setReady(true);
          }}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          onPlaying={() => {
            setReady(true);
            setPlaying(true);
            setStarted(true);
            setEnded(false);
            setPlayBlocked(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setEnded(true);
          }}
        >
          <source src="/hero/flow-intro.webm" type="video/webm" />
          <source src="/hero/flow-intro.mp4" type="video/mp4" />
          <track
            kind="captions"
            label="English"
            src="/hero/intro.en.vtt"
            srcLang="en"
          />
        </video>
      </div>
      <div className="hero-copy">
        <p className="label">Virginia Tech · Computer Science</p>
        <h1 id="hero-title">
          Software Engineering <em>&amp; AI.</em>
        </h1>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            Explore my work
          </a>
          <a className="button" href="#research">
            View my research
          </a>
        </div>
        <div className="text-links">
          <a href="/resume.pdf" download>
            Download résumé
          </a>
          <a href="#contact">Contact me</a>
        </div>
      </div>
      <div className="hero-controls">
        <div
          className="player-controls"
          role="group"
          aria-label="Introduction playback"
        >
          <button
            className="play"
            type="button"
            onClick={togglePlay}
            disabled={error}
          >
            {playing
              ? "Pause intro"
              : ended
                ? "Replay intro"
                : started
                  ? "Resume intro"
                  : "Play intro"}
          </button>
          <button type="button" onClick={toggleSound} disabled={error}>
            {muted ? "Play with sound" : "Mute"}
          </button>
          <button
            type="button"
            aria-label="Closed captions"
            disabled={error}
            aria-pressed={captions}
            onClick={() => {
              setCaptionMode(video.current, !captions);
              setCaptions(!captions);
            }}
          >
            CC
          </button>
        </div>
        {error && (
          <p role="status">Playback is unavailable. The transcript is below.</p>
        )}
        {playBlocked && !error && (
          <p role="status">Try Play intro, or read the transcript below.</p>
        )}
        <details className="transcript">
          <summary>Transcript</summary>
          <p>{introduction}</p>
        </details>
      </div>
    </section>
  );
}
