const projects = [
  {
    icon: '🕵️',
    title: 'Shadow Agent',
    description:
      'A modular voice-controlled remote automation system using RESTful APIs. Features a web interface to record voice commands for sending WhatsApp messages, emails, file operations, and folder management. Exposed globally via Ngrok for controlling your laptop from anywhere.',
    tech: ['Python', 'Flask', 'LangChain', 'Azure Cognitive', 'Ngrok'],
    github: 'https://github.com/Harshith-Pyata/Shadow-Agent',
  },
  {
    icon: '🍔',
    title: 'Food Order Website',
    description:
      'A complete food ordering web application using the MERN stack integrated with Stripe payment gateway. Features responsive UI for browsing restaurants, viewing menus, placing orders, with full backend REST APIs for authentication, cart management, and order processing.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Stripe API'],
    github: 'https://github.com/Harshith-Pyata',
  },
  {
    icon: '🤖',
    title: 'AgentX',
    description:
      'An autonomous AI agent orchestrating multi-step workflows (fetch → analyze → generate → post). Automates tweet generation and posting via X API with LangGraph state management and node-based execution for improved reliability and modularity.',
    tech: ['Python', 'LangGraph', 'LangChain', 'Groq LLM', 'X API'],
    github: 'https://github.com/Harshith-Pyata/agentX',
  },
  {
    icon: '🏥',
    title: 'Predictive Healthcare',
    description:
      'An intelligent healthcare prediction system using machine learning to analyze patient data and predict potential health conditions. Features real-time analysis and comprehensive health risk assessments using trained ML models.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask', 'ML'],
    github: 'https://github.com/Harshith-Pyata/Predictive_Healthcare',
  },
  {
    icon: '🚗',
    title: 'Vehicle Efficiency',
    description:
      'Data-driven analysis of vehicle efficiency metrics using advanced analytics and machine learning. Provides insights into fuel consumption patterns, performance optimization, and predictive maintenance through interactive Jupyter notebooks.',
    tech: ['Python', 'Jupyter', 'Pandas', 'Data Analysis', 'ML'],
    github: 'https://github.com/Harshith-Pyata/Vehicle-Efficiency',
  },
  {
    icon: '🎙️',
    title: 'Prompt Voice Tool',
    description:
      'A voice-powered prompt engineering tool that enables seamless interaction with AI systems through natural voice commands. Integrates speech recognition with intelligent prompt generation for hands-free AI workflows.',
    tech: ['Python', 'Speech Recognition', 'NLP', 'AI'],
    github: 'https://github.com/Harshith-Pyata/Prompt_voice_tool',
  },
]

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="reveal">
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">Projects I've Built</h2>
          <p className="section-subtitle">
            From AI agents and MERN stack apps to voice-controlled automation —
            here's a showcase of my most impactful work.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className={`project-card reveal reveal-delay-${(i % 3) + 1}`}
              key={project.title}
              onClick={() => window.open(project.github, '_blank')}
            >
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <div className="project-links">
                  <a
                    href={project.github}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`GitHub repo for ${project.title}`}
                  >
                    <GithubIcon />
                  </a>
                  <a
                    href={project.github}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`View ${project.title}`}
                  >
                    <ExternalLinkIcon />
                  </a>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span className="project-tech-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
