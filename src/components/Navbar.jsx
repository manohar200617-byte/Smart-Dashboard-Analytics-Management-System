import { useEffect, useRef, useState } from 'react'
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  CheckCheck,
  ChevronDown,
  User,
  Settings,
  LogOut,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  FileText,
  DollarSign,
  X,
} from 'lucide-react'

const TAB_TITLES = {
  dashboard: { title: 'Dashboard Overview', subtitle: 'Real-time business performance & metrics' },
  analytics: { title: 'Analytics & Funnels', subtitle: 'Conversion velocity, cohorts & geography' },
  users: { title: 'User Directory', subtitle: 'Manage workspace members, roles & access' },
  reports: { title: 'Reports Center', subtitle: 'Generated financial & operational exports' },
  settings: { title: 'Workspace Settings', subtitle: 'Preferences, theme & security controls' },
}

export default function Navbar({
  activeTab,
  onSelectTab,
  onOpenMobileMenu,
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectSearchResult,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  darkMode,
  onToggleDarkMode,
  theme,
  onNotifyToast,
  profile,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifFilter, setNotifFilter] = useState('all')
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  const searchInputRef = useRef(null)
  const notifRef = useRef(null)
  const profileRef = useRef(null)
  const searchBoxRef = useRef(null)

  const unreadCount = notifications.filter((n) => n.unread).length
  const currentMeta = TAB_TITLES[activeTab] || TAB_TITLES.dashboard

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchInputRef.current?.focus()
      } else if (e.key === 'Escape') {
        setNotifOpen(false)
        setProfileOpen(false)
        setSearchFocused(false)
        searchInputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) setSearchFocused(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const visibleNotifications =
    notifFilter === 'unread' ? notifications.filter((n) => n.unread) : notifications

  const getNotifIcon = (type) => {
    switch (type) {
      case 'revenue':
        return <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
      case 'alert':
        return <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
      case 'report':
        return <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
      default:
        return <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
    }
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-md transition-colors sm:px-6 dark:border-slate-800/80 dark:bg-slate-900/80">
      {/* Left: Mobile Trigger + Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="font-display truncate text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {currentMeta.title}
          </h1>
          <p className="hidden truncate text-xs text-slate-500 sm:block dark:text-slate-400">
            {currentMeta.subtitle}
          </p>
        </div>
      </div>

      {/* Center / Right: Search, Theme, Notifications, Profile */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Search Bar */}
        <div ref={searchBoxRef} className="relative hidden md:block md:w-64 lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => {
              onSearchChange(e.target.value)
              setSearchFocused(true)
            }}
            placeholder="Search orders, users, reports..."
            aria-label="Search dashboard"
            className={`w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2 pl-9 pr-14 text-sm text-slate-800 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-800 ${theme.ring}`}
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 dark:border-slate-700 dark:bg-slate-900">
              Ctrl K
            </kbd>
          )}

          {/* Search Quick Dropdown */}
          {searchFocused && searchQuery.trim().length > 0 && (
            <div className="animate-scale-in absolute right-0 left-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <div className="border-b border-slate-100 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:border-slate-800">
                Quick Matches ({searchResults.length})
              </div>
              {searchResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  No results found for &ldquo;{searchQuery}&rdquo;
                </div>
              ) : (
                <ul className="max-h-72 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                  {searchResults.map((res) => (
                    <li key={res.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSearchResult(res)
                          setSearchFocused(false)
                        }}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/70"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">
                            {res.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {res.subtitle}
                          </p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {res.type}
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {darkMode ? <Sun className="h-[18px] w-[18px] text-amber-400" /> : <Moon className="h-[18px] w-[18px]" />}
        </button>

        {/* Notifications Bell */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev)
              setProfileOpen(false)
            }}
            aria-label="Open notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="animate-scale-in absolute right-0 top-full mt-2 w-80 sm:w-96 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onMarkAllNotificationsRead}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              </div>

              <div className="flex gap-1 border-b border-slate-100 px-4 py-2 dark:border-slate-800">
                {['all', 'unread'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setNotifFilter(tab)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium capitalize transition ${
                      notifFilter === tab
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
                {visibleNotifications.length === 0 ? (
                  <li className="px-4 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
                    You&apos;re all caught up!
                  </li>
                ) : (
                  visibleNotifications.map((n) => (
                    <li
                      key={n.id}
                      onClick={() => onMarkNotificationRead(n.id)}
                      className={`flex cursor-pointer items-start gap-3 px-4 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/60 ${
                        n.unread ? 'bg-indigo-50/40 dark:bg-indigo-500/5' : ''
                      }`}
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                        {getNotifIcon(n.type)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {n.title}
                          </p>
                          <span className="shrink-0 text-[11px] text-slate-400">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {n.description}
                        </p>
                      </div>
                      {n.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />}
                    </li>
                  ))
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev)
              setNotifOpen(false)
            }}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white py-1 pl-1.5 pr-2.5 transition hover:bg-slate-50 dark:border-slate-700/80 dark:bg-slate-800/80 dark:hover:bg-slate-800"
          >
            <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
              {profile.initials}
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-slate-800" />
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-none text-slate-800 dark:text-slate-100">
                {profile.name}
              </p>
              <p className="mt-0.5 text-[10px] leading-none text-slate-400">{profile.role}</p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
          </button>

          {profileOpen && (
            <div className="animate-scale-in absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              <div className="border-b border-slate-100 px-3 py-2.5 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-white">{profile.name}</p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{profile.email}</p>
              </div>
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab('settings')
                    setProfileOpen(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <User className="h-4 w-4 text-slate-400" />
                  Profile & Account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab('settings')
                    setProfileOpen(false)
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Settings className="h-4 w-4 text-slate-400" />
                  Workspace Settings
                </button>
              </div>
              <div className="border-t border-slate-100 pt-1 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false)
                    onNotifyToast('Signed in as ' + profile.name + ' (Demo Session)')
                  }}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
