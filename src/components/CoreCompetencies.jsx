// src/components/CoreCompetencies.js
import React from "react"

const CoreCompetencies = () => {
  const competencies = [
    {
      category: "Leadership & Management",
      skills: [
        "Team Leadership",
        "Project Management",
        "Mentoring",
        "Cross-functional Collaboration",
      ],
    },
    {
      category: "Communication",
      skills: [
        "Client Relations",
        "Presentation Skills",
        "Technical Documentation",
        "Stakeholder Management",
      ],
    },
    {
      category: "Problem-Solving",
      skills: [
        "Critical Thinking",
        "Analytical Skills",
        "Innovation",
        "Creative Problem-Solving",
      ],
    },
    {
      category: "Professional Skills",
      skills: [
        "Time Management",
        "Adaptability",
        "Attention to Detail",
        "Results-Driven",
        "Self-Motivated",
      ],
    },
  ]

  return (
    <section className="section competencies">
      <h2>Core Competencies</h2>
      <div className="competencies-container">
        {competencies.map((comp, index) => (
          <div key={index} className="competency-category">
            <h3>{comp.category}</h3>
            <ul>
              {comp.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CoreCompetencies
