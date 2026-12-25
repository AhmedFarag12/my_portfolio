import React, { useState } from 'react'
import { FaPause, FaPlay } from 'react-icons/fa'
import MetroMap from './MetroMap'
import { CV_URL } from '../data/profile'
import { tall, wide } from '../data/network'
import { projectsById } from '../data/projects'
import usePreference from '../hooks/usePreference'

const Home = () => {
  const [motion, setMotion] = usePreference('motion', 'on')
  const moving = motion === 'on'
  const [active, setActive] = useState(null)
  const project = projectsById[active]
  const mapProps = { active, onActive: setActive, moving }

  return (
    <section id="home" className="wrap pb-16 pt-10 sm:pt-14">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <h1 className="text-[clamp(2.7rem,5.6vw,4.6rem)] !leading-[1.02]">
          Ahmed Farag builds backends and runs them.
        </h1>
        <div>
          <p className="text-lg text-ink-soft">
            Software and DevOps engineer in Cairo, available for new opportunities. Each line is a
            stack I work in. Each station is a project.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#work" className="btn-solid">See the work</a>
            <a href={CV_URL} target="_blank" rel="noreferrer" className="btn-line">Download CV</a>
          </div>
        </div>
      </div>

      <MetroMap map={wide} {...mapProps} className="mt-10 hidden md:block" />
      <MetroMap map={tall} {...mapProps} className="mx-auto mt-10 max-w-[420px] md:hidden" />

      <div className="mt-6 flex min-h-[56px] items-center justify-between gap-6 border-t-2 border-ink pt-4">
        <p className="hidden md:block">
          {project ? (
            <><strong>{project.name}.</strong> {project.kind}, built with {project.tech.join(', ')}.</>
          ) : (
            'Point at a station to see what it is, or select it to go there.'
          )}
        </p>
        <button
          type="button"
          onClick={() => setMotion(moving ? 'off' : 'on')}
          className={moving ? 'text-link shrink-0' : 'btn-solid shrink-0'}
        >
          {moving ? <FaPause aria-hidden="true" size={12} /> : <FaPlay aria-hidden="true" size={12} />}
          {moving ? 'Pause trains' : 'Run trains'}
        </button>
      </div>
    </section>
  )
}

export default Home
