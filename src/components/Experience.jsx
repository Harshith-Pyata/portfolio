const experiences = [
  {
    date: 'Feb 2026 — April 2026',
    role: 'Software Development Intern',
    company: 'INSTAMKT',
    points: [
      'Integrated fal.ai virtual try-on using an async, webhook-based architecture, eliminating client wait times',
      'Built robust webhook processing to capture, store, and serve AI-generated images via GCS and Firestore',
      'Understood and applied low-level system design concepts in a production environment',
    ],
  },
  {
    date: '2024 — Present',
    role: 'AI/ML Developer & Open Source Contributor',
    company: 'Personal Projects',
    points: [
      'Built autonomous AI agent frameworks (AgentX, Shadow Agent) with multi-step reasoning using LangChain & LangGraph',
      'Developed a full MERN stack food ordering app with Stripe payment integration',
      'Created voice-powered remote automation systems using Flask, Azure Cognitive Services, and Ngrok',
      'Maintained 12+ public repositories on GitHub with diverse AI/ML and web projects',
    ],
  },
  {
    date: '2023 — Present',
    role: 'Competitive Programmer',
    company: 'LeetCode • Codeforces • CodeChef',
    points: [
      'Solved 400+ algorithmic problems across LeetCode, Codeforces, and CodeChef',
      'Achieved CodeChef 2★ rating (1549) with 11 contests and 121 problems solved',
      'Consistent participation in weekly rated contests with improving ranks',
      'Active member of Anant Society at NIT Kurukshetra — managed workshops and coding contests',
    ],
  },
]

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="reveal">
          <span className="section-label">My Journey</span>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            From interning at startups to building AI agents and competing globally.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, i) => (
            <div className={`experience-item reveal reveal-delay-${i + 1}`} key={exp.role}>
              <div className="experience-date">{exp.date}</div>
              <h3 className="experience-role">{exp.role}</h3>
              <div className="experience-company">{exp.company}</div>
              <ul className="experience-description">
                {exp.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education */}
        <div style={{ marginTop: 80 }}>
          <div className="reveal">
            <span className="section-label">Education</span>
            <h2 className="section-title" style={{ fontSize: '2rem' }}>Academic Background</h2>
          </div>

          <div className="education-grid">
            <div className="education-card reveal reveal-delay-1">
              <div className="education-degree">B.Tech in Artificial Intelligence & Machine Learning</div>
              <div className="education-school">National Institute of Technology, Kurukshetra</div>
              <div className="education-date">August 2023 — May 2027</div>
              <div className="education-details">
                CGPA: 9.38/10 · Coursework: DSA, DBMS, OS, OOPs, CN, ML, Deep Learning,
                Principles of Management · Member of Anant Society
              </div>
            </div>

            <div className="education-card reveal reveal-delay-2">
              <div className="education-degree">Intermediate (MPC)</div>
              <div className="education-school">Board of Intermediate Education</div>
              <div className="education-date">Completed</div>
              <div className="education-details">
                Marks: 988/1000 (98.8%) · Strong foundation in Mathematics,
                Physics, and Chemistry
              </div>
            </div>

            <div className="education-card reveal reveal-delay-3">
              <div className="education-degree">Class X</div>
              <div className="education-school">Secondary Education</div>
              <div className="education-date">Completed</div>
              <div className="education-details">
                CGPA: 10/10 · Perfect score demonstrating academic excellence
                and strong fundamentals
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
