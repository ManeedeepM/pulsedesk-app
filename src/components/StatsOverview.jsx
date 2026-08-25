import React from 'react';
import { Inbox, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function StatsOverview({ tickets }) {
  const total = tickets.length;
  const open = tickets.filter(t => t.status === 'Open').length;
  const inProgress = tickets.filter(t => t.status === 'In Progress').length;
  const resolved = tickets.filter(t => t.status === 'Resolved').length;
  const highPriority = tickets.filter(t => t.priority === 'High' && t.status !== 'Resolved').length;

  const statCards = [
    { label: 'Total Tickets', count: total, icon: <Inbox className="h-5 w-5 text-slate-400" />, color: 'border-slate-800' },
    { label: 'Open', count: open, icon: <AlertTriangle className="h-5 w-5 text-amber-400" />, color: 'border-amber-500/30 bg-amber-500/5' },
    { label: 'In Progress', count: inProgress, icon: <Clock className="h-5 w-5 text-cyan-400" />, color: 'border-cyan-500/30 bg-cyan-500/5' },
    { label: 'Resolved', count: resolved, icon: <CheckCircle2 className="h-5 w-5 text-emerald-400" />, color: 'border-emerald-500/30 bg-emerald-500/5' },
    { label: 'High Priority (Active)', count: highPriority, icon: <AlertTriangle className="h-5 w-5 text-rose-400" />, color: 'border-rose-500/30 bg-rose-500/5' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 my-6">
      {statCards.map((card, i) => (
        <div
          key={i}
          className={`p-4 rounded-xl border bg-slate-900/60 ${card.color} flex flex-col justify-between transition hover:border-slate-700`}
        >
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>{card.label}</span>
            {card.icon}
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
            {card.count}
          </div>
        </div>
      ))}
    </div>
  );
}