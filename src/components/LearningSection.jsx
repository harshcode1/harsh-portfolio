import { motion } from 'framer-motion'

const LEVELS = [
  ['Setup', 'Tooling and a practice target', true],
  ['Agent loop', 'An agent from scratch on the raw API'],
  ['Orchestration', 'Multi-step workflows with approvals'],
  ['Evals', 'Measuring agents with real benchmarks'],
  ['RAG', 'Retrieval and context engineering'],
  ['MCP', 'My own servers that enforce rules'],
  ['Production', 'A deployed product with cost tracking'],
  ['Model internals', 'Local models, under the hood']
]

export default function LearningSection() {
  return (
    <section id="learning" className="section-shell">
      <span className="section-index" aria-hidden="true">05 / 06</span>
      <div className="section-heading">
        <p className="eyebrow">Currently learning</p>
        <h2>Agentic AI: zero to hero.</h2>
        <p>Eight levels, learned by building. Each one ends with working code and real numbers.</p>
      </div>

      <ol className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {LEVELS.map(([title, text, active], i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className={`card card-pad ${active ? 'level-active' : ''}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="project-index">Level {i}</span>
              {active && <span className="status-pill">In progress</span>}
            </div>
            <h3 className="mt-2">{title}</h3>
            <p className="mt-1.5 text-sm">{text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
