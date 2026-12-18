
import './App.css'

function App() {
  return (
    <main className="app">
      <nav className="navbar">
        <div className="logo">ATH<span>LINK</span></div>
        <div className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#oportunidades">Oportunidades</a>
        </div>
        <button className="login">Iniciar sesión</button>
      </nav>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="eyebrow">THE FUTURE OF SPORTS</span>
          <h1>Your talent.<br />
            <span>Your future.</span>
          </h1>
          <p>
            Conectamos deportistas con oportunidades,
            personas y organizaciones que impulsan su talento.
          </p>
          <div className="hero-buttons">
            <button className="primary">Descubrir oportunidades</button>
            <button className="secondary">Conocer ATHLINK</button>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-icon">A</div>
          <h2>Tu talento merece<br />una oportunidad.</h2>
          <p>CONNECT. COMPETE. GROW.</p>
          <div className="card-line"></div>
          <span>ATHLINK FUND · ATHLINK COMMUNITY</span>
        </div>
      </section>

      <section className="mission" id="nosotros">
        <span>OUR MISSION</span>
        <h2>El talento no debería tener límites.</h2>
        <p>
          Queremos construir una red donde cada deportista
          pueda demostrar su potencial, encontrar oportunidades
          y alcanzar sus objetivos.
        </p>
      </section>

      <footer>
        <div className="logo">ATH<span>LINK</span></div>
        <p>Your talent. Your future.</p>
        <small>© 2026 ATHLINK. All rights reserved.</small>
      </footer>
    </main>
  )
}

export default App
