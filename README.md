# DevOps Ticket Dashboard

Small full-stack dashboard for a coding service team.  
It shows incoming client tickets, with filtering and sorting to help engineers triage work quickly.

## Stack

- Frontend: React + TypeScript + Tailwind CSS (Vite)
- Backend: Python + FastAPI
- Data: In-memory mock tickets served by the API

## Features

- Ticket table with key delivery fields:
  - Title, customer, assignee, status, priority, and created date
- Search tickets by title, customer, or assigned developer
- Filter tickets by status (`All`, `Open`, `In Progress`, `Blocked`, `Done`)
- Sort tickets by:
  - Newest created date
  - Highest priority
  - Title A-Z
- API health endpoint for quick backend check

## Project Structure

```txt
.
├─ backend/
│  ├─ app/
│  │  └─ main.py
│  └─ requirements.txt
├─ frontend/
│  ├─ src/
│  │  ├─ App.tsx
│  │  ├─ main.tsx
│  │  └─ index.css
│  └─ .env.example
└─ README.md
```

## Run Locally

### 1) Backend (FastAPI)

From the project root:

```bash
cd backend
python -m venv .venv
```

Activate venv:

- Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

- macOS/Linux:

```bash
source .venv/bin/activate
```

Install deps and run:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL: `http://127.0.0.1:8000`  
Health check: `http://127.0.0.1:8000/api/health`

### 2) Frontend (React)

Open a new terminal from project root:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

If `cp` is not available on Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Frontend URL: `http://127.0.0.1:5173`

## API Endpoints

- `GET /api/health` -> service status
- `GET /api/tickets` -> list of mock tickets

## Notes

- Mock data is defined in `backend/app/main.py`.
- Frontend reads backend URL from `VITE_API_URL` and defaults to `http://127.0.0.1:8000`.
