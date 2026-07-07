'use client';

import React from 'react';
import { Menu, Database } from 'lucide-react';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-[#e9e9e7] text-[#37352f] flex-shrink-0">
      {/* Left side: Hamburger and title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-1.5 -ml-1 rounded hover:bg-[#efefed] text-[#7c7b77] hover:text-[#37352f] lg:hidden transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-[#37352f] tracking-tight">{title}</span>
      </div>

      {/* Right side: Database indicator */}
      <div className="flex items-center gap-2 text-[10px] text-emerald-800 font-bold bg-emerald-50 border border-emerald-200/60 px-2.5 py-1.5 rounded">
        <Database className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
        <span>Local Storage Connected</span>
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
        </span>
      </div>
    </header>
  );
};
