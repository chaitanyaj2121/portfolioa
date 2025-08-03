// src/components/Projects.js
import React from "react"

const Projects = () => {
  const projects = [
    {
      title: "Smart Serve – SaaS for Food/Mess Subscription Management",
      github: "https://github.com/chaitanyaj2121/SmartServe",
      demo: "https://www.youtube.com/demo-video",
      description:
        "Full-stack SaaS web platform for managing customer subscriptions and notifications",
      features: [
        "Firebase Auth + Firestore for secure login and real-time sync",
        "MongoDB for session storage, Cloudinary for image handling",
        "Modular Express + EJS + Tailwind frontend",
      ],
    },
    {
      title: "Smart College Attendance Management System",
      github: "https://github.com/chaitanyaj2121/diemsAsystem",
      demo: "https://smartaiml-delta.vercel.app/",
      description:
        "Role-based attendance system for colleges with dashboards for HoDs, teachers, and students",
      features: [
        "Firebase Auth, Firestore, React.js, Tailwind CSS",
        "Mark attendance, view subject-wise breakdown, detect defaulters",
        "Fully responsive UI with real-time Firestore updates",
      ],
    },
    {
      title: "Smart Bus Tracker (Without GPS)",
      github: "https://github.com/chaitanyaj2121/whereismybus",
      demo: "https://smarttrack-ten.vercel.app/",
      description:
        "Built for rural areas with no GPS - drivers manually update location",
      features: [
        "Realtime updates using Firestore",
        "Lightweight, scalable UI with React + Tailwind",
        "Minimal infrastructure dependency",
      ],
    },
    {
      title: "AI Health Care – Blood Bank Management Platform",
      github:
        "https://github.com/chaitanyaj2121/ai-health-care-blood-donation-portal",
      demo: "#",
      description:
        "Web dashboard for hospitals to manage blood donations and donor records",
      features: [
        "Firebase Firestore and Auth for real-time cross-platform sync",
        "Node.js + Express backend with secure routing",
        "Role-based access with user dashboard",
      ],
    },
    {
      title: "Parking Occupancy Predictor",
      github: "https://github.com/chaitanyaj2121/parking_occupacy_predictor",
      demo: "https://parking-occupacy-prediction-2.onrender.com/",
      description:
        "Forecasts future parking occupancy using a trained SARIMA time-series model",
      features: [
        "Predicts based on date input",
        "Trained using historical data and joblib model",
        "Clean Flask UI + deployed on Render",
      ],
    },
  ]

  return (
    <section className="section projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-features">
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              {project.demo !== "#" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              )}
              {project.demo === "#" && <span>Demo coming soon</span>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
