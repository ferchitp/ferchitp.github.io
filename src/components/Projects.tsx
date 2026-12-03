"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { projects } from "@/lib/content";
import { CalcGuardPreview } from "./CalcGuardPreview";
import { BakeryMedia, HokieMedia } from "./ProjectMedia";

const styles = ["homecrew", "hokie", "calcguard", "bakery"] as const;

export function Projects() {
  const [open, setOpen] = useState(0);
  const toggles = useRef<Array<HTMLButtonElement | null>>([]);

  return (
    <section
      className="section projects"
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <p className="label">Software engineering projects</p>
          <h2 id="projects-title">
            Things I’ve <em>built.</em>
          </h2>
        </div>
        <div className="project-list">
          {projects.map((project, index) => {
            const active = open === index;
            return (
              <article
                className="project"
                data-project={styles[index]}
                data-active={active}
                key={project.name}
              >
                <h3 className="project-heading">
                  <button
                    className="project-toggle"
                    type="button"
                    id={`project-toggle-${index}`}
                    ref={(element) => {
                      toggles.current[index] = element;
                    }}
                    aria-label={project.name}
                    aria-controls={`project-panel-${index}`}
                    aria-expanded={active}
                    onClick={() => setOpen(index)}
                    onKeyDown={(event) => {
                      const last = projects.length - 1;
                      const movement = {
                        ArrowRight: (index + 1) % projects.length,
                        ArrowDown: (index + 1) % projects.length,
                        ArrowLeft: (index + last) % projects.length,
                        ArrowUp: (index + last) % projects.length,
                        Home: 0,
                        End: last,
                      };
                      if (!(event.key in movement)) return;
                      event.preventDefault();
                      const next = movement[event.key as keyof typeof movement];
                      setOpen(next);
                      toggles.current[next]?.focus();
                    }}
                  >
                    <span className="project-title">{project.name}</span>
                    <span className="project-sign" aria-hidden="true">
                      {active ? "•" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  className="project-panel"
                  id={`project-panel-${index}`}
                  aria-labelledby={`project-toggle-${index}`}
                  role="region"
                  aria-hidden={!active}
                  inert={!active}
                >
                  <div className="project-panel-overflow">
                    <div className="project-content">
                      <div className="project-copy">
                        <p className="project-focus">{project.focus}</p>
                        {project.award && (
                          <p className="project-award">{project.award}</p>
                        )}
                        <p>{project.problem}</p>
                        <p>{project.contribution}</p>
                        <ul className="tags" aria-label="Technologies">
                          {project.technologies.map((technology) => (
                            <li key={technology}>{technology}</li>
                          ))}
                        </ul>
                        {(project.github || project.demo) && (
                          <div className="text-links">
                            {project.github && (
                              <a href={project.github}>GitHub</a>
                            )}
                            {project.demo && (
                              <a href={project.demo}>Live Demo</a>
                            )}
                            {index === 2 && (
                              <a href="https://devpost.com/software/calcguard">
                                HackViolet submission
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      {project.image && (
                        <div className="project-media homecrew-media">
                          <figure className="browser-preview">
                            <figcaption>
                              <span aria-hidden="true" />
                              <span aria-hidden="true" />
                              <span aria-hidden="true" />
                              <strong>HomeCrew</strong>
                            </figcaption>
                            <Image
                              src={project.image.src}
                              alt={project.image.alt}
                              width={project.image.width}
                              height={project.image.height}
                            />
                          </figure>
                        </div>
                      )}
                      {index === 1 && <HokieMedia active={active} />}
                      {index === 2 && <CalcGuardPreview />}
                      {index === 3 && <BakeryMedia active={active} />}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
