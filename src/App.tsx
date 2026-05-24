import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { ProjectsCarousel } from './components/ProjectsCarousel'

const contacts = {
  email: 'maximocobeaga@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maximocobeaga',
  github: 'https://github.com/maximo-cobeaga',
  reservapp: 'https://reservappweb.com',
}

const stackGroups: Array<[string, string[]]> = [
  ['Frontend', ['React', 'TypeScript', 'Vite', 'Responsive UI']],
  ['Mobile', ['React Native', 'Expo']],
  ['Backend', ['Django REST', 'API design']],
  ['Infrastructure', ['Docker', 'nginx', 'Deployments']],
  ['Data & Auth', ['PostgreSQL', 'Redis', 'Clerk']],
  ['Product Direction', ['SaaS', 'Applied AI', 'Automation']],
]

const experiences = [
  {
    role: 'Technical Founder',
    company: 'ReservApp',
    dates: '2024 – Present',
    bullets: [
      'Built and led a SaaS reservation platform for businesses that manage bookings, services and providers.',
      'Owned backend, mobile app, web dashboard, authentication, payments, infrastructure and deployment.',
    ],
  },
  {
    role: 'Help Desk / Systems Administrator Jr',
    company: 'Nextware',
    dates: 'November 2024 – Present',
    bullets: [
      'Automated reporting workflows with Python, replacing manual CSV extraction and reducing repetitive operational work.',
      'Supported infrastructure, users and internal systems, combining troubleshooting with process improvement.',
    ],
  },
  {
    role: 'Help Desk / IT Support',
    company: 'CEDEAC',
    dates: 'December 2023 – July 2024',
    bullets: [
      'Supported critical healthcare-related systems in high-pressure operational environments.',
      'Resolved incidents quickly, assisted users and helped maintain system availability for daily operations.',
    ],
  },
]

const techChips = ['Django REST', 'React', 'React Native Expo', 'Clerk', 'PostgreSQL', 'Redis', 'Docker', 'nginx']

