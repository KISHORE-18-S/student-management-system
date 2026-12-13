# Student Management System: React + Spring Boot + MySQL

A small full-stack student management app (add, edit, delete, search), set up for deployment on Vercel (frontend), Render (backend) and a hosted MySQL-compatible database.

```
student-management-system/
├── backend/     Spring Boot 3 REST API (Java 21, Maven, JPA, MySQL driver, Dockerfile)
└── frontend/    React 19 + Vite
```

## API

| Method | Path | Body | Result |
|---|---|---|---|
| GET | /api/health | | `{"status":"UP"}` |
| GET | /api/students | | list of students (optional `?search=text` on name or department) |
| GET | /api/students/{id} | | one student |
| POST | /api/students | `{"name":"...","email":"...","department":"...","year":3}` | created student |
| PUT | /api/students/{id} | same as POST | updated student |
| DELETE | /api/students/{id} | | 204 |

Validation errors return `{"message":"..."}` with status 400; duplicate email returns 409; unknown id returns 404.

## Run locally

On Windows you can simply double-click `run-backend.bat`, then `run-frontend.bat` (they switch to the right folder themselves).

Needs Java 21, Maven, Node 20+, and MySQL on localhost:3306.

```bash
# Terminal 1: backend on http://localhost:8080
cd backend
mvn spring-boot:run          # uses root/root by default; override with DB_USERNAME / DB_PASSWORD

# Terminal 2: frontend on http://localhost:5173
cd frontend
cp .env.example .env         # Windows: copy .env.example .env
npm install
npm run dev
```

## Environment variables

Backend (set on Render):

| Variable | Example |
|---|---|
| DB_URL | `jdbc:mysql://<host>:4000/studentdb?sslMode=VERIFY_IDENTITY` |
| DB_USERNAME | `abc123.root` |
| DB_PASSWORD | your database password |
| FRONTEND_URL | `https://your-app.vercel.app` |

Frontend (set on Vercel):

| Variable | Example |
|---|---|
| VITE_API_URL | `https://your-backend.onrender.com` |
