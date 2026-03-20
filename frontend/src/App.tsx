import { useEffect, useMemo, useState } from 'react'

type TicketStatus = 'Open' | 'In Progress' | 'Blocked' | 'Done'

type TicketPriority = 'Low' | 'Medium' | 'High' | 'Critical'

type Ticket = {
  id: string
  title: string
  customer: string
  assignedTo: string
  status: TicketStatus
  priority: TicketPriority
  createdAt: string
}

type SortOption = 'createdAt_desc' | 'priority_desc' | 'title_asc'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

const priorityOrder: Record<TicketPriority, number> = {
  Critical: 4,
  High: 3,
  Medium: 2,
  Low: 1,
}

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy, setSortBy] = useState<SortOption>('createdAt_desc')

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/api/tickets`)
        if (!response.ok) {
          throw new Error('Failed to load tickets')
        }
        const data = (await response.json()) as Ticket[]
        setTickets(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    void fetchTickets()
  }, [])

  const filteredAndSortedTickets = useMemo(() => {
    const filtered = tickets.filter((ticket) => {
      const statusMatch = statusFilter === 'All' || ticket.status === statusFilter
      const query = search.trim().toLowerCase()
      const searchMatch =
        query.length === 0 ||
        ticket.title.toLowerCase().includes(query) ||
        ticket.customer.toLowerCase().includes(query) ||
        ticket.assignedTo.toLowerCase().includes(query)

      return statusMatch && searchMatch
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === 'createdAt_desc') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
      if (sortBy === 'priority_desc') {
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      }
      return a.title.localeCompare(b.title)
    })
  }, [search, sortBy, statusFilter, tickets])

  return (
    <main className="mx-auto min-h-screen max-w-6xl p-6 md:p-10">
      <header className="mb-8 rounded-2xl bg-slate-900 p-6 text-white shadow-lg">
        <p className="text-sm uppercase tracking-widest text-slate-300">DevOps Hub</p>
        <h1 className="mt-2 text-3xl font-bold">Developer Ticket Dashboard</h1>
        <p className="mt-2 text-slate-200">
          Track incoming client requests, assign engineers, and prioritize delivery.
        </p>
      </header>

      <section className="mb-6 grid gap-4 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-3">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by title, customer, or dev..."
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
        />
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
        >
          <option value="All">All statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Blocked">Blocked</option>
          <option value="Done">Done</option>
        </select>
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value as SortOption)}
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
        >
          <option value="createdAt_desc">Sort: Newest</option>
          <option value="priority_desc">Sort: Priority</option>
          <option value="title_asc">Sort: Title A-Z</option>
        </select>
      </section>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-slate-100 text-sm text-slate-700">
              <th className="px-4 py-3">Ticket</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Assigned</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-4 py-6 text-slate-600" colSpan={6}>
                  Loading tickets...
                </td>
              </tr>
            ) : filteredAndSortedTickets.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-slate-600" colSpan={6}>
                  No tickets match your current filter.
                </td>
              </tr>
            ) : (
              filteredAndSortedTickets.map((ticket) => (
                <tr key={ticket.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{ticket.title}</p>
                    <p className="text-xs text-slate-500">{ticket.id}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{ticket.customer}</td>
                  <td className="px-4 py-3 text-slate-700">{ticket.assignedTo}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-200 px-2 py-1 text-xs font-medium text-slate-700">
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800">{ticket.priority}</td>
                  <td className="px-4 py-3 text-slate-600">
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
