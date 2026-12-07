
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import StudentDetails from './pages/StudentDetails'
import Departments from './pages/Departments'
import { initialStudents, initialDepartments } from './data/mockData'

export default function App() {
  const [students, setStudents] = useState(initialStudents)
  const [departments, setDepartments] = useState(initialDepartments)

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={<Dashboard students={students} departments={departments} />}
        />

        <Route
          path="/students"
          element={
            <Students
              students={students}
              setStudents={setStudents}
              departments={departments}
            />
          }
        />

        <Route
          path="/students/:id"
          element={<StudentDetails students={students} />}
        />

        <Route
          path="/departments"
          element={
            <Departments
              departments={departments}
              setDepartments={setDepartments}
              students={students}
            />
          }
        />
      </Route>
    </Routes>
  )
}