function App() {
  const reduceMotion = useReducedMotion()
  const initial = reduceMotion ? false : 'hidden'
  const viewport = { once: true, margin: '-80px' }

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
  }

  return (
    <main id="content" className="min-h-screen overflow-hidden bg-[#122333] text-[#F7F8F0]">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#9CD5FF] focus:px-5 focus:py-3 focus:font-semibold focus:text-[#122333]" href="#top">
        Skip to main content
      </a>
      <div className="ocean-ambient pointer-events-none fixed inset-0 -z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-8 sm:px-8 lg:px-10">
        <motion.header initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="sticky top-4 z-40 flex items-center justify-between gap-4 rounded-full border border-[#9CD5FF]/15 bg-[#122333]/60 px-4 py-3 shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:px-5">
          <a href="#top" className="min-w-0 text-sm font-semibold tracking-[0.08em] text-[#F7F8F0] transition hover:text-[#9CD5FF] sm:text-base" aria-label="Go to top of Maximo Cobeaga portfolio">
            <span className="bg-gradient-to-r from-[#F7F8F0] to-[#9CD5FF] bg-clip-text text-transparent">Maximo Cobeaga</span>
          </a>
          <nav className="hidden shrink-0 gap-6 text-sm text-[#F7F8F0]/70 sm:flex" aria-label="Primary navigation">
            <a className="transition hover:text-[#9CD5FF]" href="#reservapp">ReservApp</a>
            <a className="transition hover:text-[#9CD5FF]" href="#projects">Projects</a>
            <a className="transition hover:text-[#9CD5FF]" href="#experience">Experience</a>
            <a className="transition hover:text-[#9CD5FF]" href="#contact">Contact</a>
          </nav>
        </motion.header>

        <motion.section id="top" variants={container} initial={initial} animate="show" className="relative grid min-h-[76vh] items-center gap-10 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-14" aria-labelledby="hero-title">
          <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#9CD5FF]/10 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <motion.div variants={item} className="mb-6 inline-flex rounded-full border border-[#9CD5FF]/20 bg-[#355872]/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9CD5FF] shadow-[0_0_35px_rgba(156,213,255,0.12)] backdrop-blur">
              Technical Founder · Full-stack · Applied AI
            </motion.div>
            <motion.h1 variants={item} id="hero-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.065em] text-balance sm:text-6xl lg:text-7xl">
              I build scalable digital products from idea to production.
            </motion.h1>
            <motion.p variants={item} className="mt-7 max-w-2xl text-lg leading-8 text-[#F7F8F0]/74 sm:text-xl">
              I’m Maximo Cobeaga, founder of ReservApp. I design, build and deploy real software products across backend, mobile, infrastructure and product.
            </motion.p>
            <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a className="group rounded-full bg-[#9CD5FF] px-6 py-3 text-center font-semibold text-[#122333] shadow-[0_0_45px_rgba(156,213,255,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_70px_rgba(156,213,255,0.38)]" href={contacts.reservapp} target="_blank" rel="noreferrer" aria-label="Open ReservApp website in a new tab">
                View ReservApp <span className="inline-block transition group-hover:translate-x-1">→</span>
              </a>
              <a className="rounded-full border border-[#7AAACE]/35 bg-[#355872]/25 px-6 py-3 text-center font-semibold text-[#F7F8F0] transition duration-300 hover:-translate-y-1 hover:border-[#9CD5FF]/70 hover:bg-[#355872]/40" href={`mailto:${contacts.email}`} aria-label="Email Maximo Cobeaga">
                Contact me
              </a>
            </motion.div>
          </div>

          <motion.aside variants={item} className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-7" aria-label="Hero technology highlights">
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#9CD5FF]/15 blur-3xl" aria-hidden="true" />
            <p className="text-sm uppercase tracking-[0.24em] text-[#9CD5FF]">ReservApp stack</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[#F7F8F0]">Real product work with end-to-end technical ownership.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Django REST', 'React Native', 'Docker', 'Clerk', 'MercadoPago'].map((tech) => (
                <motion.span whileHover={reduceMotion ? undefined : { y: -3 }} key={tech} className="rounded-full border border-[#7AAACE]/25 bg-[#122333]/50 px-4 py-2 text-sm text-[#F7F8F0]/82 transition duration-300 hover:border-[#9CD5FF]/50 hover:text-[#9CD5FF]">
                  {tech}
                </motion.span>
              ))}
            </div>
            <div className="mt-7 grid gap-3 text-sm text-[#F7F8F0]/68">
              <p className="rounded-2xl border border-[#7AAACE]/15 bg-[#122333]/45 p-4">Backend, mobile app, web dashboard, auth, payments and deployment.</p>
              <p className="rounded-2xl border border-[#7AAACE]/15 bg-[#122333]/45 p-4">Product focus, real operations and applied AI.</p>
            </div>
          </motion.aside>
        </motion.section>

        <motion.section id="reservapp" variants={container} initial={initial} whileInView="show" viewport={viewport} className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="reservapp-title">
          <motion.div variants={item}><SectionIntro id="reservapp-title" eyebrow="Main project" title="ReservApp is the SaaS product I’m building and operating." /></motion.div>
          <motion.div variants={item} className="glass-panel rounded-[2rem] p-6 sm:p-8">
            <p className="text-lg leading-8 text-[#F7F8F0]/78">
              ReservApp helps businesses manage bookings, services and providers through a dedicated
              reservation platform. My work covers the product, API, mobile experience, web dashboard,
              authentication, payments, infrastructure and deployment.
            </p>
            <motion.div variants={container} className="mt-7 flex flex-wrap gap-3">
              {techChips.map((tech) => (
                <motion.span variants={item} whileHover={reduceMotion ? undefined : { y: -3 }} key={tech} className="rounded-full border border-[#7AAACE]/25 bg-[#122333]/45 px-4 py-2 text-sm text-[#F7F8F0]/80 transition hover:border-[#9CD5FF]/50 hover:text-[#9CD5FF]">
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        <ProjectsCarousel />

        <motion.section id="experience" variants={container} initial={initial} whileInView="show" viewport={viewport} aria-labelledby="experience-title">
          <motion.div variants={item}><SectionIntro id="experience-title" eyebrow="Experience" title="A technical path across product building, support and infrastructure." /></motion.div>
          <div className="mt-8 grid gap-5">
            {experiences.map((experience) => (
              <motion.article variants={item} whileHover={reduceMotion ? undefined : { y: -5 }} key={`${experience.role}-${experience.company}`} className="glass-panel rounded-[1.5rem] p-6 transition duration-300 hover:border-[#9CD5FF]/35">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold">{experience.role}</h3>
                    <p className="text-[#9CD5FF]">{experience.company}</p>
                  </div>
                  <p className="text-sm text-[#F7F8F0]/60">{experience.dates}</p>
                </div>
                <ul className="mt-5 grid gap-3 text-[#F7F8F0]/72">
                  {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section variants={container} initial={initial} whileInView="show" viewport={viewport} aria-labelledby="stack-title">
          <motion.div variants={item}><SectionIntro id="stack-title" eyebrow="Tech stack" title="Practical tools I use to ship full-stack products." /></motion.div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stackGroups.map(([group, items]) => (
              <motion.article variants={item} whileHover={reduceMotion ? undefined : { y: -5 }} key={group} className="glass-panel rounded-[1.5rem] p-5 transition duration-300 hover:border-[#9CD5FF]/35">
                <h3 className="font-semibold text-[#9CD5FF]">{group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <span key={tech} className="rounded-full bg-[#122333]/55 px-3 py-1.5 text-sm text-[#F7F8F0]/78 transition duration-300 hover:-translate-y-0.5 hover:bg-[#9CD5FF]/12 hover:text-[#9CD5FF]">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.footer id="contact" initial={initial} whileInView="show" viewport={viewport} variants={item} className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8" aria-labelledby="contact-title">
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#9CD5FF]/70 to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[#9CD5FF]">Contact</p>
              <h2 id="contact-title" className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Open to technology, product and applied AI conversations.
              </h2>
              <p className="mt-4 max-w-2xl text-[#F7F8F0]/70">
                I’m interested in roles and collaborations where product thinking, reliable execution
                and full-stack ownership matter.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContactLink href={`mailto:${contacts.email}`}>Email</ContactLink>
              <ContactLink href={contacts.linkedin}>LinkedIn</ContactLink>
              <ContactLink href={contacts.github}>GitHub</ContactLink>
              <ContactLink href={contacts.reservapp}>ReservApp</ContactLink>
            </div>
          </div>
          <p className="mt-10 text-sm text-[#F7F8F0]/48">© 2026 Máximo Cobeaga. Technical Ocean portfolio.</p>
        </motion.footer>
      </div>
    </main>
  )
}

function SectionIntro({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#9CD5FF]">{eyebrow}</p>
      <h2 id={id} className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">{title}</h2>
    </div>
  )
}

function ContactLink({ href, children }: { href: string; children: ReactNode }) {
  const isEmail = href.startsWith('mailto:')
  const label = isEmail ? 'Email Máximo Cobeaga' : `Open ${children} in a new tab`

  return (
    <a className="rounded-full border border-[#7AAACE]/30 px-5 py-2.5 text-sm font-semibold text-[#F7F8F0] transition duration-300 hover:-translate-y-0.5 hover:border-[#9CD5FF] hover:bg-[#9CD5FF]/10 hover:text-[#9CD5FF]" href={href} target={isEmail ? undefined : '_blank'} rel={isEmail ? undefined : 'noreferrer'} aria-label={label}>
      {children}
    </a>
  )
}

export default App
