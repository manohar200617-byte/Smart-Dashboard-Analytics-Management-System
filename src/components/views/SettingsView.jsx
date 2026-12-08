import { useState } from 'react'
import { User, Palette, Bell, Shield, Copy, Check, Sun, Moon } from 'lucide-react'
import { ACCENT_THEMES } from '../../utils/theme'

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
]

export default function SettingsView({
  profile,
  onUpdateProfile,
  darkMode,
  onSetDarkMode,
  accentKey,
  onChangeAccent,
  theme,
  onNotifyToast,
}) {
  const [subTab, setSubTab] = useState('profile')
  const [localProfile, setLocalProfile] = useState(profile)
  const [prefs, setPrefs] = useState({
    weeklyDigest: true,
    orderAlerts: true,
    securityAlerts: true,
    marketingEmails: false,
    twoFactor: true,
  })
  const [copiedKey, setCopiedKey] = useState(false)

  const handleSaveProfile = (e) => {
    e.preventDefault()
    const parts = localProfile.name.trim().split(/\s+/)
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('')
    onUpdateProfile({ ...localProfile, initials: initials || 'AR' })
    onNotifyToast('Profile settings saved')
  }

  const handleCopyApiKey = () => {
    navigator.clipboard?.writeText('pb_live_98a7f4c21e0d4a89b52c3f1a')
    setCopiedKey(true)
    onNotifyToast('API key copied to clipboard')
    setTimeout(() => setCopiedKey(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Settings Sidebar */}
      <div className="lg:col-span-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
          {TABS.map((t) => {
            const Icon = t.icon
            const active = subTab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? theme.activeNav
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Settings Content */}
      <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-9 dark:border-slate-800/80 dark:bg-slate-900">
        {subTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-5">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Profile Information
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Update your personal details displayed across PulseBoard.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={localProfile.name}
                  onChange={(e) => setLocalProfile((p) => ({ ...p, name: e.target.value }))}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  value={localProfile.email}
                  onChange={(e) => setLocalProfile((p) => ({ ...p, email: e.target.value }))}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Role Title
                </label>
                <input
                  type="text"
                  value={localProfile.role}
                  onChange={(e) => setLocalProfile((p) => ({ ...p, role: e.target.value }))}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Workspace Name
                </label>
                <input
                  type="text"
                  value={localProfile.workspace}
                  onChange={(e) => setLocalProfile((p) => ({ ...p, workspace: e.target.value }))}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="submit"
                className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition ${theme.button}`}
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

        {subTab === 'appearance' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Theme &amp; Accent Color
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Customize how PulseBoard looks on your device.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onSetDarkMode(false)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  !darkMode
                    ? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-500/20 dark:bg-indigo-500/10'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Sun className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Light Mode</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Crisp daylight workspace</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSetDarkMode(true)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  darkMode
                    ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-indigo-400">
                  <Moon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Dark Mode</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Low-glare night palette</p>
                </div>
              </button>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Accent Palette
              </p>
              <div className="flex flex-wrap gap-3">
                {Object.entries(ACCENT_THEMES).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onChangeAccent(key)
                      onNotifyToast(`Accent color changed to ${item.name}`)
                    }}
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      accentKey === key
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className={`h-3.5 w-3.5 rounded-full ${item.swatch}`} />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {subTab === 'notifications' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Notification Preferences
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose which real-time events trigger alerts.
              </p>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { key: 'orderAlerts', title: 'High-value Order Alerts', desc: 'Instant alert for enterprise purchases over $1,000' },
                { key: 'weeklyDigest', title: 'Weekly Executive Digest', desc: 'Summary of revenue, churn, and growth every Monday' },
                { key: 'securityAlerts', title: 'Security & Login Events', desc: 'Alerts when new API keys or admin sessions are created' },
                { key: 'marketingEmails', title: 'Product Updates', desc: 'Occasional changelog highlights from PulseBoard' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={prefs[item.key]}
                    onClick={() => {
                      setPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))
                      onNotifyToast(`Updated "${item.title}"`)
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                      prefs[item.key] ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition duration-200 ${
                        prefs[item.key] ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {subTab === 'security' && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Security &amp; API Access
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage two-factor authentication and workspace API credentials.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Two-Factor Authentication (2FA)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Protect admin actions with hardware keys or authenticator apps.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPrefs((p) => ({ ...p, twoFactor: !p.twoFactor }))
                  onNotifyToast(prefs.twoFactor ? '2FA disabled' : '2FA enabled')
                }}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  prefs.twoFactor
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {prefs.twoFactor ? 'Enabled' : 'Enable'}
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Production API Key
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 dark:bg-slate-800">
                <code className="text-xs font-mono text-slate-700 dark:text-slate-200">
                  pb_live_98a7f4c21e0d4a89b52c3f1a
                </code>
                <button
                  type="button"
                  onClick={handleCopyApiKey}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200"
                >
                  {copiedKey ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedKey ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
