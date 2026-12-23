import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, CheckCheck, Download, GraduationCap,
  Github, Linkedin, Mail, MapPin, Menu, X
} from 'lucide-react'
import ExperienceSection from './components/ExperienceSection.jsx'
import ProjectsSection  from './components/ProjectsSection.jsx'
import SkillsSection    from './components/SkillsSection.jsx'
import ContactSection   from './components/ContactSection.jsx'
import LearningSection  from './components/LearningSection.jsx'
import AgentLoop        from './components/AgentLoop.jsx'
import './App.css'

const RESUME_URL = '/Harsh-Soni-Resume.pdf'

const navItems = [
  { id: 'home',       label: 'Home' },
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'skills',     label: 'Skills' },
  { id: 'learning',   label: 'Learning' },
  { id: 'contact',    label: 'Contact' }
]

const ROLES = [
  'Agentic AI Engineer',
  'Software Engineer',
  'Multi-Agent Systems Builder',
  'Always Learning'
]

const AMAZON_CERT = 'https://drive.google.com/file/d/1V4rmHYpjghD-3Id72qTK7fu67MgWVMOP/view?usp=sharing'

/* ─── Typewriter hook ──────────────────────────────────────────────────── */
function useTypewriter(words) {
  const [text, setText] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    let wIdx = 0, cIdx = 0, del = false
    const tick = () => {
      const word = words[wIdx]
      if (!del) {
        cIdx++
        setText(word.slice(0, cIdx))
        if (cIdx === word.length) { del = true; timer.current = setTimeout(tick, 2200); return }
        timer.current = setTimeout(tick, 78)
      } else {
        cIdx--
        setText(word.slice(0, cIdx))
        if (cIdx === 0) { del = false; wIdx = (wIdx + 1) % words.length; timer.current = setTimeout(tick, 380); return }
        timer.current = setTimeout(tick, 42)
      }
    }
    timer.current = setTimeout(tick, 900)
    return () => clearTimeout(timer.current)
  }, [words])

  return text
}

/* ─── Hero stat card ───────────────────────────────────────────────────── */
function StatCard({ value, label }) {
  return (
    <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 text-center backdrop-blur-sm">
      <p className="text-sm font-bold text-white">{value}</p>
      <p className="mt-0.5 text-[11px] text-white/60 leading-tight">{label}</p>
    </div>
  )
}

