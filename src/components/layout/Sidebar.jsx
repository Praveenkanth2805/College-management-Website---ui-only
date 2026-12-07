
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Building2, GraduationCap } from 'lucide-react'

const links = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Students', path: '/students', icon: Users },
  { name: 'Departments', path: '/departments', icon: Building2 },
]

export default function Sidebar({ className }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-40 w-64 flex-col overflow-hidden bg-slate-900 text-white ${className || 'hidden md:flex'}`}>
      <div className="relative z-10 flex items-center gap-3 border-b border-white/10 px-6 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500 text-lg font-bold">
          C
        </div>
        <div>
          <h2 className="font-bold">College Portal</h2>
          <p className="text-xs text-slate-400">Management System</p>
        </div>
      </div>

      <div className="relative z-10 flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="relative h-52">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=600"
          alt="College building"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />
        <div className="absolute bottom-5 left-5">
          <p className="text-sm font-semibold">Building the Future</p>
          <p className="mt-1 text-xs text-slate-300">Knowledge • Excellence • Growth</p>
        </div>
      </div>
    </aside>
  )
}
