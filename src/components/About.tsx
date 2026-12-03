import { DeveloperBadge } from "./DeveloperBadge";

const facts = [
  ["Originally from", "Cochabamba, Bolivia"],
  ["Based in", "Blacksburg, Virginia"],
  ["Studying", "Virginia Tech · Computer Science"],
  ["Class of", "2027"],
  [
    "Current role",
    "Student Assistant · CS Graduate Programs Office, Virginia Tech",
  ],
  ["Focus", "Artificial Intelligence, Machine Learning & Cybersecurity"],
];

export function About() {
  return (
    <section
      className="section wrap about"
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <div className="about-intro">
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
      <DeveloperBadge />
      <div className="about-facts">
        <h3 className="label">Quick Facts</h3>
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
