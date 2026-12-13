import { useEffect, useState } from 'react'
import { getStudents, createStudent, updateStudent, deleteStudent } from './api.js'

const EMPTY_FORM = { name: '', email: '', department: '', year: 1 }

export default function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load students on start, and again whenever the search text changes
  useEffect(() => {
    const timer = setTimeout(() => {
      getStudents(search.trim())
        .then((data) => {
          setStudents(data)
          setError('')
        })
        .catch(() => setError('Could not reach the server. If it was asleep, wait a minute and refresh.'))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(timer)
  }, [search])

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: name === 'year' ? Number(value) : value })
  }

  function resetForm() {
    setForm(EMPTY_FORM)
    setEditingId(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    try {
      if (editingId) {
        const updated = await updateStudent({ ...form, id: editingId })
        setStudents(students.map((s) => (s.id === updated.id ? updated : s)))
      } else {
        const created = await createStudent(form)
        setStudents([created, ...students])
      }
      resetForm()
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function handleEdit(student) {
    setEditingId(student.id)
    setForm({
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return
    try {
      await deleteStudent(student.id)
      setStudents(students.filter((s) => s.id !== student.id))
      if (editingId === student.id) resetForm()
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app">
      <h1>Student Management System</h1>

      <form className="student-form" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" maxLength={100} required />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" maxLength={150} required />
        <input name="department" value={form.department} onChange={handleChange} placeholder="Department (e.g. CSE)" maxLength={100} required />
        <select name="year" value={form.year} onChange={handleChange} aria-label="Year">
          <option value={1}>1st year</option>
          <option value={2}>2nd year</option>
          <option value={3}>3rd year</option>
          <option value={4}>4th year</option>
        </select>
        <div className="form-actions">
          <button type="submit" className="primary">{editingId ? 'Update student' : 'Add student'}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={resetForm}>Cancel</button>
          )}
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      <input
        className="search"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name or department"
        aria-label="Search students"
      />

      {loading ? (
        <p className="hint">Loading… (the free server can take about a minute to wake up)</p>
      ) : students.length === 0 ? (
        <p className="hint">{search ? 'No students match your search.' : 'No students yet. Add the first one above.'}</p>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>
                    <td className="row-actions">
                      <button className="link" onClick={() => handleEdit(student)}>Edit</button>
                      <button className="link danger" onClick={() => handleDelete(student)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hint">{students.length} student{students.length === 1 ? '' : 's'}</p>
        </>
      )}
    </main>
  )
}
