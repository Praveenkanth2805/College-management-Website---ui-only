
import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { X } from 'lucide-react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function MainLayout() {
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      {mobileMenu && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 md:hidden">
          <div className="relative h-full w-64">
            <Sidebar className="flex md:hidden" />
            <button
              onClick={() => setMobileMenu(false)}
              className="absolute right-3 top-5 z-[60] rounded-lg bg-white/10 p-2 text-white"
            >
              <X size={20} />
            </button>
          </div>
          <button onClick={() => setMobileMenu(false)} className="absolute inset-0 -z-10" />
        </div>
      )}

      <div className="min-h-screen md:ml-64">
        <Navbar onMenuClick={() => setMobileMenu(true)} />
        <main className="p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
