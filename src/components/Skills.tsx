"use client";

import Image from "next/image";
import { useState } from "react";
import { skillGroups, skillProjects } from "@/lib/content";

const skillMarks: Record<string, string> = {
  Python: "python",
  TypeScript: "typescript",
  JavaScript: "javascript",
  React: "react",
  Flask: "flask",
  Firebase: "firebase",
  Swift: "swift",
  SQLite: "sqlite",
  "Next.js": "nextdotjs",
  FastAPI: "fastapi",
  "Google Cloud": "googlecloud",
  Expo: "expo",
  Unity: "unity",
  Aseprite: "aseprite",
  Jest: "jest",
  "Hugging Face Transformers": "huggingface",
};

type Category = keyof typeof skillGroups;
const categories = Object.keys(skillGroups) as Category[];
const tiles = categories
  .flatMap((category, group) =>
    skillGroups[category].map(([symbol, name]) => ({
      symbol,
      name,
      category,
      group,
    })),
  )
  .map((skill, i) => ({ ...skill, index: String(i + 1).padStart(2, "0") }));

export function Skills() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [selectedName, setSelectedName] = useState("Python");
  const shown = tiles.filter(
    (tile) => category === "All" || category === tile.category,
  );
  const selected = shown.find((tile) => tile.name === selectedName) ?? shown[0];
  const mark = skillMarks[selected.name];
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
        aria-label="Filter skills by category"
      >
        {(["All", ...categories] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === category}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="skills-layout">
        <div className="skills-grid">
          {shown.map((tile) => (
            <button
              key={tile.name}
              type="button"
              data-group={tile.group}
              className="skill-tile"
              aria-label={
                tile.name + ", " + tile.category + ", skill " + tile.index
              }
              aria-pressed={tile.name === selected.name}
              onClick={() => setSelectedName(tile.name)}
            >
              <span className="skill-index">{tile.index}</span>
              <strong>{tile.symbol}</strong>
              <span>{tile.name}</span>
            </button>
          ))}
        </div>
        <aside
          className="inspector"
          aria-label="Selected skill"
          aria-live="polite"
        >
          <p className="label">{selected.category}</p>
          {mark ? (
            <Image
              className="inspector-mark"
              src={`/skill-marks/${mark}.svg`}
              alt=""
              width={28}
              height={28}
            />
          ) : (
            <p className="inspector-symbol" aria-hidden="true">
              {selected.symbol}
            </p>
          )}
          <h3>{selected.name}</h3>
          {matches.length > 0 ? (
            <>
              <p>Used in</p>
              <ul>
                {matches.map((project) => (
                  <li key={project.name}>
                    <a href={project.href}>{project.name}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>Listed in my technical skills.</p>
          )}
        </aside>
      </div>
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
    </section>
  );
}
