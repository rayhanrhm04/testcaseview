'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Folder, UploadCloud } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard, emoji: '📊' },
    { name: 'Projects', href: '/projects', icon: Folder, emoji: '📂' },
    { name: 'Import JSON', href: '/import', icon: UploadCloud, emoji: '📥' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-60 border-r border-[#e9e9e7] bg-[#f7f7f5] text-[#37352f] transition-transform duration-250 ease-in-out lg:translate-x-0 lg:static ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 h-16 px-6 border-b border-[#e9e9e7]">
          <div className="flex items-center justify-center w-7 h-7 rounded bg-[#37352f] text-white text-xs font-black shadow-sm font-serif">
            N
          </div>
          <div>
            <span className="text-sm font-bold text-[#37352f] tracking-tight block">Test Case Viewer</span>
            <span className="block text-[9px] text-[#7c7b77] font-bold uppercase tracking-wider -mt-0.5">Notion Workspace</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-0.5">
          {menuItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#efefed] text-[#37352f] font-bold'
                    : 'hover:bg-[#efefed]/85 text-[#7c7b77] hover:text-[#37352f]'
                }`}
              >
                <span className="text-sm flex-shrink-0">{item.emoji}</span>
                <span className="flex-1">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Storage block (Notion-style Callout box) */}
        <div className="absolute bottom-6 left-4 right-4 p-4 rounded-xl bg-white border border-[#e9e9e7] shadow-xs">
          <p className="text-[10px] font-black text-[#7c7b77] tracking-wider uppercase">Penyimpanan</p>
          <p className="mt-1 text-[11px] text-[#37352f]/70 font-medium leading-relaxed">
            Data disimpan aman di browser Anda menggunakan <code className="px-1 py-0.5 bg-[#f7f7f5] rounded border border-[#e9e9e7] text-[10px]">localStorage</code>.
          </p>
        </div>
      </aside>
    </>
  );
};
