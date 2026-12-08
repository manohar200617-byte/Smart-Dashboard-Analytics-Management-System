import { Users, DollarSign, ShoppingBag, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'

const CARD_META = {
  users: {
    icon: Users,
    iconBg: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
    sparkColor: '#6366f1',
  },
  revenue: {
    icon: DollarSign,
    iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    sparkColor: '#10b981',
  },
  orders: {
    icon: ShoppingBag,
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
    sparkColor: '#0ea5e9',
  },
  growth: {
    icon: TrendingUp,
    iconBg: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
    sparkColor: '#8b5cf6',
  },
}

function MiniSparkline({ points, color, id }) {
  const width = 92
  const height = 36
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * (width - 4) + 2
    const y = height - ((val - min) / range) * (height - 8) - 4
    return { x, y }
  })

  const pathD = coords.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x},${pt.y}`
    const prev = coords[idx - 1]
    const cx = (prev.x + pt.x) / 2
    return `${acc} C ${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`
  }, '')

  const areaD = `${pathD} L ${coords[coords.length - 1].x},${height} L ${coords[0].x},${height} Z`
  const gradId = `spark-${id}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <circle
        cx={coords[coords.length - 1].x}
        cy={coords[coords.length - 1].y}
        r="3"
        fill={color}
      />
    </svg>
  )
}

export default function KpiCard({ item, index = 0 }) {
  const meta = CARD_META[item.id] || CARD_META.users
  const Icon = meta.icon

  return (
    <div
      style={{ animationDelay: `${index * 60}ms` }}
      className="animate-fade-slide-up group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300/90 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.iconBg}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.title}</p>
            <h3 className="font-display mt-0.5 text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-white">
              {item.value}
            </h3>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
            item.positive
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
              : 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400'
          }`}
        >
          {item.positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {item.delta}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <p className="text-xs text-slate-400 dark:text-slate-500">{item.subtitle}</p>
        <MiniSparkline points={item.sparkline} color={meta.sparkColor} id={item.id} />
      </div>
    </div>
  )
}
