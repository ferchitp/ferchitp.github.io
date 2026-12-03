"use client";

import Image from "next/image";
import { useState } from "react";
import {
  skillFamilies,
  skillProjects,
  skills,
  type Skill,
  type SkillFamily,
} from "@/lib/skills";

const conceptPaths = {
  code: "M9 6 3 12l6 6m6-12 6 6-6 6m-2-14-2 16",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  network:
    "M12 6v4m-7 7v-4h14v4m-7-4v4M10 3h4v3h-4zM3 17h4v4H3zm7 0h4v4h-4zm7 0h4v4h-4z",
  chart: "M4 3v17h17M8 15l4-5 4 2 4-6",
  spark: "m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z",
  image: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M16 8h.01",
};

const tiles: ReadonlyArray<Skill & { index: string }> = skills.map(
  (skill, index) => ({
    ...skill,
    index: String(index + 1).padStart(2, "0"),
  }),
);
type Tile = (typeof tiles)[number];

function SkillMark({ skill }: { skill: Tile }) {
  if (skill.logos?.length) {
    return (
      <span
        className={
          "skill-mark-images" + (skill.logos.length > 1 ? " paired" : "")
        }
      >
        {skill.logos.map((logo) => (
          <Image
            key={logo}
            src={`/skill-marks/color/${logo}.svg`}
            alt=""
            width={132}
            height={132}
            loading="eager"
            unoptimized
          />
        ))}
      </span>
    );
  }

  return (
    <svg
      className="skill-concept"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={conceptPaths[skill.icon ?? "code"]} />
    </svg>
  );
}

export function Skills() {
  const [family, setFamily] = useState<SkillFamily | null>(null);
  const [preview, setPreview] = useState<{
    current: Tile;
    previous: Tile | null;
  }>({
    current: tiles[0],
    previous: null,
  });

  function select(skill: Tile) {
    setPreview((active) =>
      active.current === skill
        ? active
        : { current: skill, previous: active.current },
    );
  }

  const selected = preview.current;
  const familyName = skillFamilies.find(
    ([key]) => key === selected.family,
  )?.[1];
  const matches = skillProjects.filter((project) =>
    project.technologies.includes(selected.name),
  );

  return (
    <section
      className="section wrap"
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <p className="label">Technical skills</p>
        <h2 id="skills-title">
          The periodic table <em>of me.</em>
        </h2>
      </div>
      <div
        className="skill-filters"
        role="group"
        aria-label="Highlight skills by family"
      >
        <button
          type="button"
          aria-pressed={family === null}
          onClick={() => setFamily(null)}
        >
          All
        </button>
        {skillFamilies.map(([key, label]) => (
          <button
            type="button"
            key={key}
            data-family={key}
            aria-pressed={family === key}
            onClick={() => setFamily(family === key ? null : key)}
          >
            <span className="skill-swatch" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <div className="skills-layout">
        <div className="skills-grid">
          {tiles.map((tile) => (
            <button
              key={tile.name}
              type="button"
              data-family={tile.family}
              data-dimmed={family !== null && tile.family !== family}
              className="skill-tile"
              aria-label={`${tile.name}, ${skillFamilies.find(([key]) => key === tile.family)?.[1]}, skill ${tile.index}`}
              aria-pressed={tile === selected}
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" ||
                  event.pointerType === "pen"
                )
                  select(tile);
              }}
              onFocus={() => select(tile)}
              onClick={() => select(tile)}
            >
              <span className="skill-index" aria-hidden="true">
                {tile.index}
              </span>
              <strong aria-hidden="true">{tile.symbol}</strong>
              <span>{tile.name}</span>
            </button>
          ))}
        </div>
        <aside className="inspector" aria-label="Selected skill">
          <div className="skill-mark-stage" aria-hidden="true">
            {preview.previous && (
              <div
                className="skill-mark-layer leaving"
                key={`previous-${preview.previous.index}`}
              >
                <SkillMark skill={preview.previous} />
              </div>
            )}
            <div className="skill-mark-layer arriving" key={selected.index}>
              <SkillMark skill={selected} />
            </div>
          </div>
          <div className="inspector-copy" aria-live="polite" aria-atomic="true">
            <p className="label">{familyName}</p>
            <h3>{selected.name}</h3>
            <p>{selected.context ?? "Listed in my technical skills."}</p>
            {matches.length > 0 && (
              <>
                <p className="skill-used-in">Used in</p>
                <ul>
                  {matches.map((project) => (
                    <li key={project.name}>
                      <a href={project.href}>{project.name}</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>
      <div className="skill-languages">
        <p className="label">Spoken languages</p>
        <dl className="languages">
          <div>
            <dt>Spanish</dt>
            <dd>Native</dd>
          </div>
          <div>
            <dt>English</dt>
            <dd>Fluent</dd>
          </div>
          <div>
            <dt>German</dt>
            <dd>Basic</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
