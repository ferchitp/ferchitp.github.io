"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/lib/content";

export function Projects() {
  const [open, setOpen] = useState<number | null>(0);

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
          {projects.map((project, index) => (
            <article key={project.name} className="project">
              <h3>
                <button
                  className="project-toggle"
                  type="button"
                  id={"project-toggle-" + index}
                  aria-controls={"project-panel-" + index}
                  aria-expanded={open === index}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <span className="project-title">{project.name}</span>
                  <span className="project-focus">{project.focus}</span>
                  <span aria-hidden="true" className="project-sign">
                    {open === index ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                className={
                  "project-panel" + (project.image ? " with-image" : "")
                }
                id={"project-panel-" + index}
                aria-labelledby={"project-toggle-" + index}
                role="region"
                hidden={open !== index}
              >
                <div>
                  <p>{project.problem}</p>
                  <p>{project.contribution}</p>
                  {project.award && (
                    <p className="project-award">{project.award}</p>
                  )}
                  <ul className="tags" aria-label="Technologies">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  {(project.github || project.demo) && (
                    <div className="text-links">
                      {project.github && <a href={project.github}>GitHub</a>}
                      {project.demo && <a href={project.demo}>Live Demo</a>}
                    </div>
                  )}
                </div>
                {project.image && (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
