export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="label">Computer Science · Virginia Tech</p>
          <h1 id="hero-title">Cinthia <em>Terceros</em></h1>
          <p className="hero-focus">Software Engineering &amp; AI</p>
          <p className="hero-summary">
            I build web and mobile applications and study how to evaluate and
            improve the reliability of AI systems.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">View projects</a>
            <a className="button" href="#research">Explore research</a>
          </div>
          <div className="text-links">
            <a href="/resume.pdf" download>Download résumé</a>
            <a href="#contact">Contact me</a>
          </div>
        </div>
        <div className="hero-highlights">
          <p className="label">Selected work</p>
          <a href="#sentra"><strong>Sentra</strong><span>AI-assisted software security analysis</span></a>
          <a href="#clariva"><strong>Clariva</strong><span>Vision-language model evaluation</span></a>
          <a href="#experience"><strong>Virginia Tech Astrobotics</strong><span>Robotics software development</span></a>
        </div>
      </div>
    </section>
  );
}
