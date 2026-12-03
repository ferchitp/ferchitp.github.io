"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  ["about", "About"],
  ["research", "Research"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menu = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.transform =
          "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      let current = "";
      sections.forEach((section) => {
        if (
          section &&
          section.getBoundingClientRect().top < window.innerHeight * 0.35
        )
          current = section.id;
      });
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header
        className="nav-shell"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" onClick={() => setOpen(false)}>
            <span className="mark">CT</span>
            <span>Cinthia Terceros</span>
          </a>
          <button
            ref={menu}
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <div
            className={"nav-links" + (open ? " is-open" : "")}
            id="nav-links"
          >
            {links.map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => {
                  if (open)
                    document.getElementById(id)?.focus({ preventScroll: true });
                  setOpen(false);
                }}
              >
                {label}
              </a>
            ))}
          </div>
          <a className="nav-resume" href="/resume.pdf" download>
            Résumé
          </a>
        </nav>
        <span className="scroll-progress" ref={progress} aria-hidden="true" />
      </header>
    </>
  );
}
