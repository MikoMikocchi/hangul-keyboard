import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/home.css'

const KEY_ROWS = [
  [
    ['q', 'ㅂ'],
    ['w', 'ㅈ'],
    ['e', 'ㄷ'],
    ['r', 'ㄱ'],
    ['t', 'ㅅ'],
    ['y', 'ㅛ'],
    ['u', 'ㅕ'],
    ['i', 'ㅑ'],
    ['o', 'ㅐ'],
    ['p', 'ㅔ'],
  ],
  [
    ['a', 'ㅁ'],
    ['s', 'ㄴ'],
    ['d', 'ㅇ'],
    ['f', 'ㄹ'],
    ['g', 'ㅎ'],
    ['h', 'ㅗ'],
    ['j', 'ㅓ'],
    ['k', 'ㅏ'],
    ['l', 'ㅣ'],
  ],
  [
    ['z', 'ㅋ'],
    ['x', 'ㅌ'],
    ['c', 'ㅊ'],
    ['v', 'ㅍ'],
    ['b', 'ㅠ'],
    ['n', 'ㅜ'],
    ['m', 'ㅡ'],
  ],
]

const HIGHLIGHTED = new Set(['g', 'k', 's', 'r', 'm', 'l'])

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const LENS_CENTER_X = 158
const LENS_CENTER_Y = 102
const LENS_RADIUS = 82
const LENS_MAP_SIZE = 180
const LENS_MAP_X = LENS_CENTER_X - LENS_MAP_SIZE / 2
const LENS_MAP_Y = LENS_CENTER_Y - LENS_MAP_SIZE / 2

/**
 * Liquid-glass refraction needs a smooth radial displacement field, not random
 * turbulence. The centre of the lens stays optically neutral (so the glyph
 * does not drift), while the glass bends content progressively toward the rim.
 * R/G store the horizontal/vertical displacement vector for feDisplacementMap.
 */
function createLensDisplacementMap(size = 256) {
  if (typeof document === 'undefined') return ''
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) return ''

  const image = context.createImageData(size, size)
  const data = image.data

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const ux = ((x + 0.5) / size - 0.5) * LENS_MAP_SIZE
      const uy = ((y + 0.5) / size - 0.5) * LENS_MAP_SIZE
      const distance = Math.hypot(ux, uy)
      const radius = distance / LENS_RADIUS

      let dx = 0
      let dy = 0
      if (radius < 1 && distance > 0.0001) {
        const falloff = Math.pow(radius, 2.3)
        dx = -(ux / distance) * falloff
        dy = -(uy / distance) * falloff
      }

      const index = (y * size + x) * 4
      data[index] = Math.round(128 + dx * 127)
      data[index + 1] = Math.round(128 + dy * 127)
      data[index + 2] = 128
      data[index + 3] = 255
    }
  }

  context.putImageData(image, 0, 0)
  return canvas.toDataURL('image/png')
}

