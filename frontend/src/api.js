// The backend URL is injected at build time.
// Local:  frontend/.env          -> VITE_API_URL=http://localhost:8080
// Vercel: Environment Variables  -> VITE_API_URL=https://<your-app>.onrender.com
const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = await response.json()
      if (body.message) message = body.message
    } catch {
      // response had no JSON body, keep the default message
    }
    throw new Error(message)
  }
  return response.status === 204 ? null : response.json()
}

export const getStudents = (search = '') =>
  request(`/api/students${search ? `?search=${encodeURIComponent(search)}` : ''}`)

export const createStudent = (student) =>
  request('/api/students', { method: 'POST', body: JSON.stringify(student) })

export const updateStudent = (student) =>
  request(`/api/students/${student.id}`, { method: 'PUT', body: JSON.stringify(student) })

export const deleteStudent = (id) => request(`/api/students/${id}`, { method: 'DELETE' })
