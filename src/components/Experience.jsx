// src/components/Experience.js
import React from "react"

const Experience = () => {
  const experiences = [
    {
      role: "Web Developer",
      company: "AI Health Care",
      period: "December 2024 – July 2025",
      location: "Chhatrapati Sambhajnagar",
      achievements: [
        "Led end-to-end development of scalable AI Health Care web platform",
        "Achieved 40% reduction in manual coordination using Firebase",
        "Partnered with cross-functional teams to optimize user experience",
        "Accelerated deployment timelines by 25%",
      ],
    },
  ]

  return (
    <section className="section experience">
      <h2>Experience</h2>
      {experiences.map((exp, index) => (
        <div key={index} className="experience-item">
          <div className="experience-header">
            <h3>{exp.role}</h3>
            <span className="company">{exp.company}</span>
            <span className="period">{exp.period}</span>
            <span className="location">{exp.location}</span>
          </div>
          <ul>
            {exp.achievements.map((achievement, i) => (
              <li key={i}>{achievement}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Experience
