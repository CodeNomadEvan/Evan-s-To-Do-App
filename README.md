# Simple Todo App - Frontend + Backend + MySQL

This version follows a simple classroom-style connection:

React Frontend -> fetch() -> Express Backend -> MySQL

## 1. Start MySQL
Open XAMPP and start MySQL.

Import/run `backend/schema.sql` in phpMyAdmin.

## 2. Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend: http://localhost:5000

## 3. Start Frontend
Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## API
- GET `/api/todos`
- POST `/api/todos`
- PATCH `/api/todos/:id`
- DELETE `/api/todos/:id`

CORS allows the React frontend at `localhost:5173` and `127.0.0.1:5173`.
