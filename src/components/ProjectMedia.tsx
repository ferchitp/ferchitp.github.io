"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const asset = "/projects/";

function ProjectClip({
  active,
  file,
  poster,
  label,
  pixel = false,
}: {
  active: boolean;
  file: string;
  poster: string;
  label: string;
  pixel?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [lowMotion, setLowMotion] = useState(true);
  const [intent, setIntent] = useState<"auto" | "paused" | "play">("auto");
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const source =
    active && inView && !failed && (!lowMotion || intent === "play")
      ? asset + file
      : undefined;

  useEffect(() => {
    const player = video.current;
    if (!player || !active) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting && entry.intersectionRatio >= 0.18);
      },
      { threshold: 0.18 },
    );
    watcher.observe(player);
    return () => {
      watcher.disconnect();
      player.pause();
    };
  }, [active]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setLowMotion(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    function syncPlayback() {
      if (!player) return;
      if (source && intent !== "paused" && !document.hidden) {
        player.play().catch(() => {});
      } else {
        player.pause();
      }
    }
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      document.removeEventListener("visibilitychange", syncPlayback);
      player.pause();
    };
  }, [source, intent]);

  return (
    <div className={"clip-shell" + (pixel ? " clip-pixel" : "")}>
      <video
        ref={video}
        src={source}
        poster={asset + poster}
        preload="none"
        muted
        playsInline
        loop
        aria-label={label}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
        onError={() => {
          if (source) {
            setFailed(true);
            setPlaying(false);
          }
        }}
      />
      {failed ? (
        <p className="clip-fallback" role="status">
          Preview image shown
        </p>
      ) : (
        <button
          type="button"
          className="clip-control"
          aria-label={`${playing ? "Pause" : "Play"} ${label}`}
          onClick={() => {
            const player = video.current;
            if (playing) {
              setIntent("paused");
              player?.pause();
            } else {
              setIntent("play");
              if (source) player?.play().catch(() => {});
            }
          }}
        >
          <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
        </button>
      )}
    </div>
  );
}

export function HokieMedia({ active }: { active: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [watching, setWatching] = useState(false);

  useEffect(() => {
    if (!active && dialog.current?.open) dialog.current.close();
  }, [active]);

  return (
    <div className="project-media hokie-media">
      <div className="phone-pair">
        <figure className="support-phone">
          <div className="project-phone">
            <Image
              src={asset + "hokie-preferences.webp"}
              width={576}
              height={1142}
              alt="Accessibility preferences in HokieAssist"
            />
          </div>
          <figcaption>Accessibility preferences</figcaption>
        </figure>
        <figure className="main-phone">
          <div className="project-phone">
            <ProjectClip
              active={active && !watching}
              file="hokie-preview.mp4"
              poster="hokie-home.webp"
              label="HokieAssist preview"
            />
          </div>
          <figcaption>App walkthrough</figcaption>
        </figure>
        <figure className="support-phone">
          <div className="project-phone">
            <Image
              src={asset + "hokie-route.webp"}
              width={576}
              height={1142}
              alt="HokieAssist recommended campus route and included accommodations"
            />
          </div>
          <figcaption>Personalized route</figcaption>
        </figure>
      </div>
      <button
        className="media-link"
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          setWatching(true);
        }}
      >
        Watch Demo
      </button>
      <dialog
        className="project-dialog"
        aria-labelledby="hokie-demo-title"
        ref={dialog}
        onClose={() => setWatching(false)}
      >
        <div className="project-dialog-head">
          <h3 id="hokie-demo-title">HokieAssist walkthrough</h3>
          <button
            type="button"
            className="media-link"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
        {watching && (
          // The walkthrough is silent.
          <video
            src={asset + "hokie-demo.mp4"}
            poster={asset + "hokie-home.webp"}
            preload="none"
            controls
            playsInline
            aria-label="Full silent HokieAssist walkthrough"
          />
        )}
      </dialog>
    </div>
  );
}

export function BakeryMedia({ active }: { active: boolean }) {
  return (
    <div className="project-media bakery-media">
      <figure className="game-window">
        <figcaption>
          Cinthia’s Bakery <span>Gameplay footage</span>
        </figcaption>
        <ProjectClip
          active={active}
          file="bakery-preview.mp4"
          poster="bakery-storefront.webp"
          label="Cinthia’s Bakery gameplay"
          pixel
        />
      </figure>
      <div className="game-stills">
        <Image
          src={asset + "bakery-storefront.webp"}
          alt="Original bakery storefront, player character and pink tree"
          width={854}
          height={370}
        />
        <Image
          src={asset + "bakery-platforms.webp"}
          alt="Original level with suspended platforms, spikes, obstacles and a collectible"
          width={854}
          height={370}
        />
      </div>
    </div>
  );
}
