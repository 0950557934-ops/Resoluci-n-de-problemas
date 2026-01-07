import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="navbar">
        <div className="navbar-container container">
          <div className="logo">NovaTech<span className="dot">.</span></div>
          <nav className="nav-links">
            <a href="#" className="active">Inicio</a>
            <a href="#">Soluciones</a>
            <a href="#">Nosotros</a>
            <a href="#" className="btn-contact">Contacto</a>
          </nav>
        </div>
      </header>

      <section className="hero-section">
        <div className="container hero-content">
          <h1>Impulsa tu negocio hacia el futuro digital</h1>
          <p className="hero-subtitle">
            Creamos soluciones tecnológicas a medida que transforman la manera en que tu empresa opera y crece. Diseño moderno, resultados reales.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Comenzar Ahora</button>
            <button className="btn btn-outline">Ver Demo</button>
          </div>
        </div>
      </section>

      <section className="info-section">
        <div className="container">
          <h2 className="section-title">¿Por qué elegirnos?</h2>
          <div className="cards-grid">

            <div className="card">
              <div className="card-icon">🚀</div>
              <h3>Innovación Rápida</h3>
              <p>Implementamos las últimas tecnologías para mantenerte por delante de la competencia.</p>
            </div>

            <div className="card">
              <div className="card-icon">🛡️</div>
              <h3>Seguridad Total</h3>
              <p>Protegemos tus datos y los de tus clientes con los más altos estándares de ciberseguridad.</p>
            </div>

            <div className="card">
              <div className="card-icon">💡</div>
              <h3>Diseño Inteligente</h3>
              <p>Interfaces intuitivas centradas en el usuario que mejoran la experiencia y la conversión.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-section">
        <div className="container footer-content">
          <div className="footer-brand">
            NovaTech<span className="dot">.</span>
          </div>
          <p className="copyright">
            © 2024 NovaTech Solutions. Actividad de Diseño React.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App