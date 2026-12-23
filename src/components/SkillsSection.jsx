import { motion } from 'framer-motion'
import { Bot, Brain, Code2, Database, GitBranch, ShieldCheck } from 'lucide-react'

const skillGroups = [
  {
    title: 'AI & Agentic Systems',
    icon: Bot,
    skills: ['Multi-agent Orchestration', 'LLM Integration', 'Agentic Workflows', 'Prompt Engineering', 'MCP', 'AI-SDLC', 'AI Adoption']
  },
  {
    title: 'Backend Engineering',
    icon: Code2,
    skills: ['Java 8+', 'Spring Boot 3', 'Spring Security', 'Hibernate', 'REST APIs', 'JUnit', 'Mockito']
  },
  {
    title: 'Frontend',
    icon: Brain,
    skills: ['React.js', 'Next.js 14', 'JavaScript ES6+', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js']
  },
  {
    title: 'Data & Persistence',
    icon: Database,
    skills: ['MySQL', 'MongoDB', 'SQL', 'Schema Design', 'JWT', 'OAuth 2.0']
  },
  {
    title: 'DevOps & Cloud',
    icon: GitBranch,
    skills: ['Docker', 'GitHub Actions', 'Jenkins', 'SonarQube', 'Azure', 'AWS', 'GCP', 'CI/CD', 'DevSecOps', 'TDD']
  },
  {
    title: 'CS Foundations',
    icon: ShieldCheck,
    skills: ['System Design', 'Microservices', 'OOP', 'DSA', 'Operating Systems', 'DBMS', 'Distributed Systems']
  }
]

/* Two marquee rows with different speeds + directions */
const ROW_1 = ['Multi-agent AI', 'MCP', 'AI-SDLC', 'LLM Orchestration', 'Java', 'Spring Boot', 'React.js', 'Next.js 14', 'TypeScript', 'Node.js', 'Docker', 'AWS', 'Azure', 'GCP', 'Spring Security']
const ROW_2 = ['Agentic Workflows', 'Prompt Engineering', 'TDD', 'JUnit', 'Mockito', 'CI/CD', 'GitHub Actions', 'SonarQube', 'System Design', 'Microservices', 'DSA', 'Tailwind CSS', 'DevSecOps', 'Hibernate']

const ACHIEVEMENTS = [
  'Amazon ML Summer School ’23, selected from 60,000+ applicants',
  'Codeforces Specialist, 500+ DSA problems solved',
  'AWS Academy Cloud Developing',
  'AWS Academy Cloud Foundations'
]

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.48, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }
  })
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <span className="section-index" aria-hidden="true">04 / 05</span>
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>The stack I work with.</h2>
        <p>Agents on top, solid backend underneath.</p>
      </div>

      {/* moving skill rows, edge to edge */}
      <div className="marquee-band">
        {[[ROW_1, ''], [ROW_2, 'marquee-track-rev']].map(([row, direction]) => (
          <div key={row[0]} className="marquee-wrap">
            <div className={`marquee-track ${direction}`}>
              {[...row, ...row, ...row, ...row].map((skill, i) => (
                <span key={i} className="marquee-tag" aria-hidden={i >= row.length}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* skill group cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {skillGroups.map((group, i) => {
          const Icon = group.icon
          return (
            <motion.div key={group.title} custom={i} variants={cardVariants} className="card card-pad">
              <div className="mb-4 flex items-center gap-3">
                <span className="skill-icon"><Icon className="size-4" /></span>
                <h3 className="text-sm font-bold">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map(s => <span key={s} className="tech-pill">{s}</span>)}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mx-auto mt-5 max-w-6xl card card-pad">
        <h3 className="text-sm font-bold">Achievements & Certifications</h3>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {ACHIEVEMENTS.map(a => <li key={a} className="impact-item">{a}</li>)}
        </ul>
      </div>
    </section>
  )
}
