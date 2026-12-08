import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  Activity,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, badge: 'Live' },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'reports', label: 'Reports', icon: FileText, badge: '4' },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  theme,
  userCount,
  onNavigateReports,
}) {
  const renderNavItems = (isMobile = false) => (
    <nav className="flex-1 space-y-1.5 px-3 py-4" aria-label="Primary Navigation">
      {!collapsed || isMobile ? (
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Workspace
        </p>
      ) : null}

      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = activeTab === item.id
        const badgeText = item.id === 'users' ? String(userCount) : item.badge

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectTab(item.id)
              if (isMobile) onCloseMobile()
            }}
            title={collapsed && !isMobile ? item.label : undefined}
            className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
              isActive
                ? theme.activeNav
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
            } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
          >
            {isActive && (
              <span
                className={`absolute left-0 top-2 bottom-2 w-1 rounded-r-full transition-all ${theme.activeIndicator}`}
              />
            )}
            <Icon
              className={`h-[19px] w-[19px] shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                isActive ? '' : 'text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-200'
              }`}
            />
            {(!collapsed || isMobile) && (
              <>
                <span className="flex-1 text-left">{item.label}</span>
                {badgeText && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      item.id === 'analytics'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : isActive
                        ? 'bg-white/80 text-slate-700 dark:bg-slate-900/60 dark:text-slate-200'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {badgeText}
                  </span>
                )}
              </>
            )}
          </button>
        )
      })}
    </nav>
  )

  const renderBrand = (isMobile = false) => (
    <div
      className={`flex h-16 items-center border-b border-slate-200/80 px-4 dark:border-slate-800/80 ${
        collapsed && !isMobile ? 'justify-center px-2' : 'justify-between'
      }`}
    >
      <div className="flex items-center gap-2.5 overflow-hidden">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white shadow-md shadow-indigo-500/20">
          <Activity className="h-5 w-5" />
        </div>
        {(!collapsed || isMobile) && (
          <div className="leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">
              PulseBoard
            </span>
            <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
              Enterprise Suite
            </p>
          </div>
        )}
      </div>

      {isMobile ? (
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={`hidden lg:flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-xs transition hover:bg-slate-50 hover:text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 ${
            collapsed ? 'absolute -right-3.5 top-4.5 z-30' : ''
          }`}
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  )

  const renderFooterCard = (isMobile = false) => {
    if (collapsed && !isMobile) {
      return (
        <div className="border-t border-slate-200/80 p-3 dark:border-slate-800/80">
          <button
            type="button"
            onClick={() => onNavigateReports()}
            title="Q4 Analytics Ready"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-indigo-600 transition hover:scale-105 dark:text-indigo-400"
          >
            <Sparkles className="h-4 w-4" />
          </button>
        </div>
      )
    }

    return (
      <div className="border-t border-slate-200/80 p-3 dark:border-slate-800/80">
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white shadow-sm dark:from-indigo-950/80 dark:to-slate-900 dark:border dark:border-indigo-500/20">
          <div className="mb-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/15">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-100">Q4 Insights Ready</span>
          </div>
          <p className="mb-3 text-xs leading-relaxed text-slate-300">
            Your December executive revenue forecast is compiled and ready to export.
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigateReports()
              if (isMobile) onCloseMobile()
            }}
            className="w-full rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            View Reports
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`relative hidden lg:flex shrink-0 flex-col border-r border-slate-200/80 bg-white transition-all duration-300 ease-out dark:border-slate-800/80 dark:bg-slate-900 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderBrand(false)}
        {renderNavItems(false)}
        {renderFooterCard(false)}
      </aside>

      {/* Mobile & Tablet Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
        <aside
          className={`fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl transition-transform duration-300 ease-out dark:border-slate-800 dark:bg-slate-900 ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderBrand(true)}
          {renderNavItems(true)}
          {renderFooterCard(true)}
        </aside>
      </div>
    </>
  )
}
