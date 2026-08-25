import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StatsOverview from './components/StatsOverview';
import FilterBar from './components/FilterBar';
import TicketList from './components/TicketList';
import TicketModal from './components/TicketModal';
import DeleteModal from './components/DeleteModal';
import { initialTickets } from './data/initialTickets';

export default function App() {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('pulsedesk_tickets');
    return saved ? JSON.parse(saved) : initialTickets;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('pulsedesk_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const handleSaveTicket = (ticket) => {
    if (editingTicket) {
      setTickets(tickets.map(t => t.id === ticket.id ? ticket : t));
    } else {
      setTickets([ticket, ...tickets]);
    }
    setEditingTicket(null);
  };

  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    setIsModalOpen(true);
  };

  const handleQuickStatusChange = (id, newStatus) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const handleDeleteConfirm = () => {
    setTickets(tickets.filter(t => t.id !== deletingId));
    setDeletingId(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setDepartmentFilter('All');
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.requester.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || ticket.priority === priorityFilter;
    const matchesDepartment = departmentFilter === 'All' || ticket.department === departmentFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950 pb-16">
      <Navbar onOpenCreateModal={() => { setEditingTicket(null); setIsModalOpen(true); }} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">Support Operations</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Manage, filter, triage, and resolve incoming technical incidents in real time.</p>
          </div>
        </div>

        <StatsOverview tickets={tickets} />

        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          departmentFilter={departmentFilter}
          setDepartmentFilter={setDepartmentFilter}
          onReset={handleResetFilters}
        />

        <TicketList
          tickets={filteredTickets}
          onEdit={handleEdit}
          onDelete={(id) => setDeletingId(id)}
          onStatusChange={handleQuickStatusChange}
        />
      </main>

      <TicketModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTicket(null); }}
        onSave={handleSaveTicket}
        editingTicket={editingTicket}
      />

      <DeleteModal
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}