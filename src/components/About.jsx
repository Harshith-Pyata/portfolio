const highlights = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
      </svg>
    ),
    label: 'Education',
    value: 'B.Tech AI & ML — NIT Kurukshetra',
    sub: 'CGPA 9.38 / 10',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    label: 'Internship',
    value: 'Backend & AI Intern — INSTAMKT',
    sub: 'Async architectures · Webhook AI agents',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    label: 'Competitive Programming',
    value: '500+ Problems Solved',
    sub: 'LeetCode · Codeforces · CodeChef 2★ (1549)',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    label: 'Community',
    value: 'Member — Anant Society',
    sub: 'Workshops · Coding contests · NIT KKR',
  },
]

export default function About() {
  return (
    <section className="section" id="about" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Turning Ideas Into Reality</h2>
          <div className="gradient-line" />
        </div>

        <div className="about-grid">
          {/* Left — profile image */}
          <div className="about-image-wrapper reveal reveal-delay-1">
            <div className="about-image-container">
              <img src="/hero-profile-2.jpeg" alt="Harshith Pyata" />
            </div>
            <div className="about-image-glow" />

            {/* floating tag */}
            <div className="about-float-tag">
              <span className="about-float-dot" />
              Open to opportunities
            </div>
          </div>

          {/* Right — text + highlights */}
          <div className="about-text reveal reveal-delay-2">
            <p className="about-intro">
              I'm <strong>Harshith Pyata</strong> — an AI & ML undergrad who loves
              turning complex problems into clean, scalable software. From backend APIs
              to intelligent automation agents, I build things that actually ship.
            </p>

            <div className="about-highlights">
              {highlights.map((h) => (
                <div className="about-highlight-card" key={h.label}>
                  <div className="about-highlight-icon">{h.icon}</div>
                  <div>
                    <div className="about-highlight-label">{h.label}</div>
                    <div className="about-highlight-value">{h.value}</div>
                    <div className="about-highlight-sub">{h.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-info-grid">
              <div className="about-info-item">
                <div className="about-info-label">Location</div>
                <div className="about-info-value">Hyderabad, Telangana</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">Degree</div>
                <div className="about-info-value">B.Tech AIML, NIT KKR</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">Languages</div>
                <div className="about-info-value">Python · C++ · Java</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">Focus</div>
                <div className="about-info-value">Backend · AI Agents · Full Stack</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
