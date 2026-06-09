import { useState, useEffect } from 'react'

const roles = [
  'Software Developer',
  'AI/ML Engineer',
  'Full Stack Developer',
  'Competitive Programmer',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timeout = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentRole.substring(0, text.length - 1)
              : currentRole.substring(0, text.length + 1)
          )
        },
        isDeleting ? 40 : 80
      )
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex])

  return (
    <section className="hero section" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Open to opportunities
          </div>

          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-word">Hi, I'm</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-word gradient-text">Harshith Pyata</span>
            </span>
          </h1>

          <div className="hero-description">
            <div className="typing-container">
              <span className="typing-text">{text}</span>
              <span className="typing-cursor" />
            </div>
            <p style={{ marginTop: 16 }}>
              AI&ML undergrad at NIT Kurukshetra (CGPA 9.38). I design scalable
              backend systems, AI-driven automation agents, and full-stack
              applications using Python, C++, Java & Azure.
            </p>
          </div>

          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 17 5-5-5-5" /><path d="m13 17 5-5-5-5" />
              </svg>
            </a>
            <a href="#contact" className="btn-secondary">
              Get in Touch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">9.38</div>
              <div className="hero-stat-label">CGPA</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">400+</div>
              <div className="hero-stat-label">Problems Solved</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">1549</div>
              <div className="hero-stat-label">CodeChef Rating</div>
            </div>
          </div>
        </div>

        {/* Animated geometric rings with profile image */}
        <div className="hero-decoration">
          <img
            src="/hero-profile.jpg"
            alt="Harshith Pyata"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              objectFit: 'cover',
              zIndex: 10,
              border: '3px solid rgba(167, 139, 250, 0.6)',
              boxShadow: '0 0 30px rgba(167, 139, 250, 0.35), 0 0 60px rgba(167, 139, 250, 0.15)'
            }}
          />
          <div className="hero-ring">
            <div className="hero-ring-dot" />
          </div>
          <div className="hero-ring">
            <div className="hero-ring-dot" />
          </div>
          <div className="hero-ring">
            <div className="hero-ring-dot" />
          </div>
        </div>
      </div>
    </section>
  )
}
