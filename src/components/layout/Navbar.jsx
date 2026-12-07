
import { Bell, Search, Menu } from 'lucide-react'

export default function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-lg p-2 hover:bg-slate-100 md:hidden">
          <Menu size={22} />
        </button>
        <div>
          <h2 className="text-sm font-semibold text-slate-800">College Administration</h2>
          <p className="hidden text-xs text-slate-400 sm:block">Manage your institution</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="hidden items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-400 sm:flex">
          <Search size={17} />
          Search...
          <span className="ml-5 rounded border bg-white px-1.5 text-xs">⌘ K</span>
        </button>
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
          A
        </div>
      </div>
    </header>
  )
}
