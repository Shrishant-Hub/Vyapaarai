
import { useState } from "react";

function Navbar() {
  const [language, setLanguage] = useState("English");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#" className="logo">
        <span className="logo-icon">V</span>
        <span>
          Vyapaar<span className="logo-ai">AI</span>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
      </div>

      <div className="nav-actions">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          aria-label="Choose language"
        >
          <option value="English">English</option>
          <option value="ಕನ್ನಡ">ಕನ್ನಡ</option>
          <option value="हिन्दी">हिन्दी</option>
        </select>

        <a href="#get-started" className="login-link">Login</a>
        <a href="#get-started" className="nav-cta">Get Started ↗</a>
      </div>
    </nav>
  );
}

export default Navbar;
