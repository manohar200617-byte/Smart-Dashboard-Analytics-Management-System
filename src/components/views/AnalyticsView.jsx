import { Globe, Monitor, Smartphone, Tablet, Filter, Zap } from 'lucide-react'
import { FUNNEL_STEPS, GEO_BREAKDOWN, TRAFFIC_CHANNELS } from '../../data/dashboardData'
import { TrafficDonutChart } from '../Charts'

const DEVICE_METRICS = [
  { name: 'Desktop Web', share: 62, sessions: '77,376', bounce: '28.4%', icon: Monitor },
  { name: 'Mobile App & Web', share: 29, sessions: '36,192', bounce: '36.1%', icon: Smartphone },
  { name: 'Tablet', share: 9, sessions: '11,232', bounce: '31.7%', icon: Tablet },
]

export default function AnalyticsView({ theme }) {
  return (
    <div className="space-y-6">
      {/* Top Analytics Highlights */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Conversion Rate', value: '3.08%', change: '+0.42%', caption: 'Visit to paid' },
          { label: 'Avg. Session Duration', value: '5m 42s', change: '+18.5%', caption: 'Engaged active users' },
          { label: 'Day-30 Retention', value: '68.5%', change: '+4.3%', caption: 'Paid workspace cohorts' },
          { label: 'Bounce Rate', value: '30.9%', change: '-2.6%', caption: 'Lower is healthier' },
        ].map((stat, idx) => (
          <div
            key={stat.label}
            style={{ animationDelay: `${idx * 60}ms` }}
            className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800/80 dark:bg-slate-900"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stat.label}</p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                {stat.value}
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                {stat.change}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">{stat.caption}</p>
          </div>
        ))}
      </div>

      {/* Funnel + Traffic Donut */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800/80 dark:bg-slate-900">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400">
                <Filter className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Conversion Funnel
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  End-to-end user activation pipeline
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              <Zap className="h-3.5 w-3.5" /> +1.2% MoM
            </span>
          </div>

          <div className="space-y-4">
            {FUNNEL_STEPS.map((step, i) => (
              <div key={step.stage} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {i + 1}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {step.stage}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="text-slate-400">Drop: {step.dropoff}</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {step.count.toLocaleString()} ({step.rate}%)
                    </span>
                  </div>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${Math.max(step.rate, 4)}%`,
                      backgroundColor: theme.stroke,
                      opacity: 1 - i * 0.12,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <TrafficDonutChart channels={TRAFFIC_CHANNELS} />
        </div>
      </div>

      {/* Geography & Device Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-7 dark:border-slate-800/80 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
              <Globe className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Top Regions by Revenue
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Active users &amp; regional contribution
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {GEO_BREAKDOWN.map((geo) => (
              <div key={geo.country} className="flex items-center justify-between gap-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-lg">{geo.flag}</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {geo.country}
                    </p>
                    <p className="text-xs text-slate-400">{geo.users} users</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden w-28 sm:block">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${geo.share * 2}%`, backgroundColor: theme.stroke }}
                      />
                    </div>
                  </div>
                  <span className="w-16 text-right text-xs font-bold text-slate-900 tabular-nums dark:text-white">
                    {geo.revenue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800/80 dark:bg-slate-900">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Device Breakdown
          </h2>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            Sessions &amp; bounce quality across platforms
          </p>
          <div className="space-y-4">
            {DEVICE_METRICS.map((dev) => {
              const Icon = dev.icon
              return (
                <div
                  key={dev.name}
                  className="rounded-xl border border-slate-100 p-3.5 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {dev.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {dev.sessions} sessions &bull; Bounce {dev.bounce}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-base font-bold text-slate-900 tabular-nums dark:text-white">
                      {dev.share}%
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${dev.share}%`, backgroundColor: theme.stroke }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
