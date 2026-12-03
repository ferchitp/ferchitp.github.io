"use client";

import { useState } from "react";

export function About() {
  const [flipped, setFlipped] = useState(false);
  return (
    <section
      className="section wrap about"
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <div>
        <p className="label">About</p>
        <h2 id="about-title">
          Hi, I’m <em>Cinthia.</em>
        </h2>
        <p className="lead">
          I’m a computer science senior at Virginia Tech with a mathematics
          minor. I build software and study where AI systems succeed, where they
          fail, and how to measure the difference.
        </p>
        <p>
          My independent research explores AI-assisted software security and
          vision-language model reliability. I also enjoy building accessible
          mobile tools, working across a team, and turning prototypes into
          experiences people can use.
        </p>
        <div className="text-links">
          <a href="/resume.pdf" download>
            Résumé
          </a>
          <a href="https://github.com/ferchitp">GitHub</a>
          <a href="https://www.linkedin.com/in/cinthia-terceros26/">LinkedIn</a>
        </div>
      </div>
      <div className="badge-stage">
        <div className="lanyard" aria-hidden="true">
          <span />
        </div>
        <button
          className="badge"
          type="button"
          aria-label={
            flipped ? "Show front of developer ID" : "Show back of developer ID"
          }
          aria-describedby="developer-id-details"
          onClick={() => setFlipped(!flipped)}
        >
          <span className={"badge-inner" + (flipped ? " flipped" : "")}>
            <span className="badge-face badge-front" aria-hidden={flipped}>
              <span className="badge-header">
                <span>CT</span> Developer ID
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/portrait.webp"
                alt="Professional portrait of Cinthia Terceros"
                width="150"
                height="150"
                loading="lazy"
              />
              <strong>Cinthia Terceros</strong>
              <span>Computer Science · Virginia Tech</span>
              <span>Mathematics minor · May 2027</span>
              <span className="badge-hint">Flip card</span>
            </span>
            <span className="badge-face badge-back" aria-hidden={!flipped}>
              <span className="badge-header">Developer ID</span>
              <strong>Research interests</strong>
              <span>Trustworthy AI</span>
              <span>Software security and reliability</span>
              <span>Multimodal AI and NLP</span>
              <span className="badge-hint">Flip card</span>
            </span>
          </span>
        </button>
        <span id="developer-id-details" className="sr-only">
          {flipped
            ? "Research interests include trustworthy AI, software security and reliability, multimodal AI, and natural language processing."
            : "Cinthia Terceros, Computer Science at Virginia Tech. Mathematics minor. Expected graduation May 2027."}
        </span>
      </div>
    </section>
  );
}
