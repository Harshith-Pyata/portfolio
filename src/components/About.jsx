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
          <div className="about-image-wrapper reveal reveal-delay-1">
            <div className="about-image-container">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, rgba(167,139,250,0.2), rgba(129,140,248,0.1))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '6rem',
                }}
              >
                👨‍💻
              </div>
            </div>
            <div className="about-image-glow" />
          </div>

          <div className="about-text reveal reveal-delay-2">
            <p>
              I'm a highly motivated AI & ML undergraduate at <strong>NIT Kurukshetra</strong> (CGPA 9.38)
              with strong foundations in Data Structures, Algorithms, and Software Engineering principles.
            </p>
            <p>
              I have hands-on experience designing scalable backend systems, AI-driven
              automation agents, and full-stack applications using Python, C++, Java,
              and Azure. My internship at <strong>INSTAMKT</strong> gave me real-world
              exposure to building async architectures and webhook-based AI integrations.
            </p>
            <p>
              I'm also an active competitive programmer with 400+ problems solved across
              LeetCode, Codeforces, and CodeChef (2★, rating 1549). As a member of the
              <strong> Anant Society</strong>, I manage workshops and coding contests at NIT Kurukshetra.
            </p>

            <div className="about-info-grid">
              <div className="about-info-item">
                <div className="about-info-label">Name</div>
                <div className="about-info-value">Harshith Pyata</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">Location</div>
                <div className="about-info-value">Hyderabad, Telangana</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">Education</div>
                <div className="about-info-value">B.Tech AIML, NIT KKR</div>
              </div>
              <div className="about-info-item">
                <div className="about-info-label">CGPA</div>
                <div className="about-info-value">9.38 / 10</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
