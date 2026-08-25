import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function TicketList({ tickets, onEdit, onDelete, onStatusChange }) {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High': return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Open': return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'In Progress': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  if (tickets.length === 0) {
    return (
      <div className="p-12 text-center rounded-2xl border border-slate-800 bg-slate-900/40">
        <p className="text-slate-400 font-medium">No tickets match your query or filters.</p>
        <p className="text-slate-600 text-xs mt-1">Try clearing filters or creating a new ticket.</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4">Ticket</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Created</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-800/30 transition">
                <td className="px-6 py-4">
                  <div className="font-semibold text-white">{ticket.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                    <span className="text-cyan-400 font-mono">{ticket.id}</span>
                    <span>•</span>
                    <span>{ticket.requester}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{ticket.description}</p>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                    {ticket.department}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${getPriorityBadge(ticket.priority)}`}>
                    {ticket.priority}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={ticket.status}
                    onChange={(e) => onStatusChange(ticket.id, e.target.value)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border cursor-pointer focus:outline-none ${getStatusBadge(ticket.status)} bg-slate-950`}
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-400">
                  {ticket.createdAt}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => onEdit(ticket)}
                      title="Edit Ticket"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(ticket.id)}
                      title="Delete Ticket"
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 transition cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}