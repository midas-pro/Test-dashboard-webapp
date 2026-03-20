from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Dev Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MOCK_TICKETS = [
    {
        "id": "TKT-1001",
        "title": "Fix login timeout on mobile",
        "customer": "Acme Retail",
        "assignedTo": "Nadia",
        "status": "In Progress",
        "priority": "High",
        "createdAt": "2026-03-18T10:15:00Z",
    },
    {
        "id": "TKT-1002",
        "title": "Add Slack alerts for failed jobs",
        "customer": "Northbridge",
        "assignedTo": "Luis",
        "status": "Open",
        "priority": "Critical",
        "createdAt": "2026-03-20T06:40:00Z",
    },
    {
        "id": "TKT-1003",
        "title": "Refactor billing webhook retries",
        "customer": "Stellar Health",
        "assignedTo": "Maya",
        "status": "Blocked",
        "priority": "Medium",
        "createdAt": "2026-03-15T14:25:00Z",
    },
    {
        "id": "TKT-1004",
        "title": "Create CSV export for ticket analytics",
        "customer": "Orbit Logistics",
        "assignedTo": "Ibrahim",
        "status": "Done",
        "priority": "Low",
        "createdAt": "2026-03-10T08:20:00Z",
    },
    {
        "id": "TKT-1005",
        "title": "Investigate API latency spikes",
        "customer": "BluePeak",
        "assignedTo": "Sara",
        "status": "In Progress",
        "priority": "Critical",
        "createdAt": "2026-03-19T12:05:00Z",
    },
]


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/tickets")
def list_tickets() -> list[dict[str, str]]:
    return MOCK_TICKETS
