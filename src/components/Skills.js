import React from 'react'
import { skills } from '../data/profile'

const Skills = () => (
  <section id="skills" className="py-20 sm:py-28">
    <div className="wrap">
      <h2 className="section-title">Skills</h2>
      <dl className="mt-10">
        {skills.map(({ group, items }, i) => (
          <div key={group} className="grid gap-x-10 gap-y-1 border-t-2 border-ink py-5 md:grid-cols-[1fr_2fr]">
            <dt className="text-ink-soft">{group}</dt>
            {/* DevOps leads the list, so it is set larger than the rest */}
            <dd className={`font-bold leading-snug ${i === 0 ? 'text-2xl text-devops sm:text-3xl' : 'text-xl'}`}>
              {items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default Skills
