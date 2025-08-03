// src/App.js
import React from "react"
import Header from "./components/Header"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Education from "./components/Education"
import CoreCompetencies from "./components/CoreCompetencies"
import Contact from "./components/Contact"
import "./App.css"

function App() {
  return (
    <div className="portfolio-container">
      <Header />
      <div className="main-content">
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <CoreCompetencies />
      </div>
      <Contact />
    </div>
  )
}

export default App
