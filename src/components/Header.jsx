// src/components/Header.js
import React from "react"

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Chaitanya Jawanjal</h1>
        <h2>Full Stack Developer | Firebase Enthusiast</h2>
        <div className="contact-info">
          <span>📍 India</span>
          <span>📱 7588212138</span>
          <span>✉️ chaitanyadjp@gmail.com</span>
        </div>
        <div className="social-links">
          <a
            href="https://linkedin.com/in/chattanya-jawanjal"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/chattanyaj2121"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
