// src/components/Contact.js
import React from "react"

const Contact = () => {
  return (
    <section className="section contact">
      <h2>Get In Touch</h2>
      <div className="contact-info">
        <p>
          Feel free to reach out for collaborations or just a friendly hello
        </p>
        <div className="contact-methods">
          <a href="mailto:chaitanyadjp@gmail.com">chaitanyadjp@gmail.com</a>
          <a href="tel:+917588212138">+91 7588212138</a>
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
    </section>
  )
}

export default Contact
