"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { awards, danceOfNations2026, leadership, profile } from "@/lib/content";
import { email } from "@/lib/contact";

export function Leadership() {
  return (
    <section
      className="section leadership"
      id="leadership"
      aria-labelledby="leadership-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <p className="label">Leadership &amp; involvement</p>
          <h2 id="leadership-title">
            Campus &amp; <em>community.</em>
          </h2>
        </div>
        <article className="mb-12 grid gap-6 border-y border-[var(--line)] py-6 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-10">
          <Image
            src="/community/dance-of-nations-2026.webp"
            width={1080}
            height={709}
            alt="Two dancers in traditional dress perform together onstage at Dance of Nations"
            className="h-auto w-full rounded-lg"
          />
          <div>
            <p className="label mb-3">{danceOfNations2026.date}</p>
            <h3>{danceOfNations2026.title}</h3>
            <p className="timeline-role mt-3">{danceOfNations2026.role}</p>
            <p>{danceOfNations2026.description}</p>
            <div className="text-links">
              <a href={danceOfNations2026.gallery}>View the Virginia Tech News photo gallery</a>
            </div>
          </div>
        </article>
        <div className="leadership-grid">
          {leadership.map((item) => (
            <article key={item.title}>
              <p className="label">{item.date}</p>
              <h3>{item.title}</h3>
              <p className="timeline-role">{item.role}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  const gallery = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const section = region.current;
    const row = gallery.current;
    const anchor = pin.current;
    if (!section || !row || !anchor) return;
    const media = window.matchMedia(
      "(min-width: 1000px) and (min-height: 680px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const render = () => {
      if (!media.matches) return;
      const top = Number.parseFloat(getComputedStyle(anchor).top);
      const start =
        section.offsetTop +
        Number.parseFloat(getComputedStyle(section).paddingTop) -
        top;
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - start) / (window.innerHeight / 2)),
      );
      row.scrollLeft = progress * (row.scrollWidth - row.clientWidth);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
    const configure = () => {
      section.classList.toggle("awards-pinned", media.matches);
      schedule();
    };
    configure();
    media.addEventListener("change", configure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function move(index: number) {
    const row = gallery.current;
    const section = region.current;
    const anchor = pin.current;
    if (!row || !section || !anchor) return;
    if (section.classList.contains("awards-pinned")) {
      const top = Number.parseFloat(getComputedStyle(anchor).top);
      const start =
        section.offsetTop +
        Number.parseFloat(getComputedStyle(section).paddingTop) -
        top;
      window.scrollTo({
        top: start + (index * window.innerHeight) / 2,
        behavior: "smooth",
      });
    } else {
      row.scrollTo({ left: row.clientWidth * index, behavior: "smooth" });
    }
  }

  return (
    <section
      className="section wrap"
      id="awards"
      ref={region}
      aria-labelledby="awards-title"
    >
      <div className="award-pin" ref={pin}>
        <div className="section-heading">
          <p className="label">Awards &amp; achievements</p>
          <h2 id="awards-title">
            Proud <em>moments.</em>
          </h2>
        </div>
        <div
          className="award-gallery"
          ref={gallery}
          id="award-gallery"
          onScroll={(event) => {
            const row = event.currentTarget;
            setCurrent(row.scrollLeft > row.clientWidth / 2 ? 1 : 0);
          }}
        >
          {awards.map((award) => (
            <article key={award.project} className="award">
              <p className="label">{award.project}</p>
              <h3>{award.place}</h3>
              <p>{award.event}</p>
            </article>
          ))}
        </div>
        <div
          className="award-controls"
          role="group"
          aria-label="Achievement gallery controls"
        >
          <button
            type="button"
            className="button"
            aria-controls="award-gallery"
            disabled={current === 0}
            onClick={() => move(0)}
          >
            Previous
          </button>
          <span className="label" aria-live="polite">
            {current + 1} / {awards.length}
          </span>
          <button
            type="button"
            className="button"
            aria-controls="award-gallery"
            disabled={current === awards.length - 1}
            onClick={() => move(1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Email copied.");
    } catch {
      setStatus("Select the email address to copy it.");
    }
  }

  return (
    <footer
      className="section contact"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <p className="label">Contact</p>
        <h2 id="contact-title">
          Let’s build something <em>together.</em>
        </h2>
        <div className="email-row">
          <a href={"mailto:" + email}>{email}</a>
          <button type="button" className="button" onClick={copyEmail}>
            Copy email
          </button>
        </div>
        <p className="copy-status" role="status">
          {status}
        </p>
        <div className="footer-row">
          <div className="text-links">
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href="/resume.pdf" download>
              Download résumé
            </a>
          </div>
          <a className="back-top" href="#top">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
