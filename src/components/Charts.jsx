import { useState } from 'react'
import { TrendingUp, PieChart, BarChart2 } from 'lucide-react'

function formatCurrencyCompact(value) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `$${Math.round(value / 1000)}k`
  return `$${value}`
}

function buildSmoothPath(points) {
  if (!points.length) return ''
  return points.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x},${pt.y}`
    const prev = points[idx - 1]
    const cx = (prev.x + pt.x) / 2
    return `${acc} C ${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`
  }, '')
}

export function RevenueAreaChart({ data, timeframeLabel, theme }) {
  const [hoverIndex, setHoverIndex] = useState(null)
  const [showTarget, setShowTarget] = useState(true)

  const width = 680
  const height = 270
  const padLeft = 52
  const padRight = 20
  const padTop = 22
  const padBottom = 34
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const allValues = data.flatMap((d) => (showTarget ? [d.revenue, d.target] : [d.revenue]))
  const rawMax = Math.max(...allValues, 1000)
  const maxVal = Math.ceil((rawMax * 1.12) / 1000) * 1000
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(maxVal * t))

  const getCoord = (idx, val) => {
    const x =
      data.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (data.length - 1)) * plotW
    const y = padTop + plotH - (val / maxVal) * plotH
    return { x, y }
  }

  const revenuePts = data.map((d, idx) => getCoord(idx, d.revenue))
  const targetPts = data.map((d, idx) => getCoord(idx, d.target))

  const revenuePath = buildSmoothPath(revenuePts)
  const targetPath = buildSmoothPath(targetPts)
  const areaPath =
    revenuePts.length > 0
      ? `${revenuePath} L ${revenuePts[revenuePts.length - 1].x},${padTop + plotH} L ${revenuePts[0].x},${padTop + plotH} Z`
      : ''

  const activePoint = hoverIndex !== null ? data[hoverIndex] : null
  const activeCoord = hoverIndex !== null ? revenuePts[hoverIndex] : null

  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0)
  const totalTarget = data.reduce((sum, d) => sum + d.target, 0)
  const vsTargetPct = (((totalRevenue - totalTarget) / (totalTarget || 1)) * 100).toFixed(1)

  return (
    <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
              <TrendingUp className="h-4 w-4" />
            </span>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Revenue &amp; Growth Trajectory
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {timeframeLabel} performance &bull;{' '}
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              +{vsTargetPct}% above target
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: theme.stroke }} />
            Actual Revenue
          </span>
          <button
            type="button"
            onClick={() => setShowTarget((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              showTarget
                ? 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                : 'border-slate-200 bg-slate-50 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            Target
          </button>
        </div>
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-64 w-full overflow-visible select-none"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            <linearGradient id="revAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.stroke} stopOpacity="0.28" />
              <stop offset="100%" stopColor={theme.stroke} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines + Y-axis labels */}
          {yTicks.map((val, idx) => {
            const y = padTop + plotH - (val / maxVal) * plotH
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200/80 dark:text-slate-800"
                  strokeDasharray="4 4"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[11px] tabular-nums dark:fill-slate-500"
                >
                  {formatCurrencyCompact(val)}
                </text>
              </g>
            )
          })}

          {/* Area & Line */}
          <path d={areaPath} fill="url(#revAreaGrad)" />
          {showTarget && (
            <path
              d={targetPath}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
          )}
          <path
            d={revenuePath}
            fill="none"
            stroke={theme.stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Hover Crosshair */}
          {activeCoord && (
            <line
              x1={activeCoord.x}
              y1={padTop}
              x2={activeCoord.x}
              y2={padTop + plotH}
              stroke={theme.stroke}
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}

          {/* Data Points & Invisible Hit Columns */}
          {data.map((d, idx) => {
            const pt = revenuePts[idx]
            const isHovered = hoverIndex === idx
            const colW = plotW / Math.max(data.length - 1, 1)
            return (
              <g key={d.label}>
                <text
                  x={pt.x}
                  y={height - 8}
                  textAnchor="middle"
                  className={`text-[11px] font-medium transition-colors ${
                    isHovered
                      ? 'fill-slate-900 dark:fill-white font-semibold'
                      : 'fill-slate-400 dark:fill-slate-500'
                  }`}
                >
                  {d.label}
                </text>

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 3.5}
                  fill={isHovered ? '#ffffff' : theme.stroke}
                  stroke={theme.stroke}
                  strokeWidth={isHovered ? 3 : 0}
                  className="transition-all duration-150"
                />

                <rect
                  x={pt.x - colW / 2}
                  y={padTop}
                  width={colW}
                  height={plotH + 20}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(idx)}
                  onFocus={() => setHoverIndex(idx)}
                />
              </g>
            )
          })}
        </svg>

        {/* Floating Tooltip */}
        {activePoint && activeCoord && (
          <div
            style={{
              left: `${Math.min(Math.max((activeCoord.x / width) * 100, 14), 82)}%`,
              top: '12px',
            }}
            className="pointer-events-none absolute -translate-x-1/2 rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-xs dark:border-slate-700 dark:bg-slate-800/95"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {activePoint.label}
            </p>
            <div className="mt-1 space-y-0.5 text-xs tabular-nums">
              <p className="flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white">
                <span>Revenue:</span>
                <span>${activePoint.revenue.toLocaleString()}</span>
              </p>
              {showTarget && (
                <p className="flex items-center justify-between gap-4 text-slate-500 dark:text-slate-400">
                  <span>Target:</span>
                  <span>${activePoint.target.toLocaleString()}</span>
                </p>
              )}
              <p className="flex items-center justify-between gap-4 text-emerald-600 dark:text-emerald-400">
                <span>Orders:</span>
                <span>{activePoint.orders.toLocaleString()}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function TrafficDonutChart({ channels }) {
  const [selectedId, setSelectedId] = useState(channels[0]?.id || null)

  const size = 188
  const strokeWidth = 22
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  let cumulativePercent = 0
  const segments = channels.map((ch) => {
    const startPercent = cumulativePercent
    cumulativePercent += ch.value
    return {
      ...ch,
      dashArray: `${(ch.value / 100) * circumference} ${circumference}`,
      dashOffset: -((startPercent / 100) * circumference),
    }
  })

  const activeChannel = channels.find((c) => c.id === selectedId) || channels[0]

  return (
    <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
            <PieChart className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Traffic Channels
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Click a slice to inspect</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
        <div className="relative flex shrink-0 items-center justify-center">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-100 dark:text-slate-800"
            />
            {segments.map((seg) => {
              const isSelected = seg.id === activeChannel.id
              return (
                <circle
                  key={seg.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isSelected ? strokeWidth + 4 : strokeWidth}
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  onMouseEnter={() => setSelectedId(seg.id)}
                  onClick={() => setSelectedId(seg.id)}
                  className="cursor-pointer transition-all duration-300"
                  style={{ opacity: isSelected ? 1 : 0.78 }}
                />
              )
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
              {activeChannel.value}%
            </span>
            <span className="max-w-[96px] truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {activeChannel.name}
            </span>
            <span className="mt-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {activeChannel.growth}
            </span>
          </div>
        </div>

        <div className="w-full flex-1 space-y-2.5">
          {channels.map((ch) => {
            const isSelected = ch.id === activeChannel.id
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                onMouseEnter={() => setSelectedId(ch.id)}
                className={`w-full rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? 'border-slate-300 bg-slate-50/90 dark:border-slate-700 dark:bg-slate-800/80'
                    : 'border-transparent hover:bg-slate-50/60 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ch.color }} />
                    {ch.name}
                  </span>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-white">
                    {ch.visitors} ({ch.value}%)
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${ch.value}%`, backgroundColor: ch.color }}
                  />
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function OrdersBarChart({ data, theme }) {
  const [hoveredDay, setHoveredDay] = useState(null)
  const maxVal = Math.max(...data.map((d) => d.completed + d.pending), 100)

  return (
    <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
            <BarChart2 className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Weekly Order Fulfillment
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Completed vs. pending daily breakdown
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: theme.stroke }} />
            Completed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
            Pending
          </span>
        </div>
      </div>

      <div className="mt-6 flex h-44 items-end justify-between gap-2 sm:gap-4 px-1">
        {data.map((item) => {
          const total = item.completed + item.pending
          const completedPct = Math.round((item.completed / maxVal) * 100)
          const pendingPct = Math.round((item.pending / maxVal) * 100)
          const isHovered = hoveredDay === item.day

          return (
            <div
              key={item.day}
              onMouseEnter={() => setHoveredDay(item.day)}
              onMouseLeave={() => setHoveredDay(null)}
              className="group relative flex flex-1 flex-col items-center"
            >
              {isHovered && (
                <div className="animate-scale-in absolute -top-12 z-10 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium shadow-md dark:border-slate-700 dark:bg-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-white">{total} orders</span>{' '}
                  <span className="text-slate-400">({item.pending} pending)</span>
                </div>
              )}

              <div className="flex h-36 w-full max-w-[38px] flex-col justify-end gap-1 rounded-xl bg-slate-100/70 p-1 dark:bg-slate-800/60">
                <div
                  className="w-full rounded-md bg-amber-400 transition-all duration-300"
                  style={{ height: `${Math.max(pendingPct, 6)}%` }}
                />
                <div
                  className="w-full rounded-md transition-all duration-300 group-hover:brightness-110"
                  style={{
                    height: `${Math.max(completedPct, 12)}%`,
                    backgroundColor: theme.stroke,
                  }}
                />
              </div>
              <span
                className={`mt-2 text-xs font-medium ${
                  isHovered
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {item.day}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
