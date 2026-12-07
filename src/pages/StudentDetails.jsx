
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen, Hash, Pencil } from 'lucide-react'

export default function StudentDetails({ students }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const student = students.find(s => s.id === Number(id))

  if (!student) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center">
        <h2 className="text-xl font-bold text-slate-800">Student Not Found</h2>
        <Link to="/students" className="mt-4 inline-block text-sm font-semibold text-blue-600">
          Back to Students
        </Link>
      </div>
    )
  }

  const details = [
    { label: 'Roll Number', value: student.rollNo, icon: Hash },
    { label: 'Email Address', value: student.email, icon: Mail },
    { label: 'Phone Number', value: student.phone, icon: Phone },
    { label: 'Date of Birth', value: student.dob || 'Not provided', icon: Calendar },
    { label: 'Department', value: student.department, icon: BookOpen },
    { label: 'Academic Year', value: student.year, icon: BookOpen },
    { label: 'Gender', value: student.gender, icon: Calendar },
    { label: 'Address', value: student.address || 'Not provided', icon: MapPin },
  ]

  return (
    <div>
      <button
        onClick={() => navigate('/students')}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={18} /> Back to Students
      </button>

      <section className="relative mb-20 min-h-[230px] overflow-visible rounded-3xl bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1600"
          alt="College campus"
          className="absolute inset-0 h-full w-full rounded-3xl object-cover"
        />
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />

        <div className="relative px-7 pb-16 pt-9 text-white md:px-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
            Student Profile
          </p>
          <h1 className="mt-3 text-3xl font-bold">{student.name}</h1>
          <p className="mt-2 text-sm text-slate-200">{student.rollNo}</p>
        </div>

        <div className="absolute -bottom-14 left-7 flex items-end gap-4 md:left-10">
          <img
            src={student.photo}
            alt={student.name}
            className="h-28 w-28 rounded-2xl border-4 border-white object-cover shadow-lg md:h-32 md:w-32"
          />
          <div className="mb-2">
            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              student.status === 'Active'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-600'
            }`}>
              {student.status}
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-100 bg-white p-6">
        <div className="mb-6 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-800">Personal Information</h2>
          <p className="mt-1 text-sm text-slate-400">Student personal and academic details</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {details.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={19} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">{label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
