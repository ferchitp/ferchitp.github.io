"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const specialties = [
  ["Software Engineering", "Full-stack and mobile development."],
  ["AI & Machine Learning", "LLMs, multimodal AI, and model evaluation."],
  ["Independent Research", "Sentra and Clariva."],
  ["Cybersecurity", "Software security and trustworthy AI."],
  ["Leadership", "Association for Women in Computing."],
];

export function DeveloperBadge() {
  const stage = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [override, setOverride] = useState<boolean | null>(null);
  const flipped = hovered ? (override ?? true) : pinned;

  useEffect(() => {
    const target = stage.current;
    if (
      !target ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        target.classList.add("badge-arrived");
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="badge-stage"
      ref={stage}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const element = event.currentTarget;
        const { left, width } = element.getBoundingClientRect();
        const position = Math.max(
          -1,
          Math.min(1, ((event.clientX - left) / width) * 2 - 1),
        );
        element.style.setProperty("--badge-lean", `${-position * 3.5}deg`);
      }}
      onPointerLeave={(event) =>
        event.currentTarget.style.removeProperty("--badge-lean")
      }
    >
      <div className="badge-pendulum">
        <div className="badge-rig">
          <div className="lanyard" aria-hidden="true">
            <span>CINTHIA · TERCEROS</span>
          </div>
          <span className="badge-connector" aria-hidden="true" />
          <button
            className="badge"
            type="button"
            aria-label={
              flipped
                ? "Show front of developer ID"
                : "Show back of developer ID"
            }
            aria-describedby="developer-id-details"
            onPointerEnter={(event) => {
              if (
                event.pointerType === "mouse" &&
                window.matchMedia("(hover: hover) and (pointer: fine)").matches
              )
                setHovered(true);
            }}
            onPointerLeave={() => {
              setHovered(false);
              setOverride(null);
            }}
            onClick={(event) => {
              if (hovered && event.detail > 0) setOverride(!flipped);
              else {
                setPinned(!flipped);
                if (hovered) setOverride(!flipped);
              }
            }}
          >
            <span className={"badge-inner" + (flipped ? " flipped" : "")}>
              <span className="badge-face badge-front" aria-hidden={flipped}>
                <span className="badge-header">
                  <span className="badge-monogram">CT</span>
                  <span>
                    <strong>DEVELOPER ID</strong>
                    <small>Portfolio · 2026</small>
                  </span>
                </span>
                <Image
                  className="badge-portrait"
                  src="/hero/portrait.webp"
                  alt=""
                  width={153}
                  height={153}
                />
                <strong className="badge-name">CINTHIA TERCEROS</strong>
                <span className="badge-major">
                  Computer Science · Virginia Tech
                </span>
                <span className="badge-minor">Mathematics minor</span>
                <span className="badge-fields">
                  <span>
                    <small>ID NO.</small>CT-0001
                  </span>
                  <span>
                    <small>DEPT.</small>Computer Science
                  </span>
                  <span>
                    <small>VALID TILL</small>2027
                  </span>
                </span>
                <span className="badge-security" aria-hidden="true">
                  <span className="badge-barcode" />
                  <span className="badge-seal">CT</span>
                </span>
              </span>
              <span className="badge-face badge-back" aria-hidden={!flipped}>
                <span className="badge-header">
                  <span className="badge-monogram">CT</span>
                  <span>
                    <strong>DEVELOPER ID</strong>
                    <small>Portfolio · 2026</small>
                  </span>
                </span>
                <strong className="badge-back-title">What I do</strong>
                <span className="badge-specialties">
                  {specialties.map(([title, detail]) => (
                    <span className="badge-specialty" key={title}>
                      <span className="badge-check" aria-hidden="true">
                        ✓
                      </span>
                      <span>
                        <strong>{title}</strong>
                        <small>{detail}</small>
                      </span>
                    </span>
                  ))}
                </span>
                <span className="badge-signature">Cinthia</span>
              </span>
            </span>
          </button>
        </div>
      </div>
      <p className="badge-hint">Hover or tap to flip</p>
      <span id="developer-id-details" className="sr-only">
        {flipped
          ? specialties
              .map(([title, detail]) => `${title}. ${detail}`)
              .join(" ")
          : "Cinthia Terceros, Computer Science at Virginia Tech. Mathematics minor. Portfolio ID CT-0001, valid through 2027."}
      </span>
    </div>
  );
}
