import { useState } from 'react'

/**
 * A visitor preference kept as a data attribute on <html> and in localStorage.
 * The script in public/index.html sets the first value before the page paints,
 * from the saved choice or else from the system setting.
 */
const usePreference = (name, fallback) => {
  const root = document.documentElement
  const [value, setValue] = useState(() => root.dataset[name] || fallback)

  const choose = (next) => {
    root.dataset[name] = next
    try {
      localStorage.setItem(`portfolio-${name}`, next)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    setValue(next)
  }

  return [value, choose]
}

export default usePreference
