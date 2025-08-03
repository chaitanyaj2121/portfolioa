// src/components/Skills.js
import React from "react"

const Skills = () => {
  const skillCategories = [
    {
      name: "Programming Languages",
      skills: ["JavaScript", "Java", "Python", "HTML5", "SQL"],
    },
    {
      name: "Frontend Technologies",
      skills: [
        "React.js",
        "Bootstrap",
        "Tailwind CSS",
        "Material-UI",
        "Responsive Design",
        "CSS Grid",
      ],
    },
    {
      name: "Backend Technologies",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Firebase Authentication",
        "API Development",
      ],
    },
    {
      name: "Databases & Cloud",
      skills: [
        "Firebase Firestore",
        "MongoDB",
        "SQL",
        "Database Design",
        "NoSQL",
      ],
    },
    {
      name: "Development Tools",
      skills: ["Git/GitHub", "Docker", "NPM", "VS Code", "Figma", "Postman"],
    },
    {
      name: "Methodologies & Concepts",
      skills: [
        "Test-Driven Development",
        "Object-Oriented Programming",
        "Data Structures",
        "Algorithms",
        "MVC Architecture",
      ],
    },
  ]

  return (
    <section className="section skills">
      <h2>Technical Skills</h2>
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h3>{category.name}</h3>
            <div className="skill-list">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
