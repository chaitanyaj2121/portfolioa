// src/components/Education.js
import React from "react"

const Education = () => {
  const education = [
    {
      institution: "Deogiri Institute of Engineering and Management Studies",
      degree: "B.Tech Computer Science (AIML)",
      gpa: "7.5/10.0",
      period: "June 2022 – Present",
      description: "Specialization in AI/ML with focus on web development",
      coursework: "Data Structures, Algorithms, Database Management",
      activities:
        "Active coding club member, participated in multiple hackathons, conducted technical workshops for 100+ students",
    },
  ]

  return (
    <section className="section education">
      <h2>Education</h2>
      {education.map((edu, index) => (
        <div key={index} className="education-item">
          <h3>{edu.institution}</h3>
          <div className="education-details">
            <span>{edu.degree}</span>
            <span>GPA: {edu.gpa}</span>
            <span>{edu.period}</span>
          </div>
          <p>{edu.description}</p>
          <p>
            <strong>Relevant coursework:</strong> {edu.coursework}
          </p>
          <p>
            <strong>Activities:</strong> {edu.activities}
          </p>
        </div>
      ))}
    </section>
  )
}

export default Education
