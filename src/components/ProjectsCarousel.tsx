import { motion, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { projects } from '../data/projects'

const accentClasses = {
  cyan: 'from-[#9CD5FF]/45 via-[#7AAACE]/20 to-[#122333]/20',
  blue: 'from-[#7AAACE]/35 via-[#355872]/35 to-[#122333]/20',
  green: 'from-emerald-300/28 via-[#7AAACE]/18 to-[#122333]/20',
  slate: 'from-[#F7F8F0]/18 via-[#355872]/30 to-[#122333]/20',
}

export function ProjectsCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const scrollProjects = (direction: 'previous' | 'next') => {
    const scroller = scrollerRef.current

    if (!scroller) return

    const cardWidth = scroller.querySelector('article')?.clientWidth ?? 360
    scroller.scrollBy({
      left: direction === 'next' ? cardWidth + 24 : -cardWidth - 24,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <motion.section
      id="projects"
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-80px' }}
      aria-labelledby="projects-title"
    >
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#9CD5FF]">Projects</p>
          <h2 id="projects-title" className="mt-4 max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Real products, websites and technical experiments.
          </h2>
        </div>
        <div className="hidden gap-3 sm:flex" aria-label="Project carousel controls">
          <button className="carousel-button" type="button" onClick={() => scrollProjects('previous')} aria-label="Previous projects">
            ←
          </button>
          <button className="carousel-button" type="button" onClick={() => scrollProjects('next')} aria-label="Next projects">
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Projects carousel"
      >
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="glass-panel group flex min-w-[84vw] snap-start flex-col overflow-hidden rounded-[1.75rem] transition duration-300 hover:border-[#9CD5FF]/40 sm:min-w-[420px] lg:min-w-[455px]"
          >
            <ProjectPreview project={project} />

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-semibold tracking-[-0.03em]">{project.title}</h3>
              <p className="mt-4 text-sm leading-6 text-[#F7F8F0]/70">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full bg-[#122333]/55 px-3 py-1.5 text-xs text-[#F7F8F0]/75 transition group-hover:text-[#9CD5FF]">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {project.links?.map((link) => <ProjectLink key={link.href} href={link.href}>{link.label}</ProjectLink>)}
                {project.url ? <ProjectLink href={project.url}>{project.actionLabel ?? 'View project'}</ProjectLink> : null}
                {!project.url && !project.links?.length ? <DisabledAction>{project.actionLabel ?? 'Coming soon'}</DisabledAction> : null}
                {project.github ? <ProjectLink href={project.github}>GitHub</ProjectLink> : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}

type ProjectPreviewProps = {
  project: (typeof projects)[number]
}

function ProjectPreview({ project }: ProjectPreviewProps) {
  if (project.imageSrc) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden bg-[#122333]">
        <img className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" src={project.imageSrc} alt={project.imageAlt ?? `${project.title} preview`} />
      </div>
    )
  }

  return (
    <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${accentClasses[project.accent]}`} aria-label={`${project.title} visual placeholder`}>
      <div className="absolute inset-5 rounded-[1.25rem] border border-[#F7F8F0]/10 bg-[#122333]/35 shadow-2xl shadow-black/20 backdrop-blur" />
      <div className="absolute left-8 top-8 h-16 w-28 rounded-2xl border border-[#9CD5FF]/20 bg-[#9CD5FF]/10" />
      <div className="absolute bottom-8 right-8 h-20 w-36 rounded-2xl border border-[#7AAACE]/20 bg-[#355872]/35" />
      <div className="absolute inset-x-8 bottom-8 h-px bg-gradient-to-r from-transparent via-[#9CD5FF]/70 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
        <p className="rounded-2xl border border-[#9CD5FF]/20 bg-[#122333]/55 px-5 py-3 text-lg font-semibold tracking-[-0.03em] text-[#F7F8F0] shadow-2xl shadow-black/20 backdrop-blur">
          {project.placeholderLabel}
        </p>
      </div>
    </div>
  )
}

function ProjectLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="rounded-full border border-[#7AAACE]/30 px-4 py-2 text-sm font-semibold text-[#F7F8F0] transition duration-300 hover:-translate-y-0.5 hover:border-[#9CD5FF] hover:bg-[#9CD5FF]/10 hover:text-[#9CD5FF]"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${children} in a new tab`}
    >
      {children}
    </a>
  )
}

function DisabledAction({ children }: { children: string }) {
  return (
    <span className="cursor-not-allowed rounded-full border border-[#7AAACE]/15 px-4 py-2 text-sm font-semibold text-[#F7F8F0]/42" aria-disabled="true">
      {children}
    </span>
  )
}
