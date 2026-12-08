export const ACCENT_THEMES = {
  indigo: {
    name: 'Indigo',
    swatch: 'bg-indigo-500',
    activeNav: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400',
    activeIndicator: 'bg-indigo-600 dark:bg-indigo-400',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25',
    badge: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
    ring: 'focus:ring-indigo-500/25 focus:border-indigo-500',
    stroke: '#6366f1',
    gradientStart: 'rgba(99, 102, 241, 0.28)',
    gradientEnd: 'rgba(99, 102, 241, 0.0)',
  },
  violet: {
    name: 'Violet',
    swatch: 'bg-violet-500',
    activeNav: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
    activeIndicator: 'bg-violet-600 dark:bg-violet-400',
    button: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-500/25',
    badge: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300',
    ring: 'focus:ring-violet-500/25 focus:border-violet-500',
    stroke: '#8b5cf6',
    gradientStart: 'rgba(139, 92, 246, 0.28)',
    gradientEnd: 'rgba(139, 92, 246, 0.0)',
  },
  emerald: {
    name: 'Emerald',
    swatch: 'bg-emerald-500',
    activeNav: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    activeIndicator: 'bg-emerald-600 dark:bg-emerald-400',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/25',
    badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    ring: 'focus:ring-emerald-500/25 focus:border-emerald-500',
    stroke: '#10b981',
    gradientStart: 'rgba(16, 185, 129, 0.28)',
    gradientEnd: 'rgba(16, 185, 129, 0.0)',
  },
  sky: {
    name: 'Sky',
    swatch: 'bg-sky-500',
    activeNav: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
    activeIndicator: 'bg-sky-600 dark:bg-sky-400',
    button: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-500/25',
    badge: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
    ring: 'focus:ring-sky-500/25 focus:border-sky-500',
    stroke: '#0ea5e9',
    gradientStart: 'rgba(14, 165, 233, 0.28)',
    gradientEnd: 'rgba(14, 165, 233, 0.0)',
  },
}

export function downloadFile(filename, content, mimeType = 'text/csv;charset=utf-8;') {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
