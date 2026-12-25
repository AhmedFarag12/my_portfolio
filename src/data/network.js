/* The metro network: stacks are lines, projects are stations.
   Points are polyline corners, stations sit on those polylines. */
export const LINES = {
  laravel: { name: 'Laravel', color: 'rgb(var(--laravel))', bg: 'bg-laravel' },
  nest: { name: 'NestJS', color: 'rgb(var(--nest))', bg: 'bg-nest' },
  devops: { name: 'DevOps', color: 'rgb(var(--devops))', bg: 'bg-devops' },
}

export const wide = {
  width: 1160,
  height: 400,
  axis: 'x',
  fontSize: 25,
  hub: { x: 22, y: 142, width: 36, height: 156, label: { x: 22, y: 122 } },
  lines: {
    laravel: { points: [[40, 160], [200, 160], [290, 70], [1080, 70]], label: [104, 146] },
    nest: { points: [[40, 220], [860, 220]], label: [104, 206] },
    devops: { points: [[40, 280], [200, 280], [240, 240], [890, 240], [970, 320], [1080, 320]], label: [84, 316] },
  },
  stations: [
    { id: 'full-day', on: ['laravel'], at: [400, 70], label: [400, 35] },
    { id: 'mas-fm', on: ['laravel'], at: [600, 70], label: [600, 35] },
    { id: 'asad', on: ['laravel'], at: [800, 70], label: [800, 35] },
    { id: 'airgate', on: ['laravel'], at: [1000, 70], label: [1000, 35] },
    { id: 'zaker', on: ['nest', 'devops'], at: [400, 220], label: [400, 298] },
    { id: 'chat', on: ['nest', 'devops'], at: [600, 220], label: [600, 298] },
    { id: 'jobs', on: ['nest', 'devops'], at: [800, 220], label: [800, 298] },
    { id: 'notes', on: ['devops'], at: [1030, 320], label: [1030, 375] },
  ],
}

export const tall = {
  width: 350,
  height: 600,
  axis: 'y',
  fontSize: 18,
  hub: { x: 12, y: 32, width: 256, height: 36, label: { x: 12, y: 20 } },
  lines: {
    laravel: { points: [[30, 50], [30, 580]], label: [48, 104] },
    nest: { points: [[190, 50], [190, 470]], label: [122, 104] },
    devops: { points: [[250, 50], [250, 100], [210, 140], [210, 580]], label: [264, 104] },
  },
  stations: [
    { id: 'full-day', on: ['laravel'], at: [30, 190], label: [54, 196] },
    { id: 'mas-fm', on: ['laravel'], at: [30, 300], label: [54, 306] },
    { id: 'asad', on: ['laravel'], at: [30, 410], label: [54, 416] },
    { id: 'airgate', on: ['laravel'], at: [30, 530], label: [54, 536] },
    { id: 'zaker', on: ['nest', 'devops'], at: [190, 190], label: [234, 196] },
    { id: 'chat', on: ['nest', 'devops'], at: [190, 300], label: [234, 306] },
    { id: 'jobs', on: ['nest', 'devops'], at: [190, 410], label: [234, 416] },
    { id: 'notes', on: ['devops'], at: [210, 530], label: [234, 536] },
  ],
}

const SPEED = 130 // map units per second
const DWELL = 1.1 // seconds at each stop
// Wait in the hub while the map draws itself; DevOps leaves later so shared track stays clear
const DEPART = { laravel: 1.6, nest: 1.6, devops: 3.6 }

/** Distance along a polyline to the point level with `target` on the map's main axis. */
export const distanceTo = (points, target, axis) => {
  const i = axis === 'x' ? 0 : 1
  let travelled = 0
  for (let n = 1; n < points.length; n += 1) {
    const [a, b] = [points[n - 1], points[n]]
    const length = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (target <= b[i]) return travelled + (length * (target - a[i])) / (b[i] - a[i])
    travelled += length
  }
  return travelled
}

/** Out-and-back timetable for one train, as SVG animateMotion attributes. */
export const timetable = (map, lineId) => {
  const { points } = map.lines[lineId]
  const total = distanceTo(points, Infinity, map.axis)
  const stops = map.stations
    .filter((s) => s.on.includes(lineId))
    .map((s) => distanceTo(points, s.at[map.axis === 'x' ? 0 : 1], map.axis))
    .sort((a, b) => a - b)
  const route = [0, ...stops, total, ...[...stops].reverse(), 0]

  let clock = DEPART[lineId]
  const frames = [[0, 0], [clock, 0]]
  route.slice(1).forEach((stop, n) => {
    clock += Math.abs(stop - route[n]) / SPEED
    frames.push([clock, stop])
    if (n < route.length - 2) {
      clock += DWELL
      frames.push([clock, stop])
    }
  })

  return {
    dur: `${clock.toFixed(2)}s`,
    keyTimes: frames.map(([t]) => (t / clock).toFixed(5)).join(';'),
    keyPoints: frames.map(([, d]) => (d / total).toFixed(5)).join(';'),
    keySplines: frames.slice(1).map(() => '0.45 0 0.55 1').join(';'),
  }
}
