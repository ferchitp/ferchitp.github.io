export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <p className="label">Computer Science · Virginia Tech</p>
        <h1 id="hero-title">Cinthia <em>Terceros</em></h1>
        <p className="hero-focus">Software Engineering &amp; AI Research</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">
            View projects
          </a>
          <a className="button" href="/resume.pdf" download>
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}
