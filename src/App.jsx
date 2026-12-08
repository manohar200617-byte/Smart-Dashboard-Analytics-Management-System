import { useEffect, useMemo, useState } from 'react'
import { Calendar, CheckCircle2, Plus, Sparkles } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import KpiCard from './components/KpiCard'
import { RevenueAreaChart, TrafficDonutChart, OrdersBarChart } from './components/Charts'
import RecentActivityTable from './components/RecentActivityTable'
import AnalyticsView from './components/views/AnalyticsView'
import UsersView from './components/views/UsersView'
import ReportsView from './components/views/ReportsView'
import SettingsView from './components/views/SettingsView'
import {
  TIMEFRAME_DATA,
  TRAFFIC_CHANNELS,
  WEEKLY_ORDERS_BAR,
  INITIAL_ACTIVITIES,
  INITIAL_USERS,
  INITIAL_NOTIFICATIONS,
  REPORTS_LIST,
} from './data/dashboardData'
import { ACCENT_THEMES } from './utils/theme'

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [timeframe, setTimeframe] = useState('30D')
  const [searchQuery, setSearchQuery] = useState('')

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('pulseboard-dark') === 'true'
    } catch {
      return false
    }
  })

  const [accentKey, setAccentKey] = useState(() => {
    try {
      return localStorage.getItem('pulseboard-accent') || 'indigo'
    } catch {
      return 'indigo'
    }
  })

  const [activities, setActivities] = useState(INITIAL_ACTIVITIES)
  const [users, setUsers] = useState(INITIAL_USERS)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [profile, setProfile] = useState({
    name: 'Alex Rivera',
    email: 'alex.rivera@pulseboard.io',
    role: 'Head of Product',
    workspace: 'PulseBoard HQ',
    initials: 'AR',
  })

  const [toast, setToast] = useState(null)

  const theme = ACCENT_THEMES[accentKey] || ACCENT_THEMES.indigo

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    try {
      localStorage.setItem('pulseboard-dark', String(darkMode))
    } catch {
      // ignore storage errors
    }
  }, [darkMode])

  useEffect(() => {
    try {
      localStorage.setItem('pulseboard-accent', accentKey)
    } catch {
      // ignore storage errors
    }
  }, [accentKey])

  const showToast = (message) => {
    setToast(message)
  }

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  // Global search results across tabs, orders, users, and reports
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    const results = []

    const navMatches = ['Dashboard', 'Analytics', 'Users', 'Reports', 'Settings'].filter((n) =>
      n.toLowerCase().includes(q)
    )
    navMatches.forEach((n) =>
      results.push({ id: `nav-${n}`, title: n, subtitle: 'Navigate to section', type: 'Page', tab: n.toLowerCase() })
    )

    activities
      .filter(
        (a) =>
          a.customer.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q) ||
          a.plan.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .forEach((a) =>
        results.push({
          id: `act-${a.id}`,
          title: `${a.customer} (${a.id})`,
          subtitle: `${a.plan} • $${a.amount.toFixed(2)}`,
          type: 'Order',
          tab: 'dashboard',
        })
      )

    users
      .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((u) =>
        results.push({
          id: `usr-${u.id}`,
          title: u.name,
          subtitle: `${u.role} • ${u.team}`,
          type: 'User',
          tab: 'users',
        })
      )

    REPORTS_LIST.filter((r) => r.title.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((r) =>
        results.push({
          id: `rpt-${r.id}`,
          title: r.title,
          subtitle: `${r.category} • ${r.updatedAt}`,
          type: 'Report',
          tab: 'reports',
        })
      )

    return results
  }, [searchQuery, activities, users])

  const handleSelectSearchResult = (res) => {
    setActiveTab(res.tab)
    if (res.type === 'Page') {
      setSearchQuery('')
    }
  }

  const handleMarkNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)))
  }

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
    showToast('All notifications marked as read')
  }

  const handleAddUser = (newUser) => {
    setUsers((prev) => [newUser, ...prev])
    showToast(`Added ${newUser.name} to the team`)
  }

  const handleToggleUserStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u
        const nextStatus = u.status === 'Suspended' ? 'Active' : 'Suspended'
        showToast(`${u.name} is now ${nextStatus}`)
        return { ...u, status: nextStatus }
      })
    )
  }

  const handleSimulateNewOrder = () => {
    const newOrder = {
      id: `ORD-${9483 + activities.length}`,
      customer: 'Maya Lin',
      email: 'maya.lin@vertexlabs.io',
      avatar: 'ML',
      avatarColor: 'bg-indigo-500',
      plan: 'Pro Team (8 seats)',
      category: 'Upgrade',
      date: 'Dec 07, 2026',
      time: 'Just now',
      amount: 580.0,
      status: 'Completed',
      paymentMethod: 'Visa •••• 3901',
      location: 'Seattle, US',
    }
    setActivities((prev) => [newOrder, ...prev])
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `New Order ${newOrder.id} ($580)`,
        description: `${newOrder.customer} upgraded to ${newOrder.plan}.`,
        time: 'Just now',
        unread: true,
        type: 'revenue',
      },
      ...prev,
    ])
    showToast(`New live order ${newOrder.id} recorded`)
  }

  const currentDataset = TIMEFRAME_DATA[timeframe] || TIMEFRAME_DATA['30D']

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        theme={theme}
        userCount={users.length}
        onNavigateReports={() => setActiveTab('reports')}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectSearchResult={handleSelectSearchResult}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          theme={theme}
          onNotifyToast={showToast}
          profile={profile}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Top Action Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  <span>Live metrics synced &bull; {profile.workspace}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                    <Calendar className="ml-2 mr-1.5 h-3.5 w-3.5 text-slate-400" />
                    {Object.keys(TIMEFRAME_DATA).map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setTimeframe(tf)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          timeframe === tf
                            ? theme.button
                            : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateNewOrder}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Record Order
                  </button>
                </div>
              </div>

              {/* Summary KPI Cards */}
              <section
                aria-label="Key Performance Indicators"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
              >
                {currentDataset.kpis.map((item, idx) => (
                  <KpiCard key={`${timeframe}-${item.id}`} item={item} index={idx} />
                ))}
              </section>

              {/* Interactive Charts Row */}
              <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 xl:col-span-8">
                  <RevenueAreaChart
                    data={currentDataset.revenueSeries}
                    timeframeLabel={currentDataset.label}
                    theme={theme}
                  />
                </div>
                <div className="lg:col-span-5 xl:col-span-4">
                  <TrafficDonutChart channels={TRAFFIC_CHANNELS} />
                </div>
              </section>

              {/* Bar Chart + Quick Insights */}
              <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <OrdersBarChart data={WEEKLY_ORDERS_BAR} theme={theme} />
                </div>
                <div className="animate-fade-slide-up flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-5 dark:border-slate-800/80 dark:bg-slate-900">
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        Performance Highlights
                      </h2>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Automated summary for {currentDataset.label.toLowerCase()}
                    </p>

                    <div className="mt-4 space-y-3">
                      {[
                        {
                          title: 'Enterprise upgrades up 24%',
                          desc: 'Annual plans accounted for 58% of net new ARR this cycle.',
                        },
                        {
                          title: 'Checkout completion at 98.4%',
                          desc: 'Retry recovery recovered $4,120 in failed renewals.',
                        },
                        {
                          title: 'Peak traffic window: Thu–Fri',
                          desc: 'Order velocity peaks between 10:00 AM and 3:00 PM UTC.',
                        },
                      ].map((note) => (
                        <div
                          key={note.title}
                          className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                        >
                          <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                            {note.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {note.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Activity Table */}
              <RecentActivityTable
                activities={activities}
                globalSearch={searchQuery}
                theme={theme}
                onNotifyToast={showToast}
              />
            </div>
          )}

          {activeTab === 'analytics' && <AnalyticsView theme={theme} />}

          {activeTab === 'users' && (
            <UsersView
              users={users}
              onAddUser={handleAddUser}
              onToggleUserStatus={handleToggleUserStatus}
              theme={theme}
              globalSearch={searchQuery}
            />
          )}

          {activeTab === 'reports' && <ReportsView theme={theme} onNotifyToast={showToast} />}

          {activeTab === 'settings' && (
            <SettingsView
              profile={profile}
              onUpdateProfile={setProfile}
              darkMode={darkMode}
              onSetDarkMode={setDarkMode}
              accentKey={accentKey}
              onChangeAccent={setAccentKey}
              theme={theme}
              onNotifyToast={showToast}
            />
          )}
        </main>
      </div>

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="animate-scale-in fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:border-slate-700 dark:bg-white dark:text-slate-900"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400 dark:text-emerald-600" />
          {toast}
        </div>
      )}
    </div>
  )
}
