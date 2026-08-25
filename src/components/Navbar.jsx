import React from 'react';
import { Plus } from 'lucide-react';

export default function Navbar({ onOpenCreateModal }) {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo with Image & Fallback */}
        <div className="flex items-center gap-3">
          <img 
            src="/logo.png" 
            alt="PulseDesk Pro Logo" 
            className="h-10 w-auto object-contain cursor-pointer"
            onError={(e) => {
              // Fallback vector icon if image is not found
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling.style.display = 'flex';
            }}
          />
          <div className="hidden items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 flex items-center justify-center text-white font-bold text-sm">
              PD
            </div>
            <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1">
              PulseDesk<span className="text-cyan-400 font-extrabold text-xs px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">PRO</span>
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onOpenCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-600 text-white text-sm font-semibold hover:opacity-90 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> New Ticket
        </button>
      </div>
    </header>
  );
}