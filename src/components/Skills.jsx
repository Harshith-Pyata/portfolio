const skillCategories = [
  {
    icon: '🧠',
    title: 'AI & Machine Learning',
    skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Deep Learning', 'NLP'],
  },
  {
    icon: '🤖',
    title: 'Agentic AI',
    skills: ['LangChain', 'LangGraph', 'MCP', 'Groq LLM', 'Azure AI Studio'],
  },
  {
    icon: '⚡',
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs', 'Webhook Architecture'],
  },
  {
    icon: '🎨',
    title: 'Frontend Development',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    icon: '☁️',
    title: 'Cloud & Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Mongoose', 'Azure AI Foundry', 'GCS', 'Firestore'],
  },
  {
    icon: '💡',
    title: 'Languages & Core CS',
    skills: ['C++', 'C', 'Python', 'Java', 'DSA', 'DBMS', 'OS', 'OOPs', 'CN', 'LLD'],
  },
]

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="reveal">
          <span className="section-label">Skills & Technologies</span>
          <h2 className="section-title">My Tech Arsenal</h2>
          <p className="section-subtitle">
            A blend of cutting-edge AI frameworks, cloud platforms, and solid CS fundamentals
            that I use to build impactful solutions.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, i) => (
            <div
              className={`skill-category reveal reveal-delay-${(i % 6) + 1}`}
              key={category.title}
            >
              <div className="skill-category-icon">{category.icon}</div>
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech marquee */}
        <div className="tech-marquee reveal">
          <div className="tech-marquee-track">
            {[...Array(2)].map((_, setIdx) => (
              <div key={setIdx} style={{ display: 'flex' }}>
                {[
                  'Python', 'C++', 'Java', 'React.js', 'Node.js', 'LangChain',
                  'LangGraph', 'TensorFlow', 'FastAPI', 'MongoDB', 'PostgreSQL',
                  'Azure', 'Flask', 'Express.js', 'MCP', 'Docker',
                ].map((tech) => (
                  <span className="tech-marquee-item" key={`${setIdx}-${tech}`}>
                    <span className="dot" />
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