/* ─── About card ───────────────────────────────────────────────────────── */
function AboutCard({ children, className = '' }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.52, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`card card-pad ${className}`}
    >
      {children}
    </motion.article>
  )
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [scrolled, setScrolled]   = useState(false)
  const heroRef      = useRef(null)
  const spotlightRef = useRef(null)
  const role         = useTypewriter(ROLES)

  /* dark mode */
  useEffect(() => { document.documentElement.classList.add('dark') }, [])

  /* scroll tracking */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const pos = window.scrollY + 120
      for (const { id } of navItems) {
        const el = document.getElementById(id)
        if (!el) continue
        if (pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id)
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* mouse spotlight — direct DOM write, no React re-render on every move */
  const onMouseMove = useCallback((e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    const el   = spotlightRef.current
    if (!rect || !el) return
    el.style.left    = `${e.clientX - rect.left}px`
    el.style.top     = `${e.clientY - rect.top}px`
    el.style.opacity = '1'
  }, [])

  const onMouseLeave = useCallback(() => {
    if (spotlightRef.current) spotlightRef.current.style.opacity = '0'
  }, [])

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }, [])

  const stats = useMemo(() => [
    { value: '239',  label: 'tests on TaskForge' },
    { value: '500+', label: 'DSA problems solved' },
    { value: '26',   label: 'REST endpoints in TaskForge' }
  ], [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0a0a] text-white">

      {/* grain texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* ── Navbar ─────────────────────────────────────────────────────── */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,.45)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">

          <button type="button" onClick={() => scrollTo('home')} className="flex items-center gap-2.5" aria-label="Home">
            <span
              className="grid size-9 place-items-center rounded-md font-mono text-sm font-bold"
              style={{ background: 'rgba(255,176,32,.1)', border: '1px solid rgba(255,176,32,.28)', color: '#ffb020' }}
            >
              HS
            </span>
            <span className="hidden font-mono text-sm font-semibold text-white sm:block">Harsh Soni</span>
          </button>

          {/* desktop nav */}
          <div className="hidden items-center gap-0.5 md:flex">
            {navItems.map(({ id, label }) => (
              <button
                key={id} type="button"
                onClick={() => scrollTo(id)}
                className={`nav-link ${activeSection === id ? 'nav-link-active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* mobile hamburger */}
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/4 md:hidden"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/[0.07] bg-[#0a0a0a]/95 backdrop-blur-2xl px-4 py-2 md:hidden"
          >
            {navItems.map(({ id, label }) => (
              <button
                key={id} type="button"
                onClick={() => scrollTo(id)}
                className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${activeSection === id ? 'bg-white/10 text-white' : 'text-white/75'}`}
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </nav>

      <main>
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section
          id="home"
          ref={heroRef}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-20 sm:px-6 lg:px-8"
        >
          {/* background layers */}
          <div className="hero-grid absolute inset-0 -z-20" />
          <div className="hero-glow  absolute -z-10" style={{ top: '5%',  left: '-5%' }} />
          <div className="hero-glow-2 absolute -z-10" style={{ top: '30%', right: '-8%' }} />

          {/* mouse spotlight */}
          <div
            ref={spotlightRef}
            className="hero-spotlight pointer-events-none absolute -z-10"
            style={{ opacity: 0 }}
          />

          <div className="mx-auto w-full max-w-6xl">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">

              {/* ── Left: text content ── */}
              <div className="max-w-2xl">

                {/* badge */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-5 inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 font-mono text-xs font-semibold"
                  style={{ borderColor: 'rgba(255,176,32,.28)', background: 'rgba(255,176,32,.08)', color: '#ffb020' }}
                >
                  <span className="avail-dot" />
                  <BriefcaseBusiness className="size-3.5" />
                  Software Engineer | Agentic AI Engineer · Nagarro
                </motion.div>

                {/* name */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                >
                  <p className="mb-1 font-mono text-lg font-medium text-white/60 sm:text-xl">Hi, I'm</p>
                  <h1
                    className="font-black tracking-tight text-white"
                    style={{ fontSize: 'clamp(2.8rem,6.5vw,4.8rem)', lineHeight: 1.05, letterSpacing: '-.03em' }}
                  >
                    Harsh <span className="marker">Soni</span>
                    <span style={{ color: '#ffb020' }}>.</span>
                  </h1>
                </motion.div>

                <motion.a
                  href={AMAZON_CERT}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="award-badge mt-4"
                >
                  <Award className="size-4 shrink-0" />
                  <span>Amazon ML Summer School ’23 · selected from 60,000+</span>
                  <ArrowUpRight className="size-3.5 shrink-0" />
                </motion.a>

                {/* typewriter */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.22 }}
                  className="mt-3 mb-5 flex items-center gap-2 font-mono text-base font-medium text-white/75 sm:text-lg"
                >
                  <span className="font-semibold" style={{ color: '#ffb020' }}>{role}</span>
                  <span className="tw-cursor" />
                </motion.div>

                {/* bio */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.3 }}
                  className="mb-8 max-w-lg text-base leading-7 text-white/75"
                >
                  I build AI-SDLC tooling and multi-agent workflows at Nagarro.
                  Behind them: Spring Boot services, React interfaces and projects with real tests.
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.38 }}
                  className="mb-7 flex flex-wrap gap-3"
                >
                  <button type="button" onClick={() => scrollTo('projects')} className="btn-primary">
                    View my work <ArrowDown className="size-4" />
                  </button>
                  <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Download className="size-4" /> Resume
                  </a>
                </motion.div>

                {/* socials + location */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex flex-wrap items-center gap-3"
                >
                  <a className="social-btn" href="https://github.com/harshcode1" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github className="size-4" />
                  </a>
                  <a className="social-btn" href="https://www.linkedin.com/in/harsh-soni-885651221/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="size-4" />
                  </a>
                  <a className="social-btn" href="mailto:harsh9995soni@gmail.com" aria-label="Email">
                    <Mail className="size-4" />
                  </a>
                  <span className="flex items-center gap-1.5 text-xs text-white/60">
                    <MapPin className="size-3.5" />
                    Gurugram, India
                  </span>
                </motion.div>
              </div>

              {/* ── Right: circular photo + mini stats ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col items-center gap-5 lg:items-start"
              >
                {/* photo */}
                <div className="profile-ring mx-auto lg:mx-0">
                  <div className="profile-ring-inner">
                    <img src="/profile.jpg" alt="Harsh Soni" />
                  </div>
                </div>

                {/* stat chips */}
                <div className="grid w-full max-w-[190px] gap-2 lg:w-auto">
                  {stats.map(s => <StatCard key={s.label} {...s} />)}
                </div>
              </motion.div>

            </div>

            <div className="mt-12 mb-10">
              <AgentLoop />
            </div>
          </div>
        </section>

        {/* ── About ──────────────────────────────────────────────────────── */}
        <section id="about" className="section-shell">
          <span className="section-index" aria-hidden="true">01 / 06</span>
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>A practical engineer with product instincts.</h2>
            <p>
              I like work close to real users and real systems: APIs that stay reliable,
              agents that can be trusted and pipelines that help teams ship fast.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
            <AboutCard>
              <div className="skill-icon mb-4"><BriefcaseBusiness className="size-4" /></div>
              <h3>What I do</h3>
              <p className="mt-2.5 text-sm leading-7">
                Multi-agent orchestration and AI-SDLC tooling, DevOps automation,
                Spring Boot service layers and React interfaces.
              </p>
            </AboutCard>

            <AboutCard>
              <div className="skill-icon mb-4"><CheckCheck className="size-4" /></div>
              <h3>How I work</h3>
              <p className="mt-2.5 text-sm leading-7">
                Spec before code, tests before “done”, and a clear written reason
                for every non-obvious decision.
              </p>
            </AboutCard>

            <AboutCard>
              <div className="skill-icon mb-4"><GraduationCap className="size-4" /></div>
              <h3>Education</h3>
              <p className="mt-2.5 text-sm leading-7">
                B.Tech Computer Science<br />The NorthCap University, Gurugram · 2021–2025
              </p>
            </AboutCard>
          </div>
        </section>

        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <LearningSection />
        <ContactSection resumeUrl={RESUME_URL} />
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/[0.06] px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/60">
            © 2026 Harsh Soni · Built with React, Vite & Framer Motion
          </p>
          <div className="flex items-center gap-2.5">
            <a className="social-btn" href="https://github.com/harshcode1"    target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github className="size-3.5" /></a>
            <a className="social-btn" href="https://www.linkedin.com/in/harsh-soni-885651221/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin className="size-3.5" /></a>
            <a className="social-btn" href="mailto:harsh9995soni@gmail.com" aria-label="Email"><Mail className="size-3.5" /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
