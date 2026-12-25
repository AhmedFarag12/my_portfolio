import React, { useEffect, useRef, useState } from 'react'
import { HiArrowNarrowRight, HiOutlineExternalLink } from 'react-icons/hi'
import { LINES } from '../data/network'
import { earlier, projectsById } from '../data/projects'

const ROUTES = [
  { line: 'nest', note: 'The applications. Every station here connects with the DevOps line.', stops: ['zaker', 'chat', 'jobs'] },
  { line: 'devops', note: 'How the same applications get to production, plus one built for delivery practice.', stops: ['zaker', 'chat', 'jobs', 'notes'] },
  { line: 'laravel', note: 'Client platforms with web, mobile and admin sides.', stops: ['full-day', 'mas-fm', 'asad', 'airgate'] },
]

const PIPELINE = [
  { step: 'Push', detail: 'Code lands on GitHub' },
  { step: 'Pipeline', detail: 'GitHub Actions runs CI/CD' },
  { step: 'Deploy', detail: 'Docker and Dokploy on my VPS' },
  { step: 'Live', detail: 'zakereg.com' },
]

const Links = ({ project, className = '' }) => (
  <div className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
    {project.links.map(({ label, href }) => (
      <a key={href} href={href} target="_blank" rel="noreferrer" className="text-link">
        {label}
        <span className="sr-only"> ({project.name})</span>
        <HiOutlineExternalLink aria-hidden="true" />
      </a>
    ))}
  </div>
)

/** True while the element crosses the middle of the screen, where the train is. */
const useTrainHere = () => {
  const ref = useRef(null)
  const [here, setHere] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(([entry]) => setHere(entry.isIntersecting), {
      rootMargin: '-50% 0px -50% 0px',
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, here]
}

const Delivery = () => (
  <ol aria-label="How Zaker is deployed" className="mt-8 grid gap-y-5 sm:grid-cols-4">
    {PIPELINE.map(({ step, detail }, i) => (
      <li key={step} className="relative pl-8 sm:pl-0 sm:pr-4 sm:pt-8">
        {i < PIPELINE.length - 1 && (
          <span aria-hidden="true" className="absolute left-[7px] top-3 h-[calc(100%+20px)] w-1.5 bg-devops sm:left-2 sm:top-[7px] sm:h-1.5 sm:w-full" />
        )}
        <span aria-hidden="true" className="absolute left-0 top-1 h-5 w-5 rounded-full border-4 border-ink bg-paper sm:top-0" />
        <p className="font-bold leading-snug">{step}</p>
        <p className="text-[15px] leading-snug text-ink-soft">{detail}</p>
      </li>
    ))}
  </ol>
)

const Station = ({ id, line }) => {
  const project = projectsById[id]
  // A project on two lines has its main entry, and its id, on the other one
  const delivery = line === 'devops' ? project.delivery : undefined
  const { kind, summary, tech } = delivery || project
  const img = delivery ? undefined : project.img
  const [ref, here] = useTrainHere()

  return (
    <li id={delivery ? undefined : id} ref={ref} className="relative pb-20 last:pb-10">
      <span
        aria-hidden="true"
        className={`absolute -left-[44px] top-0 z-10 h-8 w-8 rounded-full border-[6px] border-ink transition duration-300 sm:-left-[73px] ${
          here ? `scale-125 ${LINES[line].bg}` : 'bg-paper'
        }`}
      />
      <div className={img ? 'grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10' : ''}>
        {img && (
          <img
            src={img}
            alt={project.imgAlt}
            loading="lazy"
            className="aspect-[16/10] w-full border border-rule object-cover object-left-top"
          />
        )}
        <div className="max-w-[60ch]">
          <h3 className="text-3xl sm:text-4xl">{project.name}</h3>
          <p className="mt-1 font-semibold">{kind}</p>
          <p className="mt-3 text-ink-soft">{summary}</p>
          <p className="mt-3 text-[15px] font-semibold">{tech.join(', ')}</p>
          {delivery ? (
            <a href={`#${id}`} className="text-link mt-3">See the {project.name} application</a>
          ) : (
            <Links project={project} className="mt-3" />
          )}
        </div>
      </div>
      {delivery && id === 'zaker' && <Delivery />}
    </li>
  )
}

const Work = () => (
  <section id="work" className="wrap pb-20 pt-10">
    <h2 className="sr-only">Work</h2>

    {ROUTES.map(({ line, note, stops }) => (
      <section key={line} id={`line-${line}`} className="pt-14">
        <h2 className={`inline-block px-4 py-2 text-3xl text-paper ${LINES[line].bg}`}>
          {LINES[line].name} line
        </h2>
        <p className="mt-3 text-ink-soft">{note}</p>

        <div className="relative mt-6 pl-[48px] pt-10 sm:pl-[88px]">
          <div aria-hidden="true" className={`absolute inset-y-0 left-[13px] w-[14px] sm:left-6 ${LINES[line].bg}`}>
            <div className="rail-train" />
          </div>
          <ol>
            {stops.map((id) => <Station key={id} id={id} line={line} />)}
          </ol>
        </div>
      </section>
    ))}

    <details className="group mt-20 border-y-2 border-ink">
      <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-2xl font-extrabold tracking-tight [&::-webkit-details-marker]:hidden">
        {earlier.length} more projects
        <HiArrowNarrowRight aria-hidden="true" className="rotate-90 transition-transform group-open:-rotate-90" />
      </summary>
      <ul className="pb-4">
        {earlier.map((p) => (
          <li key={p.name} className="grid gap-x-6 border-t border-rule py-3 sm:grid-cols-[1.4fr_1fr_1fr] sm:items-center">
            <span className="font-semibold">{p.name}</span>
            <span className="text-ink-soft">{p.tech}</span>
            <Links project={p} />
          </li>
        ))}
      </ul>
    </details>
  </section>
)

export default Work