function MagnifierVisual() {
  const uid = useId().replace(/:/g, '')
  const clipId = `magnifier-clip-${uid}`
  const maskId = `magnifier-mask-${uid}`
  const glassId = `magnifier-glass-${uid}`
  const glassGlazeId = `magnifier-glaze-${uid}`
  const edgeShadeId = `magnifier-edge-${uid}`
  const rimId = `magnifier-rim-${uid}`
  const handleId = `magnifier-handle-${uid}`
  const collarId = `magnifier-collar-${uid}`
  const sheenId = `magnifier-sheen-${uid}`
  const warpId = `magnifier-warp-${uid}`
  const lensMapUrl = useMemo(() => createLensDisplacementMap(384), [])

  const visualRef = useRef(null)
  const lensRef = useRef(null)
  const maskCircleRef = useRef(null)
  const mapRef = useRef(null)
  const displacementRef = useRef(null)
  const motionRef = useRef({
    hover: 0,
    hoverTarget: 0,
    targetX: 0,
    targetY: 0,
    targetRot: 0,
    pointerX: 0,
    pointerY: 0,
    pointerRot: 0,
    energy: 0,
    lastLensX: 0,
    lastLensY: 0,
  })
  const [hovered, setHovered] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(prefersReducedMotion)

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = () => setReduceMotion(query.matches)
    query.addEventListener?.('change', handleChange)
    return () => query.removeEventListener?.('change', handleChange)
  }, [])

  useEffect(() => {
    const host = visualRef.current?.closest('.home-tile')
    if (!host) return undefined
    const state = motionRef.current

    const handleEnter = () => {
      state.hoverTarget = 1
      setHovered(true)
    }

    const handleLeave = () => {
      state.hoverTarget = 0
      state.targetX = 0
      state.targetY = 0
      state.targetRot = 0
      state.energy = 0
      setHovered(false)
    }

    const handleMove = (event) => {
      if (event.pointerType === 'touch') return
      const visual = visualRef.current
      if (!visual) return
      const rect = visual.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      if (!state.hoverTarget) {
        state.hoverTarget = 1
        setHovered(true)
      }

      const nx = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1)
      const ny = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1)
      state.targetX = nx * 10
      state.targetY = ny * 7
      state.targetRot = nx * 4.5
    }

    host.addEventListener('pointerenter', handleEnter)
    host.addEventListener('pointermove', handleMove)
    host.addEventListener('pointerleave', handleLeave)
    return () => {
      host.removeEventListener('pointerenter', handleEnter)
      host.removeEventListener('pointermove', handleMove)
      host.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  useEffect(() => {
    const lens = lensRef.current
    const maskCircle = maskCircleRef.current
    const map = mapRef.current
    const displacement = displacementRef.current
    if (!lens || !maskCircle || !map || !displacement) return undefined

    if (reduceMotion) {
      lens.setAttribute(
        'transform',
        `translate(0 0) rotate(0 ${LENS_CENTER_X} ${LENS_CENTER_Y})`,
      )
      maskCircle.setAttribute('cx', String(LENS_CENTER_X))
      maskCircle.setAttribute('cy', String(LENS_CENTER_Y))
      map.setAttribute('x', String(LENS_MAP_X))
      map.setAttribute('y', String(LENS_MAP_Y))
      displacement.setAttribute('scale', '0')
      return undefined
    }

    const state = motionRef.current
    let frame = 0
    let last = performance.now()

    const tick = (now) => {
      const dt = Math.min(now - last, 48) / 1000
      last = now
      const time = now / 1000
      const ease = (rate) => 1 - Math.exp(-dt * rate)

      state.hover += (state.hoverTarget - state.hover) * ease(8)
      state.pointerX += (state.targetX - state.pointerX) * ease(10)
      state.pointerY += (state.targetY - state.pointerY) * ease(10)
      state.pointerRot += (state.targetRot - state.pointerRot) * ease(10)

      // The lens drifts over the fixed glyph; hovering calms the drift so it
      // follows the pointer instead.
      const drift = 1 - state.hover * 0.55
      const driftX =
        (Math.sin(time * 0.62) * 4.2 + Math.sin(time * 1.05 + 1.3) * 1.1) * drift
      const driftY =
        (Math.cos(time * 0.51) * 3.1 + Math.sin(time * 0.87) * 0.8) * drift
      const driftRot = Math.sin(time * 0.44 + 0.5) * 1.8 * drift

      const lensX = driftX + state.pointerX
      const lensY = driftY + state.pointerY
      const lensRot = driftRot + state.pointerRot

      if (dt > 0) {
        const vx = (lensX - state.lastLensX) / dt
        const vy = (lensY - state.lastLensY) / dt
        const speed = Math.hypot(vx, vy)
        const motion = clamp(speed / 110, 0, 1)
        const blend = ease(motion > state.energy ? 12 : 4)
        state.energy += (motion - state.energy) * blend
      }
      state.lastLensX = lensX
      state.lastLensY = lensY

      lens.setAttribute(
        'transform',
        `translate(${lensX.toFixed(2)} ${lensY.toFixed(2)}) rotate(${lensRot.toFixed(2)} ${LENS_CENTER_X} ${LENS_CENTER_Y})`,
      )
      maskCircle.setAttribute('cx', (LENS_CENTER_X + lensX).toFixed(2))
      maskCircle.setAttribute('cy', (LENS_CENTER_Y + lensY).toFixed(2))
      map.setAttribute('x', (LENS_MAP_X + lensX).toFixed(2))
      map.setAttribute('y', (LENS_MAP_Y + lensY).toFixed(2))

      const lensScale = 5 + state.hover * 17 + state.energy * 14
      displacement.setAttribute('scale', lensScale.toFixed(2))
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  return (
    <div className="home-visual" aria-hidden="true" ref={visualRef}>
      <svg
        className={`magnifier-art${hovered ? ' is-hovered' : ''}`}
        viewBox="0 0 340 250"
        role="presentation"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx={LENS_CENTER_X} cy={LENS_CENTER_Y} r={LENS_RADIUS} />
          </clipPath>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="340"
            height="250"
          >
            <circle
              ref={maskCircleRef}
              cx={LENS_CENTER_X}
              cy={LENS_CENTER_Y}
              r={LENS_RADIUS}
              fill="#ffffff"
            />
          </mask>

          <radialGradient id={glassId} cx="35%" cy="27%" r="78%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.38" />
            <stop offset="38%" stopColor="#eaf7ff" stopOpacity="0.16" />
            <stop offset="72%" stopColor="#a9d9ff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#2f86d6" stopOpacity="0.42" />
          </radialGradient>

          <linearGradient id={glassGlazeId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#90caf9" stopOpacity="0.16" />
          </linearGradient>

          <radialGradient id={edgeShadeId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0d47a1" stopOpacity="0" />
            <stop offset="62%" stopColor="#1565c0" stopOpacity="0" />
            <stop offset="88%" stopColor="#1565c0" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0d47a1" stopOpacity="0.34" />
          </radialGradient>

          <linearGradient id={rimId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e1f5fe" />
            <stop offset="18%" stopColor="#64b5f6" />
            <stop offset="48%" stopColor="#1e88e5" />
            <stop offset="78%" stopColor="#0d47a1" />
            <stop offset="100%" stopColor="#1565c0" />
          </linearGradient>

          <linearGradient
            id={handleId}
            x1="251"
            y1="199"
            x2="267"
            y2="181"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0d47a1" />
            <stop offset="45%" stopColor="#1e88e5" />
            <stop offset="78%" stopColor="#64b5f6" />
            <stop offset="100%" stopColor="#1565c0" />
          </linearGradient>

          <radialGradient id={collarId} cx="35%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#64b5f6" />
            <stop offset="55%" stopColor="#1565c0" />
            <stop offset="100%" stopColor="#0d47a1" />
          </radialGradient>

          <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <filter
            id={warpId}
            filterUnits="userSpaceOnUse"
            x="40"
            y="-16"
            width="236"
            height="236"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              ref={mapRef}
              href={lensMapUrl}
              x={LENS_MAP_X}
              y={LENS_MAP_Y}
              width={LENS_MAP_SIZE}
              height={LENS_MAP_SIZE}
              preserveAspectRatio="none"
              result="lensMap"
            />
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.35" result="softSource" />
            <feDisplacementMap
              ref={displacementRef}
              in="softSource"
              in2="lensMap"
              scale="5"
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feGaussianBlur in="refracted" stdDeviation="0.28" />
          </filter>
        </defs>

        {/* The glyph stays fixed in place; the moving lens masks and refracts it. */}
        <g mask={`url(#${maskId})`}>
          <text
            x={LENS_CENTER_X}
            y="127"
            textAnchor="middle"
            className="magnifier-char"
            lang="ko"
            textRendering="geometricPrecision"
            filter={`url(#${warpId})`}
          >
            씨
          </text>
        </g>

        <g className="magnifier-body" ref={lensRef}>
          <line
            x1="222"
            y1="158"
            x2="296"
            y2="222"
            className="magnifier-handle"
            stroke={`url(#${handleId})`}
            strokeLinecap="round"
          />
          <line
            x1="224"
            y1="154"
            x2="288"
            y2="211"
            className="magnifier-handle-shine"
            strokeLinecap="round"
          />
          <line
            x1="219"
            y1="155"
            x2="232"
            y2="166"
            className="magnifier-collar"
            stroke={`url(#${collarId})`}
            strokeLinecap="round"
          />

          <g clipPath={`url(#${clipId})`}>
            <circle cx={LENS_CENTER_X} cy={LENS_CENTER_Y} r={LENS_RADIUS} fill={`url(#${glassId})`} />
            <circle cx={LENS_CENTER_X} cy={LENS_CENTER_Y} r={LENS_RADIUS} fill={`url(#${glassGlazeId})`} />
            <circle cx={LENS_CENTER_X} cy={LENS_CENTER_Y} r={LENS_RADIUS} fill={`url(#${edgeShadeId})`} />

            <ellipse
              cx="127"
              cy="62"
              rx="17"
              ry="8"
              transform="rotate(-38 127 62)"
              className="magnifier-glare-blob"
            />
            <path d="M 90 82 A 73 73 0 0 1 164 31" className="magnifier-glare" />
            <path
              d="M 105 80 A 58 58 0 0 1 150 45"
              className="magnifier-glare-thin"
            />
            <path
              d="M 224 126 A 70 70 0 0 1 192 165"
              className="magnifier-glare-soft"
            />

            <g transform="rotate(-28 158 102)">
              <rect
                x="76"
                y="-30"
                width="26"
                height="270"
                fill={`url(#${sheenId})`}
                className="magnifier-sheen"
              />
            </g>

            <circle cx={LENS_CENTER_X} cy={LENS_CENTER_Y} r="78" className="magnifier-inner-rim" />
          </g>

          <circle
            cx={LENS_CENTER_X}
            cy={LENS_CENTER_Y}
            r={LENS_RADIUS}
            fill="none"
            stroke={`url(#${rimId})`}
            className="magnifier-rim"
          />
          <path d="M 93 128 A 74 74 0 0 0 140 171" className="magnifier-rim-shine" />
          <path d="M 89 88 A 80 80 0 0 1 130 31" className="magnifier-rim-highlight" />
        </g>
      </svg>
    </div>
  )
}

function KeyboardVisual() {
  return (
    <div className="home-visual home-visual--keyboard" aria-hidden="true">
      <div className="input-demo">
        <span className="input-demo-keys">gks rml</span>
        <span className="input-demo-arrow">→</span>
        <span className="input-demo-result" lang="ko">
          한글
        </span>
      </div>

      <div className="mini-kbd">
        {KEY_ROWS.map((row, rowIndex) => (
          <div className="mini-kbd-row" key={rowIndex}>
            {row.map(([latin, jamo]) => (
              <span
                className={`mini-key${HIGHLIGHTED.has(latin) ? ' is-active' : ''}`}
                key={latin}
              >
                <span className="mini-key-latin">{latin}</span>
                <span className="mini-key-jamo" lang="ko">
                  {jamo}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <section className="home" aria-label="Hangul Keyboard">
      <h1 className="sr-only">Hangul Keyboard — Hangul trainer</h1>
      <div className="container home-grid">
        <Link to="/learn" className="home-tile">
          <MagnifierVisual />
          <span className="home-tile-label">Learn Hangul</span>
        </Link>

        <Link to="/practice" className="home-tile">
          <KeyboardVisual />
          <span className="home-tile-label">Hangul input</span>
        </Link>
      </div>
    </section>
  )
}
