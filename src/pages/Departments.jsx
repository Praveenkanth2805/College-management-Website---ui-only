
import { useState } from 'react'
import { Plus, Building2, Pencil, Trash2, Users, GraduationCap } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Modal from '../components/ui/Modal'

const emptyForm = {
  name: '',
  code: '',
  hod: '',
  description: '',
}

const inputClass = 'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

export default function Departments({ departments, setDepartments, students }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const openAdd = () => {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  const openEdit = department => {
    setEditingId(department.id)
    setForm({
      name: department.name,
      code: department.code,
      hod: department.hod,
      description: department.description,
    })
    setModalOpen(true)
  }

  const handleSubmit = e => {
    e.preventDefault()

    const duplicate = departments.some(d =>
      d.id !== editingId &&
      (d.name.toLowerCase() === form.name.trim().toLowerCase() ||
       d.code.toLowerCase() === form.code.trim().toLowerCase())
    )

    if (duplicate) {
      alert('Department name or code already exists.')
      return
    }

    if (editingId) {
      setDepartments(prev => prev.map(d =>
        d.id === editingId ? { ...d, ...form } : d
      ))
    } else {
      setDepartments(prev => [
        ...prev,
        { ...form, id: Date.now(), students: 0 },
      ])
    }

    setModalOpen(false)
    setForm(emptyForm)
  }

  const handleDelete = department => {
    const hasStudents = students.some(s => s.department === department.name)

    if (hasStudents) {
      alert('This department has students assigned. Reassign them before deleting the department.')
      return
    }

    if (window.confirm(`Delete ${department.name} department?`)) {
      setDepartments(prev => prev.filter(d => d.id !== department.id))
    }
  }

  return (
    <div>
      <PageHeader
        title="Departments"
        description="Manage academic departments in your college."
        action={
          <button onClick={openAdd} className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700">
            <Plus size={18} /> Add Department
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Departments</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">{departments.length}</h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Students</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-800">{students.length}</h2>
            </div>
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <Users size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {departments.map(department => {
          const count = students.filter(s => s.department === department.name).length

          return (
            <div key={department.id} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-start justify-between">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Building2 size={25} />
                </div>
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500">
                  {department.code}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-800">{department.name}</h3>
              <p className="mt-1 min-h-5 text-sm text-slate-400">{department.description}</p>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <GraduationCap size={17} className="text-blue-500" />
                  <span>HOD: {department.hod}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Users size={17} className="text-blue-500" />
                  <span>{count} Students</span>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button onClick={() => openEdit(department)} className="flex items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100">
                  <Pencil size={15} /> Edit
                </button>
                <button onClick={() => handleDelete(department)} className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100">
                  <Trash2 size={15} /> Delete
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {departments.length === 0 && (
        <div className="rounded-2xl bg-white p-12 text-center text-slate-400">
          No departments added yet.
        </div>
      )}

      {modalOpen && (
        <Modal title={editingId ? 'Edit Department' : 'Add Department'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-600">
              Department Name *
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className={`${inputClass} mt-1`}
                placeholder="Computer Science"
              />
            </label>

            <label className="block text-sm font-medium text-slate-600">
              Department Code *
              <input
                required
                value={form.code}
                onChange={e => setForm({ ...form, code: e.target.value })}
                className={`${inputClass} mt-1`}
                placeholder="CS"
              />
            </label>

            <label className="block text-sm font-medium text-slate-600">
              Head of Department *
              <input
                required
                value={form.hod}
                onChange={e => setForm({ ...form, hod: e.target.value })}
                className={`${inputClass} mt-1`}
                placeholder="Dr. Name"
              />
            </label>

            <label className="block text-sm font-medium text-slate-600">
              Description
              <textarea
                rows="3"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className={`${inputClass} mt-1`}
                placeholder="Department description"
              />
            </label>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">
                Cancel
              </button>
              <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                {editingId ? 'Save Changes' : 'Add Department'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
