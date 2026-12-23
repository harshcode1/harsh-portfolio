import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: 'Software Engineer | Agentic AI Engineer',
    company: 'Nagarro',
    location: 'Gurugram',
    period: 'Jan 2025 – Present',
    current: true,
    summary: 'Building AI-SDLC tooling while shipping Spring Boot services, React interfaces and DevOps automation.',
    impact: [
      'Build multi-agent workflows that run across Claude Code, Copilot, Codex and Cursor.',
      'Cut agent token consumption by about 20% through best-practice enforcement and context-window optimization.',
      'Developed a Figma-to-code pipeline over MCP that generates React components with codebase-aware reuse at 95% accuracy.',
      'Designed CI and DevSecOps automation (GitHub Actions, Gitleaks, SonarQube, Snyk) with PR-gated triggers.',
      'Help engineering teams adopt AI-assisted delivery, shaped around how each team already ships.'
    ],
    stack: ['Multi-agent Systems', 'AI-SDLC', 'Java', 'Spring Boot', 'React.js', 'JUnit', 'Mockito', 'AWS']
  },
  {
    title: 'Full Stack Intern',
    company: 'TailorTalk',
    location: 'Remote',
    period: 'Aug 2024 – Oct 2024',
    current: false,
    summary: 'Full-stack work in an Agile team on an AI assistant product.',
    impact: [
      'Revamped the AI assistant and delivered new features on the main website.',
      'Ran Lighthouse audits to improve site speed, and SEO changes for search visibility.',
      'Collaborated on REST API integrations.'
    ],
    stack: ['React', 'Node.js', 'REST APIs', 'Git', 'Lighthouse', 'SEO']
  }
]

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

export default function ExperienceSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start 85%', 'end 30%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="experience" ref={sectionRef} className="section-shell">
      <span className="section-index" aria-hidden="true">02 / 05</span>
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Where I have built.</h2>
        <p>From a full-stack internship to agentic AI engineering.</p>
      </div>

      <div className="mx-auto max-w-4xl">
        {/* timeline */}
        <div className="tl-wrap">
          {/* animated fill line */}
          <div className="tl-line">
            <motion.div className="tl-line-fill h-full" style={{ scaleY, originY: 0 }} />
          </div>

          {experiences.map((exp, i) => (
            <motion.article
              key={`${exp.company}-${exp.title}`}
              custom={i}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className={`tl-card ${exp.current ? 'tl-card-current' : ''}`}
            >
              {/* dot */}
              <span className={`tl-dot ${exp.current ? 'tl-dot-current' : ''}`} />

              {/* header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-bold text-white">{exp.title}</h3>
                    {exp.current && (
                      <span className="status-pill">
                        <span className="avail-dot" style={{ width: 6, height: 6 }} />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-base font-semibold" style={{ color: '#ffb020' }}>{exp.company}</p>
                </div>
              </div>

              {/* meta */}
              <div className="mt-2.5 flex flex-wrap gap-4 text-xs text-white/65">
                <span className="inline-flex items-center gap-1.5"><Calendar className="size-3.5" />{exp.period}</span>
                <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" />{exp.location}</span>
              </div>

              <p className="mt-3.5 text-sm text-white/75 leading-6">{exp.summary}</p>

              <ul className="mt-4 space-y-2.5">
                {exp.impact.map((item) => (
                  <li key={item} className="impact-item">{item}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map(t => <span key={t} className="tech-pill">{t}</span>)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
