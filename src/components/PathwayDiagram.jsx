import { useEffect, useRef, useState } from 'react'
import { getEdgeDetails } from '../data/edgeDetails.js'
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react'

const WIDTH = 1280
const HEIGHT = 900
const MAP_CENTER_Y = 360
const DETAIL_Y = 760
const NODE_W = 190
const NODE_H = 88

function getPositions(count, kind) {
  if (kind === 'cycle') {
    const radiusX = count <= 6 ? 350 : 400
    const radiusY = 240
    return Array.from({ length: count }, (_, index) => {
      const angle = -Math.PI / 2 + (index * Math.PI * 2) / count
      return { x: WIDTH / 2 + Math.cos(angle) * radiusX, y: MAP_CENTER_Y + Math.sin(angle) * radiusY }
    })
  }

  const columns = Math.min(4, count)
  const xGap = 235
  const startX = WIDTH / 2 - ((columns - 1) * xGap) / 2
  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns)
    const slot = index % columns
    const column = row % 2 === 0 ? slot : columns - 1 - slot
    return { x: startX + column * xGap, y: 175 + row * 230 }
  })
}

function edgePoints(from, to) {
  const angle = Math.atan2(to.y - from.y, to.x - from.x)
  const dx = Math.cos(angle)
  const dy = Math.sin(angle)
  const offset = Math.abs(dx) > Math.abs(dy) ? NODE_W / 2 : NODE_H / 2
  return {
    x1: from.x + dx * offset,
    y1: from.y + dy * offset,
    x2: to.x - dx * (offset + 12),
    y2: to.y - dy * (offset + 12),
  }
}

function edgeAnnotationPosition(edge, index, kind) {
  const midpoint = { x: (edge.x1 + edge.x2) / 2, y: (edge.y1 + edge.y2) / 2 }
  if (kind === 'cycle') {
    const vx = midpoint.x - WIDTH / 2
    const vy = midpoint.y - MAP_CENTER_Y
    const length = Math.hypot(vx, vy) || 1
    const offset = Math.abs(vy) > Math.abs(vx) * 0.65 ? 82 : 92
    return { x: midpoint.x + (vx / length) * offset, y: midpoint.y + (vy / length) * offset, anchorX: midpoint.x, anchorY: midpoint.y }
  }

  const horizontal = Math.abs(edge.x2 - edge.x1) >= Math.abs(edge.y2 - edge.y1)
  if (horizontal) return { x: midpoint.x, y: midpoint.y + (index % 2 === 0 ? -104 : 104), anchorX: midpoint.x, anchorY: midpoint.y }
  const outward = midpoint.x >= WIDTH / 2 ? 1 : -1
  return { x: midpoint.x + outward * 190, y: midpoint.y, anchorX: midpoint.x, anchorY: midpoint.y }
}

function shortenSvgText(text, maxChars = 30) {
  const value = String(text)
  return value.length > maxChars ? `${value.slice(0, maxChars - 1)}…` : value
}

function EdgeAnnotation({ detail, position, color, visibleParts, onPointerDown }) {
  if (!detail || !Object.values(visibleParts).some(Boolean)) return null
  const controlLines = wrapSvgText(detail.control, 27).slice(0, 2)
  return (
    <g className="edge-annotation is-draggable" data-node="true" onPointerDown={onPointerDown}>
      <line x1={position.anchorX} y1={position.anchorY} x2={position.x} y2={position.y} className="edge-annotation-leader" />
      <rect x={position.x - 83} y={position.y - 32} width="166" height="64" rx="9" className="edge-annotation-box" />
      {visibleParts.input && <>
        <circle cx={position.x - 70} cy={position.y - 18} r="3.5" fill={color} />
        <text x={position.x - 61} y={position.y - 15} className="edge-input">ENTRA  {shortenSvgText(detail.input)}</text>
      </>}
      {visibleParts.output && <text x={position.x - 70} y={position.y + 1} className="edge-output">SAI  →  {shortenSvgText(detail.output)}</text>}
      {visibleParts.control && <>
        <text x={position.x - 70} y={position.y + 17} className="edge-control-label">REG</text>
        <text x={position.x - 48} y={position.y + 17} className="edge-control">
          {controlLines.map((line, lineIndex) => <tspan key={`${line}-${lineIndex}`} x={position.x - 48} dy={lineIndex === 0 ? 0 : 10}>{line}</tspan>)}
        </text>
      </>}
    </g>
  )
}

