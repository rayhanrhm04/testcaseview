'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const getPageTitle = (path: string) => {
    if (path === '/') return 'Dashboard';
    if (path === '/import') return 'Import JSON';
    if (path === '/projects') return 'Koleksi Project';
    if (path.startsWith('/projects/')) return 'Workspace Project';
    return 'Test Case Viewer';
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#fcfcfb] text-[#37352f] antialiased font-sans">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Container */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <Header title={getPageTitle(pathname)} onMenuClick={() => setSidebarOpen(true)} />

        {/* Main Content Viewport */}
        <main className="flex-1 overflow-y-auto bg-white p-6 md:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
