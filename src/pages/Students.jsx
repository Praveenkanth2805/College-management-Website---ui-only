
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Pencil, Trash2, Eye, Users } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Modal from '../components/ui/Modal'

const emptyForm = {
  name: '',
  rollNo: '',
  email: '',
  phone: '',
  gender: 'Male',
  dob: '',
  department: '',
  year: '1st Year',
  address: '',
  status: 'Active',
  photo: '',
}

const inputClass = 'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

export default function Students({ students, setStudents, departments }) {
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.rollNo.toLowerCase().includes(search.toLowerCase())

      const matchesDepartment =
        departmentFilter === 'All' || student.department === departmentFilter

      return matchesSearch && matchesDepartment
    })
  }, [students, search, departmentFilter])

  const openAdd = () => {
    setEditingId(null)
    setForm({ ...emptyForm, department: departments[0]?.name || '' })
    setModalOpen(true)
  }

  const openEdit = student => {
    setEditingId(student.id)
    setForm({ ...emptyForm, ...student })
    setModalOpen(true)
  }

  const handleSubmit = e => {
    e.preventDefault()

    if (editingId) {
      setStudents(prev => prev.map(s =>
        s.id === editingId ? { ...s, ...form } : s
      ))
    } else {
      setStudents(prev => [
        ...prev,
        {
          ...form,
          id: Date.now(),
          photo: form.photo || `https://i.pravatar.cc/150?u=${Date.now()}`,
        },
      ])
    }

    setModalOpen(false)
    setForm(emptyForm)
  }

  const handleDelete = id => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id))
    }
  }

  return (
    <div>
      <PageHeader
        title="Students"
        description="Manage all registered college students."
        action={
          <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Add Student
          </button>
        }
      />

      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by student name or roll number..."
            className={`${inputClass} pl-10`}
          />
        </div>
        <select
          value={departmentFilter}
          onChange={e => setDepartmentFilter(e.target.value)}
          className={`${inputClass} sm:w-56`}
        >
          <option value="All">All Departments</option>
          {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-800">Student Directory</h2>
            <p className="mt-1 text-xs text-slate-400">{filteredStudents.length} students found</p>
          </div>
          <Users className="text-slate-400" size={21} />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Roll Number</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Year</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <Link to={`/students/${student.id}`} className="flex items-center gap-3">
                      <img src={student.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
                      <div>
                        <p className="font-semibold text-slate-800">{student.name}</p>
                        <p className="text-xs text-slate-400">{student.email}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-slate-500">{student.rollNo}</td>
                  <td className="px-5 py-4 text-slate-500">{student.department}</td>
                  <td className="px-5 py-4 text-slate-500">{student.year}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      student.status === 'Active'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-600'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link to={`/students/${student.id}`} title="View" className="rounded-lg p-2 text-blue-600 hover:bg-blue-50">
                        <Eye size={17} />
                      </Link>
                      <button title="Edit" onClick={() => openEdit(student)} className="rounded-lg p-2 text-amber-600 hover:bg-amber-50">
                        <Pencil size={17} />
                      </button>
                      <button title="Delete" onClick={() => handleDelete(student.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <Modal title={editingId ? 'Edit Student' : 'Add New Student'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-600">
                Full Name *
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={`${inputClass} mt-1`} placeholder="Student name" />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Roll Number *
                <input required value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} className={`${inputClass} mt-1`} placeholder="CS2024001" />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Email *
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={`${inputClass} mt-1`} placeholder="student@email.com" />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Phone *
                <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={`${inputClass} mt-1`} placeholder="Phone number" />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Gender
                <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} className={`${inputClass} mt-1`}>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </label>
              <label className="text-sm font-medium text-slate-600">
                Date of Birth
                <input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} className={`${inputClass} mt-1`} />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Department *
                <select required value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} className={`${inputClass} mt-1`}>
                  <option value="">Select Department</option>
                  {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </label>
              <label className="text-sm font-medium text-slate-600">
                Academic Year
                <select value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} className={`${inputClass} mt-1`}>
                  <option>1st Year</option><option>2nd Year</option><option>3rd Year</option>
                </select>
              </label>
              <label className="text-sm font-medium text-slate-600 sm:col-span-2">
                Photo URL
                <input value={form.photo} onChange={e => setForm({ ...form, photo: e.target.value })} className={`${inputClass} mt-1`} placeholder="https://example.com/photo.jpg" />
              </label>
              <label className="text-sm font-medium text-slate-600 sm:col-span-2">
                Address
                <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className={`${inputClass} mt-1`} placeholder="Student address" />
              </label>
              <label className="text-sm font-medium text-slate-600">
                Status
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} className={`${inputClass} mt-1`}>
                  <option>Active</option><option>Inactive</option>
                </select>
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                {editingId ? 'Save Changes' : 'Add Student'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
