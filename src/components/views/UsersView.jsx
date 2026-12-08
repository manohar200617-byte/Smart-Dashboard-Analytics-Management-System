import { useMemo, useState } from 'react'
import { Search, UserPlus, ShieldCheck, X, CheckCircle2, Ban } from 'lucide-react'

const ROLE_BADGES = {
  Admin: 'bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400',
  Editor: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400',
  Viewer: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
}

const STATUS_BADGES = {
  Active: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  Invited: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  Suspended: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400',
}

const AVATAR_COLORS = [
  'bg-indigo-500',
  'bg-emerald-500',
  'bg-violet-500',
  'bg-sky-500',
  'bg-amber-500',
]

export default function UsersView({ users, onAddUser, onToggleUserStatus, theme, globalSearch }) {
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'Editor', team: 'Product' })

  const activeQuery = (query || globalSearch).trim().toLowerCase()

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = roleFilter === 'All' || u.role === roleFilter
      const matchesSearch =
        !activeQuery ||
        u.name.toLowerCase().includes(activeQuery) ||
        u.email.toLowerCase().includes(activeQuery) ||
        u.team.toLowerCase().includes(activeQuery)
      return matchesRole && matchesSearch
    })
  }, [users, roleFilter, activeQuery])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    const parts = form.name.trim().split(/\s+/)
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0].toUpperCase())
      .join('')
    onAddUser({
      id: `USR-${101 + users.length}`,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      team: form.team.trim() || 'General',
      status: 'Active',
      lastActive: 'Just now',
      spent: '$0',
      avatar: initials || 'NU',
      color: AVATAR_COLORS[users.length % AVATAR_COLORS.length],
    })
    setForm({ name: '', email: '', role: 'Editor', team: 'Product' })
    setModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Members</p>
          <p className="font-display mt-1 text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
            {users.length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Accounts</p>
          <p className="font-display mt-1 text-2xl font-bold text-emerald-600 tabular-nums dark:text-emerald-400">
            {users.filter((u) => u.status === 'Active').length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Administrators</p>
          <p className="font-display mt-1 text-2xl font-bold text-violet-600 tabular-nums dark:text-violet-400">
            {users.filter((u) => u.role === 'Admin').length}
          </p>
        </div>
      </div>

      {/* Users Table Card */}
      <div className="animate-fade-slide-up rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800/80 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            {['All', 'Admin', 'Editor', 'Viewer'].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  roleFilter === role
                    ? theme.activeNav
                    : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-56 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search users or team..."
                className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-700 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${theme.ring}`}
              />
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold shadow-sm transition ${theme.button}`}
            >
              <UserPlus className="h-3.5 w-3.5" />
              Add Member
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:border-slate-800">
                <th className="px-5 py-3">Member</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Team</th>
                <th className="px-4 py-3">Last Active</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${user.color}`}
                      >
                        {user.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        ROLE_BADGES[user.role] || ROLE_BADGES.Viewer
                      }`}
                    >
                      {user.role === 'Admin' && <ShieldCheck className="h-3 w-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {user.team}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-400">{user.lastActive}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        STATUS_BADGES[user.status] || STATUS_BADGES.Active
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onToggleUserStatus(user.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {user.status === 'Suspended' ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          Activate
                        </>
                      ) : (
                        <>
                          <Ban className="h-3.5 w-3.5 text-rose-500" />
                          Suspend
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Invite Team Member
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Jordan Patel"
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="jordan@company.com"
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    Role
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                  >
                    <option value="Admin">Admin</option>
                    <option value="Editor">Editor</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    Team
                  </label>
                  <input
                    type="text"
                    value={form.team}
                    onChange={(e) => setForm((f) => ({ ...f, team: e.target.value }))}
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white ${theme.ring}`}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition ${theme.button}`}
                >
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
