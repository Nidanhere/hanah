import './App.css'

function App() {
  return (
    <main className="portfolio-page">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Portfolio home">
          <span className="brand-mark">R</span>
          <span>Robin</span>
        </a>

        <div className="nav-links">
          <a className="active" href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="#contact">
          Let's talk
          <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Independent designer &amp; developer</p>
          <h1>
            I craft digital
            <br />
            <em>experiences</em>
            <br />
            with purpose.
          </h1>
          <p className="intro">
            Helping ambitious brands turn bold ideas into memorable products,
            from first sketch to final pixel.
          </p>

          <div className="actions">
            <a className="primary-button" href="#work">
              View my work
              <span className="button-arrow" aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="#about">About me <span>↗</span></a>
          </div>

          <div className="availability">
            <span className="status-dot" />
            Available for new projects · 2026
          </div>
        </div>

        <div className="portrait-area" aria-label="Portrait of a creative professional">
          <div className="portrait-ring ring-one" />
          <div className="portrait-ring ring-two" />
          <div className="portrait-frame">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=90"
              alt="Portrait of a creative professional"
            />
          </div>
          <div className="experience-card">
            <strong>8+</strong>
            <span>Years of<br />experience</span>
          </div>
          <div className="project-pill">
            <span className="project-icon">✦</span>
            <div>
              <strong>42</strong>
              <span>projects completed</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="hero-footer" id="work">
        <span>Based in Copenhagen, DK</span>
        <span className="scroll-hint">Scroll to explore <b>↓</b></span>
      </footer>
    </main>
  )
}

export default App
