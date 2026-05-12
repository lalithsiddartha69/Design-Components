import { useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import './App.css'

const navItems = ['Home', 'About', 'Projects', 'Skills', 'Contact']
const filters = ['All', 'SaaS', 'AI', 'UI', '3D']
const skills = [
  ['React', 94],
  ['TypeScript', 88],
  ['UI Systems', 91],
  ['AI Tools', 82],
]
const projects = [
  {
    title: 'Nova Dashboard',
    description: 'Analytics command center for Web3 operations.',
    tags: ['React', 'Charts', 'SaaS'],
    detail: 'A dense operator dashboard with realtime metrics, glass widgets, and security-first navigation.',
  },
  {
    title: 'Astra Studio',
    description: 'Premium visual editor with AI-assisted workflows.',
    tags: ['UX', 'Motion', 'AI'],
    detail: 'A creative workspace concept with animated timelines, AI generation panels, and cinematic review modes.',
  },
  {
    title: 'Orbit Commerce',
    description: 'Future-facing storefront with immersive product cards.',
    tags: ['Vite', '3D', 'UI'],
    detail: 'A responsive commerce interface with spatial cards, glowing product states, and conversion-focused CTAs.',
  },
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const [sent, setSent] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24 })
  const portalRotateX = useTransform(smoothY, [0, 1], [8, -8])
  const portalRotateY = useTransform(smoothX, [0, 1], [-10, 10])
  const spotlightX = useTransform(smoothX, (value) => `${value * 100}%`)
  const spotlightY = useTransform(smoothY, (value) => `${value * 100}%`)
  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter))

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#050816] text-white"
      onMouseMove={(event) => {
        mouseX.set(event.clientX / window.innerWidth)
        mouseY.set(event.clientY / window.innerHeight)
      }}
    >
      <div className="space-bg" />
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <div className="planet-glow" />
      <div className="orbit-lines" />
      <div className="stars" />
      <div className="stars stars-deep" />
      <div className="noise" />
      <motion.div className="spotlight" style={{ '--x': spotlightX, '--y': spotlightY } as React.CSSProperties} />

      <section className="relative z-10 mx-auto min-h-screen w-full max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
        <motion.header
          className="fixed left-1/2 top-5 z-50 flex w-[calc(100%-2.5rem)] max-w-7xl -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-white/[0.045] px-5 py-3 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <a className="flex items-center gap-3" href="#home">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[radial-gradient(circle,#a855f7,#4c1d95_58%,#11142c)] shadow-[0_0_34px_rgba(168,85,247,0.65)]">
              <span className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
            </span>
            <span className="text-sm font-bold tracking-wide text-white/85">Lalith.dev</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>
                {item}
              </a>
            ))}
          </nav>
        </motion.header>

        <section id="home" className="grid min-h-screen items-center gap-12 pt-24 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <span className="inline-flex rounded-full border border-violet-300/20 bg-white/[0.045] px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-violet-200/80 backdrop-blur-xl">
              Frontend engineer / creative technologist
            </span>
            <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[0.98] tracking-normal text-white sm:text-7xl">
              Building Digital Experiences for the Future
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300/78">
              Web developer, UI/UX designer, AI enthusiast, and frontend engineer
              crafting cinematic interfaces with clean systems and premium motion.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="primary-cta" href="#projects">
                View Projects
              </a>
              <a className="secondary-cta" href="#contact">
                Contact Me
              </a>
            </div>
          </motion.div>

          <motion.div
            className="relative min-h-[460px] lg:min-h-[620px]"
            style={{ rotateX: portalRotateX, rotateY: portalRotateY, transformPerspective: 900 }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25 }}
          >
            <div className="holo-stage">
              <div className="light-blade" />
              <div className="scan-grid" />
            </div>
          </motion.div>
        </section>

        <section id="about" className="section-shell">
          <SectionTitle eyebrow="About" title="Designing interfaces that feel intelligent." />
          <div className="grid gap-5 lg:grid-cols-[1fr_0.78fr]">
            <GlassCard>
              <p className="text-lg leading-9 text-slate-300/78">
                I create responsive products where strategy, visual design, and
                frontend engineering meet. My work focuses on polished interactions,
                clean component systems, and layouts that make complex tools feel calm.
              </p>
            </GlassCard>
            <GlassCard className="profile-card">
              <div className="h-24 w-24 rounded-3xl bg-[radial-gradient(circle_at_35%_25%,#fff,#a855f7_32%,#1d1142_70%)] shadow-[0_0_60px_rgba(168,85,247,0.45)]" />
              <div>
                <h3 className="text-2xl font-semibold">Creative Developer</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  React, motion, UI systems, AI workflows, and futuristic product design.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        <section id="skills" className="section-shell">
          <SectionTitle eyebrow="Skills" title="Tools and strengths for modern interfaces." />
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(([skill, level]) => (
              <motion.div key={skill} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }}>
                <GlassCard>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{skill}</span>
                    <span className="text-sm text-violet-200">{level}%</span>
                  </div>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#7b2ff7] to-[#60a5fa] shadow-[0_0_22px_rgba(168,85,247,0.7)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                    />
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell">
          <SectionTitle eyebrow="Projects" title="Selected cinematic product concepts." />
          <div className="mb-6 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
              >
                {filter}
              </button>
            ))}
          </div>
          <motion.div className="grid gap-5 lg:grid-cols-3" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.button
                  className="text-left"
                  key={project.title}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  whileHover={{ y: -7 }}
                  onClick={() => setSelectedProject(project)}
                  type="button"
                >
                  <GlassCard className="project-card">
                    <div className="project-preview" />
                    <h3 className="mt-5 text-xl font-semibold">{project.title}</h3>
                    <p className="mt-3 min-h-16 text-sm leading-7 text-slate-400">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span className="rounded-full bg-violet-300/10 px-3 py-1 text-xs text-violet-100" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="contact" className="section-shell pb-20">
          <SectionTitle eyebrow="Contact" title="Let us build something future-facing." />
          <form
            className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-2xl md:grid-cols-2"
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <input placeholder="Name" />
            <input placeholder="Email" />
            <textarea className="md:col-span-2" placeholder="Project details" rows={5} />
            <button className="primary-cta md:w-fit" type="submit">
              {sent ? 'Message Ready' : 'Send Message'}
            </button>
            <AnimatePresence>
              {sent && (
                <motion.p
                  className="self-center text-sm text-violet-100 md:col-span-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  Nice. The form interaction is active.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </section>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.article
              className="modal-card"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="project-preview" />
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.35em] text-violet-200/70">Case study</p>
              <h3 className="mt-3 text-3xl font-semibold">{selectedProject.title}</h3>
              <p className="mt-4 leading-8 text-slate-300">{selectedProject.detail}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span className="rounded-full bg-violet-300/10 px-3 py-1 text-xs text-violet-100" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <button className="secondary-cta mt-7" onClick={() => setSelectedProject(null)} type="button">
                Close Preview
              </button>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
    >
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-violet-200/70">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
    </motion.div>
  )
}

function GlassCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`glass-card ${className}`}>{children}</div>
}

export default App
