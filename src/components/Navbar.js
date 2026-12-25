import React, { useState } from 'react'
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa'
import { CV_URL } from '../data/profile'
import usePreference from '../hooks/usePreference'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = usePreference('theme', 'light')
  const other = theme === 'dark' ? 'light' : 'dark'
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#home" onClick={close} className="text-xl font-extrabold tracking-tight">
          Ahmed Farag
        </a>

        <div className="flex items-center gap-1 md:gap-6">
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="py-2 font-medium decoration-2 underline-offset-8 hover:underline">
              {label}
            </a>
          ))}
          <a href={CV_URL} target="_blank" rel="noreferrer" className="btn-solid !min-h-[40px] !py-1">
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setTheme(other)}
          aria-label={`Switch to ${other} theme`}
          title={`Switch to ${other} theme`}
          className="p-3 text-lg hover:text-nest md:-mr-3"
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-3 p-3 text-xl md:hidden"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-y-2 border-ink bg-paper md:hidden">
          <div className="wrap flex flex-col py-4">
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href} onClick={close} className="py-2 text-2xl font-bold">
                {label}
              </a>
            ))}
            <a href={CV_URL} target="_blank" rel="noreferrer" onClick={close} className="btn-solid mt-4">
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
