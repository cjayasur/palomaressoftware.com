import { motion } from 'framer-motion'

// Agent network: nodes + edges that pulse, over a dusk sun. Pure SVG + framer-motion.
const NODES = [
  { x: 96, y: 250, label: 'planner' },
  { x: 210, y: 180, label: 'router' },
  { x: 330, y: 238, label: 'MCP tools' },
  { x: 430, y: 160, label: 'memory' },
  { x: 250, y: 310, label: 'gateway' },
  { x: 300, y: 104, label: 'A2A' },
]
const EDGES = [
  [0, 1], [1, 2], [2, 3], [1, 5], [5, 3], [0, 4], [4, 2], [4, 1],
]

export default function Constellation() {
  return (
    <div className="art-wrap">
      <svg className="constellation" viewBox="0 0 520 420" role="img"
        aria-label="A network of connected AI agents glowing above the East Bay hills at dusk">
        <defs>
          <radialGradient id="sun" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#cdeef2" stopOpacity="0.85" />
            <stop offset="1" stopColor="#35b7c4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="node" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#7fdbe4" />
          </linearGradient>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#15293f" />
            <stop offset="1" stopColor="#133a39" />
          </linearGradient>
        </defs>

        {/* sky + sun */}
        <rect x="0" y="0" width="520" height="360" fill="url(#sky)" opacity="0.55" rx="18" />
        <motion.circle cx="360" cy="250" r="140" fill="url(#sun)"
          animate={{ opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />

        {/* edges */}
        <g stroke="#7fdbe4" strokeWidth="1.6" fill="none">
          {EDGES.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
              strokeOpacity={0.35}
              animate={{ strokeOpacity: [0.15, 0.6, 0.15] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
            />
          ))}
        </g>

        {/* traveling packets along a couple of edges */}
        {[[0, 1], [2, 3], [4, 2]].map(([a, b], i) => (
          <motion.circle key={`p${i}`} r="3.2" fill="#ffffff"
            animate={{ cx: [NODES[a].x, NODES[b].x], cy: [NODES[a].y, NODES[b].y] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.8, ease: 'easeInOut' }} />
        ))}

        {/* nodes */}
        {NODES.map((n, i) => (
          <g key={n.label}>
            <motion.circle cx={n.x} cy={n.y} r="11" fill="url(#node)" stroke="#1d3b5c" strokeWidth="2.5"
              animate={{ scale: [1, 1.14, 1] }}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }} />
            <text x={n.x} y={n.y - 18} textAnchor="middle"
              fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#eef1ec">
              {n.label}
            </text>
          </g>
        ))}

        {/* hills */}
        <path d="M0 300 C120 265 260 288 400 300 C470 306 500 296 520 300 V360 H0Z" fill="#2f8f88" opacity="0.85" />
        <path d="M0 322 C150 300 300 322 430 318 C480 316 505 320 520 318 V360 H0Z" fill="#276b65" />
        <path d="M0 342 C170 328 360 352 520 338 V360 H0Z" fill="#1c332e" />
      </svg>
    </div>
  )
}
