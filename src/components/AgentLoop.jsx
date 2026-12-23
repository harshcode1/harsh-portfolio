const STEPS = ['Plan', 'Build', 'Test', 'Verify', 'Ship']

export default function AgentLoop() {
  return (
    <figure className="loop" aria-label="Agent loop: plan, build, test, verify, ship, then repeat">
      <ol className="loop-steps">
        {STEPS.map((step, i) => (
          <li key={step} style={{ animationDelay: `${i * 1.2}s` }}>{step}</li>
        ))}
      </ol>
      <figcaption>the loop: fail, learn, run it again</figcaption>
    </figure>
  )
}
