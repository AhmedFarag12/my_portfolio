import React from 'react'
import { jobs } from '../data/profile'

const Experience = () => (
  <section id="experience" className="bg-platform py-20 sm:py-28">
    <div className="wrap">
      <h2 className="section-title">Experience</h2>

      <div className="mt-10">
        {jobs.map((job) => (
          <article key={job.company} className="grid gap-x-10 gap-y-4 border-t-2 border-ink py-8 md:grid-cols-[1fr_2fr]">
            <div>
              <h3 className="text-2xl sm:text-3xl">{job.company}</h3>
              <p className="mt-2 font-semibold">{job.role}</p>
              <p className="text-ink-soft">{job.dates}</p>
              <p className="text-ink-soft">{job.place}</p>
            </div>
            <ul className="max-w-[65ch] list-disc space-y-2 pl-5 marker:text-laravel">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-3">
        <div>
          <h3 className="text-xl">Education</h3>
          <p className="mt-2">Bachelor of Computer Science, 2022</p>
          <p className="text-ink-soft">Higher Technological Institute, 10th of Ramadan City</p>
        </div>
        <div>
          <h3 className="text-xl">Courses</h3>
          <p className="mt-2">CLS Learning Solutions: <span className="text-ink-soft">PHP, OOP, Laravel, MySQL, RESTful APIs</span></p>
          <p>Senior Steps: <span className="text-ink-soft">HTML, CSS, JavaScript, React.js</span></p>
        </div>
        <div>
          <h3 className="text-xl">Languages</h3>
          <p className="mt-2">Arabic, <span className="text-ink-soft">native</span></p>
          <p>English, <span className="text-ink-soft">professional working proficiency</span></p>
        </div>
      </div>
    </div>
  </section>
)

export default Experience
