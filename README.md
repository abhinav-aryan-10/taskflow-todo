# TaskFlow — Full-Stack Todo App

A modern, feature-rich Todo application built with **React + TypeScript** on the frontend and **Python FastAPI** on the backend, powered by **SQLite3**.

![TaskFlow](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat-square&logo=tailwindcss) ![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=flat-square&logo=sqlite)

---

## Features

- **Create, edit, delete** todos with rich metadata
- **Priority levels** — Urgent, High, Medium, Low with color-coded badges
- **Custom color labels** — 12 presets + full color picker per todo
- **Categories** — tag todos (Work, Personal, etc.) and filter by them
- **Due dates** — overdue and due-today highlighting
- **Search** — instant full-text search across title and description
- **Filters** — by status (All / Active / Done), priority, category
- **Sorting** — by date created, updated, title, priority, or due date
- **Stats dashboard** — total, completed, pending, urgent counts + progress bar
- **Bulk delete** — clear all completed todos in one click
- **Dark mode** — system-aware with manual toggle, persisted to localStorage
- **Fully responsive** — works on desktop and mobile

---

## Tech Stack

### Frontend
| Tech | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| TypeScript | 5.6 | Type safety |
| Vite | 6 | Dev server & bundler |
| Tailwind CSS | 3.4 | Styling |
| Axios | 1.7 | HTTP client |
| Lucide React | 0.468 | Icons |
| react-hot-toast | 2.4 | Notifications |
| date-fns | 4.1 | Date formatting |

### Backend
| Tech | Version | Purpose |
|------|---------|---------|
| Python | 3.10+ | Runtime |
| FastAPI | 0.115 | REST API framework |
| SQLAlchemy | 2.0 | ORM |
| SQLite3 | built-in | Database |
| Pydantic | 2.10 | Request/response validation |
| Uvicorn | 0.32 | ASGI server |

---

## Project Structure

```
taskflow-todo/
├── backend/
│   ├── main.py          # FastAPI app + all routes
│   ├── models.py        # SQLAlchemy ORM models
│   ├── schemas.py       # Pydantic request/response schemas
│   ├── crud.py          # Database operations
│   ├── database.py      # SQLite connection + session
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx                      # Root component + layout
│   │   ├── api/todos.ts                 # Axios API client
│   │   ├── hooks/useTodos.ts            # Central state hook
│   │   ├── types/index.ts               # Shared TypeScript types
│   │   └── components/
│   │       ├── StatsBar.tsx             # Stats cards + progress bar
│   │       ├── FilterBar.tsx            # Search, filters, sorting
│   │       ├── TodoList.tsx             # List + skeleton loading
│   │       ├── TodoItem.tsx             # Individual todo card
│   │       ├── TodoForm.tsx             # Create / Edit modal
│   │       └── ColorPicker.tsx          # Color swatch + picker
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── start-backend.bat    # Windows: run backend
├── start-frontend.bat   # Windows: run frontend
└── README.md
```

---

## Getting Started

### Prerequisites
- **Python 3.10+** — [python.org](https://www.python.org/downloads/)
- **Node.js 18+** — [nodejs.org](https://nodejs.org/)

### Run on Windows (easiest)

1. Double-click **`start-backend.bat`** — creates a venv, installs deps, starts the API
2. Wait until you see `Uvicorn running on http://0.0.0.0:8000`
3. Double-click **`start-frontend.bat`** — installs deps, starts Vite, opens browser automatically

> Always start the backend before the frontend.

### Run Manually

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## API Reference

Base URL: `http://localhost:8000`
Interactive docs: `http://localhost:8000/docs`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/todos` | List todos (supports filtering, search, sorting) |
| `POST` | `/todos` | Create a new todo |
| `GET` | `/todos/stats` | Get counts by status and priority |
| `GET` | `/todos/categories` | Get all distinct categories |
| `GET` | `/todos/{id}` | Get a single todo |
| `PUT` | `/todos/{id}` | Update a todo |
| `PATCH` | `/todos/{id}/toggle` | Toggle completed status |
| `DELETE` | `/todos/{id}` | Delete a todo |
| `DELETE` | `/todos` | Bulk delete all completed todos |

### Query Parameters for `GET /todos`
| Param | Type | Description |
|-------|------|-------------|
| `search` | string | Search title and description |
| `completed` | boolean | Filter by completion status |
| `priority` | string | `low` / `medium` / `high` / `urgent` |
| `category` | string | Filter by category name |
| `sort_by` | string | `created_at`, `title`, `priority`, `due_date` |
| `sort_order` | string | `asc` or `desc` |

---

## Screenshots

> Start the app and visit `http://localhost:5173` to see it in action.

---

## License

MIT
