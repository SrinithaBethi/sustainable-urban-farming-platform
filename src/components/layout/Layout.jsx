import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Notification from '../common/Notification';

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar navigation */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto pb-12">
            {children}
          </div>
        </main>
      </div>

      {/* Global Floating Notification */}
      <Notification />
    </div>
  );
}
