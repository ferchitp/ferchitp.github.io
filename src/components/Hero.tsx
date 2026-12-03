"use client";

import { useEffect, useRef, useState } from "react";
import { introduction } from "@/lib/introduction";

function setCaptionMode(player: HTMLVideoElement | null, enabled: boolean) {
  const track = player?.textTracks[0];
  if (track) track.mode = enabled ? "showing" : "disabled";
}

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [error, setError] = useState(false);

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

  async function togglePlay() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      setError(false);
      await player.play();
      setStarted(true);
    } catch {
      setError(true);
    }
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
      <div className={"hero-media" + (started ? " started" : "")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="hero-still"
          src="/hero/character.webp"
          alt="Cinthia’s illustrated character in a white blouse and navy trousers"
          width="725"
          height="887"
          fetchPriority="high"
        />
        <video
          ref={video}
          playsInline
          preload="none"
          muted={muted}
          aria-label="Cinthia’s spoken introduction"
          onLoadedData={(event) =>
            event.currentTarget.classList.toggle(
              "opaque-fallback",
              event.currentTarget.currentSrc.endsWith(".mp4"),
            )
          }
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setStarted(false);
          }}
          onError={() => {
            setPlaying(false);
            setStarted(false);
            setError(true);
          }}
        >
          <source src="/hero/intro.webm" type="video/webm" />
          <source src="/hero/intro.mp4" type="video/mp4" />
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
          <button className="play" type="button" onClick={togglePlay}>
            {playing ? "Pause intro" : started ? "Resume intro" : "Play intro"}
          </button>
          <button
            type="button"
            aria-pressed={muted}
            onClick={() => setMuted(!muted)}
          >
            Mute
          </button>
          <button
            type="button"
            aria-label="Closed captions"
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
        <details className="transcript">
          <summary>Transcript</summary>
          <p>{introduction}</p>
        </details>
      </div>
    </section>
  );
}
