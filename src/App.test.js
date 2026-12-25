import { fireEvent, render, screen } from '@testing-library/react'
import App from './App'
import { distanceTo, tall, timetable, wide } from './data/network'
import { projectsById } from './data/projects'

test('every map link leads to a place on the page', () => {
  const { container } = render(<App />)
  const maps = screen.getAllByRole('group', { name: 'Metro map of projects' })

  expect(maps).toHaveLength(2)
  maps.forEach((map) => {
    const links = [...map.querySelectorAll('a')]
    expect(links).toHaveLength(11) // 8 stations and 3 lines
    links.forEach((link) => {
      expect(container.querySelector(link.getAttribute('href'))).toBeInTheDocument()
    })
  })
})

test('each line lists every station it has on the map', () => {
  const { container } = render(<App />)
  Object.keys(wide.lines).forEach((line) => {
    const onMap = wide.stations.filter((s) => s.on.includes(line)).map((s) => projectsById[s.id].name)
    const listed = [...container.querySelectorAll(`#line-${line} h3`)].map((h) => h.textContent)
    expect(listed.sort()).toEqual(onMap.sort())
  })
  const ids = [...container.querySelectorAll('[id]')].map((el) => el.id)
  expect(new Set(ids).size).toBe(ids.length)
})

test('distance is measured along the bends of a line', () => {
  const points = [[0, 0], [30, 40], [100, 40]]
  expect(distanceTo(points, 15, 'x')).toBe(25)
  expect(distanceTo(points, 60, 'x')).toBe(80)
  expect(distanceTo(points, Infinity, 'x')).toBe(120)
})

test('trains run out and back on a valid timetable', () => {
  ;[wide, tall].forEach((map) => {
    Object.keys(map.lines).forEach((line) => {
      const { keyTimes, keyPoints, keySplines } = timetable(map, line)
      const times = keyTimes.split(';').map(Number)
      const places = keyPoints.split(';').map(Number)

      expect(times[0]).toBe(0)
      expect(times[times.length - 1]).toBe(1)
      expect([...times].sort((a, b) => a - b)).toEqual(times)
      expect(places).toHaveLength(times.length)
      expect(keySplines.split(';')).toHaveLength(times.length - 1)
      expect(places[places.length - 1]).toBe(0)
      expect(Math.max(...places)).toBe(1)
    })
  })
})

describe('visitor preferences', () => {
  afterEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
    delete document.documentElement.dataset.motion
  })

  test('the theme switches and is remembered', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark theme' }))

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem('portfolio-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
  })

  test('with motion off the map is still, and the button sets the trains running', () => {
    document.documentElement.dataset.motion = 'off'
    const { container } = render(<App />)
    expect(container.querySelector('animateMotion')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Run trains' }))
    expect(container.querySelectorAll('animateMotion')).toHaveLength(6)
    expect(localStorage.getItem('portfolio-motion')).toBe('on')
  })
})
