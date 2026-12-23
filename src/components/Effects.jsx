import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

/* Page-wide polish: scroll progress bar, cursor glow on cards, back-to-top. */
export default function Effects() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.('.card, .tl-card, .contact-form')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--gx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--gy', `${e.clientY - rect.top}px`)
    }
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      {showTop && (
        <button type="button" className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp className="size-4" />
        </button>
      )}
    </>
  )
}
