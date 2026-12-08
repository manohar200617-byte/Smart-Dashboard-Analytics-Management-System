import { useState } from 'react'
import { FileText, Download, Eye, Calendar, Sparkles, X, CheckCircle2 } from 'lucide-react'
import { REPORTS_LIST } from '../../data/dashboardData'
import { downloadFile } from '../../utils/theme'

export default function ReportsView({ theme, onNotifyToast }) {
  const [reports, setReports] = useState(REPORTS_LIST)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [previewReport, setPreviewReport] = useState(null)

  const categories = ['All', 'Financial', 'Growth', 'Operations', 'Executive']
  const visibleReports =
    categoryFilter === 'All'
      ? reports
      : reports.filter((r) => r.category === categoryFilter)

  const handleDownload = (report, format = 'csv') => {
    if (format === 'json') {
      downloadFile(
        `${report.id.toLowerCase()}.json`,
        JSON.stringify(report, null, 2),
        'application/json;charset=utf-8;'
      )
      onNotifyToast(`Downloaded ${report.title} (JSON)`)
      return
    }
    const headers = ['Report ID', 'Title', 'Category', 'Updated', 'Metric', 'Value']
    const rows = report.highlights.map((h) => [
      report.id,
      `"${report.title}"`,
      report.category,
      `"${report.updatedAt}"`,
      `"${h.label}"`,
      `"${h.value}"`,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    downloadFile(`${report.id.toLowerCase()}.csv`, csv)
    onNotifyToast(`Downloaded ${report.title} (CSV)`)
  }

  const handleGenerateCustom = () => {
    const newId = `RPT-2026-${13 + reports.length}`
    const newReport = {
      id: newId,
      title: 'Live Snapshot Performance Export',
      category: 'Executive',
      updatedAt: 'Just now',
      size: '1.1 MB',
      format: 'CSV / JSON',
      status: 'Ready',
      summary: 'Freshly compiled snapshot of KPIs, active users, and weekly order throughput.',
      highlights: [
        { label: 'Revenue (30D)', value: '$94,280' },
        { label: 'Total Users', value: '48,392' },
        { label: 'Growth Rate', value: '+26.4%' },
      ],
    }
    setReports((prev) => [newReport, ...prev])
    onNotifyToast(`Generated ${newId} successfully`)
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/80 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                categoryFilter === cat
                  ? theme.activeNav
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleGenerateCustom}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition ${theme.button}`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Generate Snapshot Report
        </button>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleReports.map((report, idx) => (
          <div
            key={report.id}
            style={{ animationDelay: `${idx * 60}ms` }}
            className="animate-fade-slide-up flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900 dark:hover:border-slate-700"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${theme.badge}`}>
                      {report.category}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold text-slate-900 dark:text-white">
                      {report.title}
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" /> {report.status}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {report.summary}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
                {report.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-[10px] font-medium text-slate-400">{h.label}</p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <Calendar className="h-3.5 w-3.5" />
                {report.updatedAt} &bull; {report.size}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewReport(report)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(report, 'csv')}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-xs transition ${theme.button}`}
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setPreviewReport(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {previewReport.id} &bull; {previewReport.category}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {previewReport.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewReport(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-4 space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">{previewReport.summary}</p>
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                {previewReport.highlights.map((h) => (
                  <div key={h.label} className="flex items-center justify-between px-4 py-2.5 text-sm">
                    <span className="text-slate-500 dark:text-slate-400">{h.label}</span>
                    <span className="font-bold text-slate-900 tabular-nums dark:text-white">
                      {h.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleDownload(previewReport, 'json')}
                className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Download JSON
              </button>
              <button
                type="button"
                onClick={() => handleDownload(previewReport, 'csv')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition ${theme.button}`}
              >
                Download CSV
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