function wrapSvgText(text, maxChars) {
  return String(text)
    .split('\n')
    .flatMap((paragraph) => {
      const words = paragraph.split(' ')
      const lines = []
      let current = ''
      words.forEach((word) => {
        const candidate = current ? `${current} ${word}` : word
        if (candidate.length > maxChars && current) {
          lines.push(current)
          current = word
        } else {
          current = candidate
        }
      })
      if (current) lines.push(current)
      return lines
    })
}

function SvgDetailText({ text, x, y, width = 30 }) {
  return (
    <text x={x} y={y} className="svg-detail-value">
      {wrapSvgText(text, width).slice(0, 4).map((line, index) => (
        <tspan key={`${line}-${index}`} x={x} dy={index === 0 ? 0 : 15}>{line}</tspan>
      ))}
    </text>
  )
}

export default function PathwayDiagram({ pathway }) {
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 })
  const [selected, setSelected] = useState(0)
  const [showEdgeDetails, setShowEdgeDetails] = useState(true)
  const [visibleParts, setVisibleParts] = useState({ input: true, output: true, control: true })
  const [positions, setPositions] = useState(() => getPositions(pathway.nodes.length, pathway.kind))
  const [annotationPositions, setAnnotationPositions] = useState({})
  const svgRef = useRef(null)
  const drag = useRef(null)
  const annotations = getEdgeDetails(pathway.slug)
  const markerId = `arrow-${pathway.slug}`

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return undefined

    const handleWheel = (event) => {
      event.preventDefault()
      const delta = event.deltaY > 0 ? -0.1 : 0.1
      setView((current) => ({ ...current, scale: Math.min(2.4, Math.max(0.65, current.scale + delta)) }))
    }

    svg.addEventListener('wheel', handleWheel, { passive: false })
    return () => svg.removeEventListener('wheel', handleWheel)
  }, [])

  const updateScale = (delta) => setView((current) => ({ ...current, scale: Math.min(2.4, Math.max(0.65, current.scale + delta)) }))
  const reset = () => {
    setView({ x: 0, y: 0, scale: 1 })
    setPositions(getPositions(pathway.nodes.length, pathway.kind))
    setAnnotationPositions({})
  }
  const togglePart = (part) => setVisibleParts((current) => ({ ...current, [part]: !current[part] }))

  const getPointerPosition = (event, local = true) => {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const point = svg.createSVGPoint()
    point.x = event.clientX
    point.y = event.clientY
    const matrix = svg.getScreenCTM()
    const rootPoint = matrix ? point.matrixTransform(matrix.inverse()) : point
    if (!local) return rootPoint
    return { x: (rootPoint.x - view.x) / view.scale, y: (rootPoint.y - view.y) / view.scale }
  }

  const startBlockDrag = (event, type, index, position) => {
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = getPointerPosition(event)
    drag.current = { mode: type, index, offsetX: point.x - position.x, offsetY: point.y - position.y }
  }

  const onPointerDown = (event) => {
    if (event.target.closest?.('[data-node]')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = getPointerPosition(event, false)
    drag.current = { mode: 'pan', x: point.x, y: point.y, originX: view.x, originY: view.y }
  }
  const onPointerMove = (event) => {
    const currentDrag = drag.current
    if (!currentDrag) return
    event.preventDefault()
    if (currentDrag.mode === 'pan') {
      const point = getPointerPosition(event, false)
      setView((current) => ({ ...current, x: currentDrag.originX + point.x - currentDrag.x, y: currentDrag.originY + point.y - currentDrag.y }))
      return
    }

    const point = getPointerPosition(event)
    const x = Math.max(95, Math.min(WIDTH - 95, point.x - currentDrag.offsetX))
    const y = Math.max(45, Math.min(DETAIL_Y - 45, point.y - currentDrag.offsetY))
    if (currentDrag.mode === 'node') {
      setPositions((current) => current.map((position, index) => index === currentDrag.index ? { x, y } : position))
    } else {
      setAnnotationPositions((current) => ({ ...current, [currentDrag.index]: { x, y } }))
    }
  }
  const onPointerUp = () => { drag.current = null }

  const edges = pathway.nodes.map((_, index) => {
    const next = index + 1
    if (next >= pathway.nodes.length && pathway.kind !== 'cycle') return null
    return edgePoints(positions[index], positions[next % pathway.nodes.length])
  }).filter(Boolean)

  const active = pathway.nodes[selected] ?? pathway.nodes[0]

  return (
    <div className="diagram-shell">
      <div className="diagram-toolbar" aria-label="Controles do diagrama">
        <button onClick={() => updateScale(0.15)} aria-label="Ampliar"><Plus size={18} /></button>
        <button onClick={() => updateScale(-0.15)} aria-label="Reduzir"><Minus size={18} /></button>
        <button onClick={reset} aria-label="Restaurar layout e visualização"><RotateCcw size={17} /></button>
        <button className="detail-toggle" onClick={() => setShowEdgeDetails((current) => !current)} aria-pressed={showEdgeDetails}>
          {showEdgeDetails ? 'Ocultar cartões' : 'Mostrar cartões'}
        </button>
        <div className="part-toggles" aria-label="Partes visíveis dos cartões">
          <button onClick={() => togglePart('input')} aria-pressed={visibleParts.input}>ENTRA</button>
          <button onClick={() => togglePart('output')} aria-pressed={visibleParts.output}>SAI</button>
          <button onClick={() => togglePart('control')} aria-pressed={visibleParts.control}>REG</button>
        </div>
        <span>{Math.round(view.scale * 100)}%</span>
        <span className="diagram-hint"><Maximize2 size={14} /> arraste blocos ou o fundo</span>
      </div>
      <div className="diagram-viewport">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={`Mapa interativo: ${pathway.title}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ touchAction: 'none' }}
        >
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill={pathway.color} />
            </marker>
            <filter id={`glow-${pathway.slug}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g transform={`translate(${view.x} ${view.y}) scale(${view.scale})`} style={{ transformOrigin: 'center' }}>
            {pathway.kind === 'cycle' && <circle cx={WIDTH / 2} cy={MAP_CENTER_Y} r="108" className="cycle-core" />}
            {pathway.kind === 'cycle' && (
              <text x={WIDTH / 2} y={MAP_CENTER_Y - 8} textAnchor="middle" className="cycle-label">
                <tspan x={WIDTH / 2}>CICLO</tspan><tspan x={WIDTH / 2} dy="26">CONTÍNUO</tspan>
              </text>
            )}
            {edges.map((edge, index) => (
              <g key={`edge-${index}`}>
                <line {...edge} className="path-edge-back" />
                <line {...edge} className="path-edge" style={{ stroke: pathway.color }} markerEnd={`url(#${markerId})`} />
                <circle cx={(edge.x1 + edge.x2) / 2} cy={(edge.y1 + edge.y2) / 2} r="4" fill={pathway.color} className="flow-dot" />
              </g>
            ))}
            {showEdgeDetails && edges.map((edge, index) => {
              const automaticPosition = edgeAnnotationPosition(edge, index, pathway.kind)
              const position = { ...automaticPosition, ...(annotationPositions[index] ?? {}) }
              return (
                <EdgeAnnotation
                  key={`annotation-${index}`}
                  detail={annotations[index]}
                  position={position}
                  color={pathway.color}
                  visibleParts={visibleParts}
                  onPointerDown={(event) => startBlockDrag(event, 'annotation', index, position)}
                />
              )
            })}
            {pathway.nodes.map((node, index) => {
              const position = positions[index]
              const isActive = selected === index
              return (
                <g
                  key={node.name}
                  data-node="true"
                  className={`diagram-node ${isActive ? 'is-active' : ''}`}
                  transform={`translate(${position.x - NODE_W / 2} ${position.y - NODE_H / 2})`}
                  onPointerDown={(event) => startBlockDrag(event, 'node', index, position)}
                  onClick={() => setSelected(index)}
                  role="button"
                  tabIndex="0"
                  onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && setSelected(index)}
                >
                  {isActive && <rect x="-5" y="-5" width={NODE_W + 10} height={NODE_H + 10} rx="21" fill="none" stroke={pathway.color} opacity=".55" filter={`url(#glow-${pathway.slug})`} />}
                  <rect width={NODE_W} height={NODE_H} rx="16" className="node-box" />
                  <rect width="5" height={NODE_H} rx="3" fill={pathway.color} />
                  {node.key && <circle cx={NODE_W - 16} cy="16" r="5" fill={pathway.color} />}
                  <text x="17" y="30" className="node-title">{node.name.length > 24 ? `${node.name.slice(0, 23)}…` : node.name}</text>
                  <text x="17" y="52" className="node-formula">{node.formula}</text>
                  <text x="17" y="72" className="node-enzyme">{node.enzyme.length > 28 ? `${node.enzyme.slice(0, 27)}…` : node.enzyme}</text>
                </g>
              )
            })}
            <g className="svg-detail-panel" data-node="true">
              <rect x="40" y={DETAIL_Y} width="1200" height="108" rx="18" className="svg-detail-box" />
              <rect x="40" y={DETAIL_Y} width="7" height="108" rx="4" fill={pathway.color} />
              <line x1="230" y1={DETAIL_Y + 17} x2="230" y2={DETAIL_Y + 91} className="svg-detail-divider" />
              <line x1="500" y1={DETAIL_Y + 17} x2="500" y2={DETAIL_Y + 91} className="svg-detail-divider" />
              <line x1="850" y1={DETAIL_Y + 17} x2="850" y2={DETAIL_Y + 91} className="svg-detail-divider" />
              <text x="62" y={DETAIL_Y + 25} className="svg-detail-label">ETAPA {String(selected + 1).padStart(2, '0')}</text>
              <SvgDetailText text={`${active.name} · ${active.formula}`} x={62} y={DETAIL_Y + 49} width={22} />
              <text x="252" y={DETAIL_Y + 25} className="svg-detail-label">ENZIMA</text>
              <SvgDetailText text={`${active.enzyme}${active.compartment ? ` · ${active.compartment}` : ''}`} x={252} y={DETAIL_Y + 49} width={32} />
              <text x="522" y={DETAIL_Y + 25} className="svg-detail-label">REAÇÃO</text>
              <SvgDetailText text={active.reaction} x={522} y={DETAIL_Y + 49} width={44} />
              <text x="872" y={DETAIL_Y + 25} className="svg-detail-label">REGULAÇÃO E CONTEXTO</text>
              <SvgDetailText text={active.regulation} x={872} y={DETAIL_Y + 49} width={48} />
            </g>
          </g>
        </svg>
      </div>
      <div className="diagram-detail" style={{ '--accent': pathway.color }}>
        <div className="detail-step">ETAPA {String(selected + 1).padStart(2, '0')}</div>
        <div><h3>{active.name}</h3><p className="detail-enzyme">{active.enzyme}</p></div>
        <div><span>Reação</span><p>{active.reaction}</p></div>
        <div><span>Regulação e contexto</span><p>{active.regulation}</p></div>
        {active.compartment && <div><span>Compartimento</span><p>{active.compartment}</p></div>}
      </div>
    </div>
  )
}
