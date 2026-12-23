import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

export default function CountUp({ end, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, end, { duration: 1.6, ease: 'easeOut', onUpdate: v => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, reduced, end])

  return <span ref={ref}>{prefix}{reduced ? end : value}{suffix}</span>
}
