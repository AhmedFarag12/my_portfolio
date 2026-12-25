import React, { useEffect, useId, useRef, useState } from 'react'
import { LINES, timetable } from '../data/network'
import { projectsById } from '../data/projects'

const DRAW = 1.5 // seconds the lines take to draw

const toPath = (points) => `M${points.map((p) => p.join(' ')).join('L')}`

const Train = ({ map, lineId }) => (
  <g>
    <rect x="-27" y="-9" width="54" height="18" rx="6" className="fill-ink" />
    {[-19, -5, 9].map((x) => <rect key={x} x={x} y="-4" width="10" height="8" rx="2" className="fill-paper" />)}
    <animateMotion
      path={toPath(map.lines[lineId].points)}
      rotate="auto"
      calcMode="spline"
      repeatCount="indefinite"
      {...timetable(map, lineId)}
    />
  </g>
)

/**
 * `active` is the id of the highlighted station, or null.
 * `moving` starts and stops the trains. Until it is first true the map is a
 * still picture, fully drawn; then it draws itself and the trains set off.
 */
const MetroMap = ({ map, active, onActive, moving, className = '' }) => {
  const svg = useRef(null)
  const clipId = useId()
  const horizontal = map.axis === 'x'
  const extent = horizontal ? map.width : map.height
  const lit = active ? map.stations.find((s) => s.id === active).on : Object.keys(LINES)

  const [started, setStarted] = useState(moving)

  useEffect(() => {
    if (moving) setStarted(true)
  }, [moving])

  // The trains and the drawing share one clock, which starts from zero with them.
  useEffect(() => {
    if (started) svg.current.setCurrentTime?.(0)
  }, [started])

  useEffect(() => {
    const map = svg.current
    if (!map.pauseAnimations) return
    if (moving) {
      map.unpauseAnimations()
    } else {
      // Never freeze on a half-drawn map
      if (map.getCurrentTime() < DRAW) map.setCurrentTime(DRAW)
      map.pauseAnimations()
    }
  }, [moving])

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${map.width} ${map.height}`}
      role="group"
      aria-label="Metro map of projects"
      className={`metro w-full overflow-visible ${className}`}
      style={{ fontSize: map.fontSize }}
    >
      <clipPath id={clipId}>
        <rect x="0" y="0" width={map.width} height={map.height}>
          {started && (
            <animate attributeName={horizontal ? 'width' : 'height'} from="0" to={extent} dur={`${DRAW}s`} />
          )}
        </rect>
      </clipPath>

      <g clipPath={`url(#${clipId})`}>
        {Object.entries(map.lines).map(([id, { points }]) => (
          <path
            key={id}
            d={toPath(points)}
            fill="none"
            style={{ stroke: LINES[id].color }}
            strokeWidth="16"
            strokeLinejoin="round"
            className={`fades ${lit.includes(id) ? '' : 'dim'}`}
          />
        ))}
      </g>

      {started && Object.keys(map.lines).map((id) => (
        <g key={id} aria-hidden="true" className={`fades ${lit.includes(id) ? '' : 'dim'}`}>
          <Train map={map} lineId={id} />
        </g>
      ))}

      <rect
        x={map.hub.x} y={map.hub.y} width={map.hub.width} height={map.hub.height}
        rx="18" strokeWidth="7" className="fill-paper stroke-ink"
      />
      <text {...map.hub.label}>Cairo</text>

      {Object.entries(map.lines).map(([id, { label }]) => (
        <a key={id} href={`#line-${id}`} aria-label={`${LINES[id].name} line`}>
          <text x={label[0]} y={label[1]} style={{ fill: LINES[id].color }}>{LINES[id].name}</text>
        </a>
      ))}

      {map.stations.map(({ id, on, at: [x, y], label }) => {
        const transfer = on.length > 1 ? 20 : 0
        return (
          <a
            key={id}
            href={`#${id}`}
            onMouseEnter={() => onActive(id)}
            onMouseLeave={() => onActive(null)}
            onFocus={() => onActive(id)}
            onBlur={() => onActive(null)}
          >
            <g
              className={`stop ${started ? 'animate-arrive' : ''}`}
              style={{ animationDelay: `${((horizontal ? x : y) / extent) * DRAW}s` }}
            >
              <rect
                x={x - 13} y={y - 13}
                width={26 + (horizontal ? 0 : transfer)} height={26 + (horizontal ? transfer : 0)}
                rx="13" strokeWidth="6" className="fill-paper stroke-ink"
              />
            </g>
            <text
              x={label[0]}
              y={label[1]}
              className={`fades ${active && active !== id ? 'dim' : ''}`}
              textAnchor={horizontal ? 'middle' : 'start'}
            >
              {projectsById[id].name}
            </text>
          </a>
        )
      })}
    </svg>
  )
}

export default MetroMap
