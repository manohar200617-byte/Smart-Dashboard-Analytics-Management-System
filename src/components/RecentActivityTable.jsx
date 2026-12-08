import { useMemo, useState } from 'react'
import {
  Search,
  Download,
  ArrowUpDown,
  Eye,
  X,
  CreditCard,
  MapPin,
  Calendar,
  Tag,
} from 'lucide-react'
import { downloadFile } from '../utils/theme'

const STATUS_STYLES = {
  Completed: {
    pill: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  Processing: {
    pill: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
  Pending: {
    pill: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  Failed: {
    pill: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
    dot: 'bg-rose-500',
  },
}

export default function RecentActivityTable({
  activities,
  globalSearch = '',
  theme,
  onNotifyToast,
}) {
  const [statusFilter, setStatusFilter] = useState('All')
  const [localSearch, setLocalSearch] = useState('')
  const [sortBy, setSortBy] = useState({ key: 'id', dir: 'desc' })
  const [selectedActivity, setSelectedActivity] = useState(null)

  const combinedQuery = (localSearch || globalSearch).trim().toLowerCase()

  const filtered = useMemo(() => {
    const list = activities.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter
      const matchesSearch =
        !combinedQuery ||
        item.customer.toLowerCase().includes(combinedQuery) ||
        item.email.toLowerCase().includes(combinedQuery) ||
        item.id.toLowerCase().includes(combinedQuery) ||
        item.plan.toLowerCase().includes(combinedQuery)
      return matchesStatus && matchesSearch
    })

    return [...list].sort((a, b) => {
      let valA = a[sortBy.key]
      let valB = b[sortBy.key]
      if (typeof valA === 'string') valA = valA.toLowerCase()
      if (typeof valB === 'string') valB = valB.toLowerCase()
      if (valA < valB) return sortBy.dir === 'asc' ? -1 : 1
      if (valA > valB) return sortBy.dir === 'asc' ? 1 : -1
      return 0
    })
  }, [activities, statusFilter, combinedQuery, sortBy])

  const handleSort = (key) => {
    setSortBy((prev) => ({
      key,
      dir: prev.key === key && prev.dir === 'asc' ? 'desc' : 'asc',
    }))
  }

  const handleExportCsv = () => {
    const headers = ['Order ID', 'Customer', 'Email', 'Plan', 'Category', 'Date', 'Amount', 'Status']
    const rows = filtered.map((r) => [
      r.id,
      `"${r.customer}"`,
      r.email,
      `"${r.plan}"`,
      r.category,
      `"${r.date}"`,
      r.amount.toFixed(2),
      r.status,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    downloadFile('pulseboard-recent-activity.csv', csv)
    onNotifyToast(`Exported ${filtered.length} activity rows to CSV`)
  }

  return (
    <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Recent Activity
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Latest orders, renewals, and account upgrades ({filtered.length} shown)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 sm:w-52 sm:flex-initial">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filter activity..."
              className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-700 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${theme.ring}`}
            />
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 px-5 py-2.5 dark:border-slate-800">
        {['All', 'Completed', 'Processing', 'Pending', 'Failed'].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`shrink-0 rounded-lg px-3 py-1 text-xs font-medium transition ${
              statusFilter === status
                ? theme.activeNav
                : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:text-slate-500">
              <th className="px-5 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('customer')}
                  className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Customer
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">Plan &amp; ID</th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('date')}
                  className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Timestamp
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('amount')}
                  className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Amount
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => handleSort('status')}
                  className="inline-flex items-center gap-1 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Status
                  <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-5 py-3 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-400">
                  No matching activity records found.
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const st = STATUS_STYLES[item.status] || STATUS_STYLES.Pending
                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedActivity(item)}
                    className="cursor-pointer transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${item.avatarColor}`}
                        >
                          {item.avatar}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {item.customer}
                          </p>
                          <p className="truncate text-xs text-slate-400">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {item.plan}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {item.id} &bull; {item.category}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        {item.date}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.time}</p>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900 tabular-nums dark:text-white">
                      ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.pill}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedActivity(item)
                        }}
                        aria-label={`View details for ${item.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Transaction Details
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {selectedActivity.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white ${selectedActivity.avatarColor}`}
                  >
                    {selectedActivity.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {selectedActivity.customer}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedActivity.email}
                    </p>
                  </div>
                </div>
                <span className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  ${selectedActivity.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                  <p className="flex items-center gap-1.5 text-slate-400">
                    <Tag className="h-3.5 w-3.5" /> Plan
                  </p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {selectedActivity.plan}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                  <p className="flex items-center gap-1.5 text-slate-400">
                    <CreditCard className="h-3.5 w-3.5" /> Payment
                  </p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {selectedActivity.paymentMethod}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                  <p className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="h-3.5 w-3.5" /> Date
                  </p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {selectedActivity.date} ({selectedActivity.time})
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                  <p className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" /> Location
                  </p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {selectedActivity.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3 dark:border-slate-800 dark:bg-slate-800/40">
              <button
                type="button"
                onClick={() => {
                  onNotifyToast(`Receipt sent to ${selectedActivity.email}`)
                  setSelectedActivity(null)
                }}
                className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition ${theme.button}`}
              >
                Send Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
