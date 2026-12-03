"use client";

import { useEffect, useRef } from "react";
import { education, experience } from "@/lib/content";

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !timeline.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    timeline.current
      .querySelectorAll("li")
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section wrap"
      id="experience"
      tabIndex={-1}
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <p className="label">Education &amp; experience</p>
        <h2 id="experience-title">
          Learning <em>&amp; working.</em>
        </h2>
      </div>
      <div className="timeline-grid" ref={timeline}>
        {[
          { label: "Education", entries: education },
          { label: "Professional experience", entries: experience },
        ].map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ol className="timeline">
              {group.entries.map((entry) => (
                <li key={entry.title}>
                  <p className="label">{entry.date}</p>
                  <h4>{entry.title}</h4>
                  <p className="timeline-role">{entry.role}</p>
                  {entry.description && <p>{entry.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
