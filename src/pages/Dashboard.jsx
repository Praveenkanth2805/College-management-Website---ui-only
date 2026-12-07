
import { Users, Building2, GraduationCap, UserCheck, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader'
import StatCard from '../components/ui/StatCard'

export default function Dashboard({ students, departments }) {
  const activeStudents = students.filter(s => s.status === 'Active').length

  const stats = [
    {
      title: 'Total Students',
      value: students.length,
      subtitle: 'Registered students',
      icon: Users,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Departments',
      value: departments.length,
      subtitle: 'Academic departments',
      icon: Building2,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Active Students',
      value: activeStudents,
      subtitle: 'Currently active',
      icon: UserCheck,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'Inactive Students',
      value: students.length - activeStudents,
      subtitle: 'Currently inactive',
      icon: GraduationCap,
      color: 'bg-orange-50 text-orange-600',
    },
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's what's happening at your college."
      />

      <section className="relative mb-8 min-h-[260px] overflow-hidden rounded-3xl bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1600"
          alt="College campus"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-900/10" />

        <div className="relative flex min-h-[260px] max-w-xl flex-col justify-center px-7 py-10 text-white md:px-12">
          <span className="mb-3 w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
            COLLEGE MANAGEMENT PORTAL
          </span>
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">
            Welcome to Your College
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-200">
            Manage students, academic departments and institutional information
            from one place.
          </p>
          <Link
            to="/students"
            className="mt-6 flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-700"
          >
            Explore Students <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-800">Quick Overview</h2>
        <p className="text-sm text-slate-500">Your college at a glance</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(stat => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-800">Recent Students</h2>
            <p className="mt-1 text-xs text-slate-400">Recently registered students</p>
          </div>
          <Link to="/students" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Roll Number</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.slice(0, 5).map(student => (
                <tr key={student.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <Link to={`/students/${student.id}`} className="flex items-center gap-3">
                      <img src={student.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                      <span className="font-semibold text-slate-700">{student.name}</span>
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-slate-500">{student.rollNo}</td>
                  <td className="px-5 py-4 text-slate-500">{student.department}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      student.status === 'Active'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-600'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td colSpan="4" className="p-8 text-center text-slate-400">No students registered yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
