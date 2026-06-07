import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#050505] text-white font-sans overflow-hidden selection:bg-primary-500 selection:text-dark-950">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute inset-0 z-0 pointer-events-none bg-grid opacity-30"></div>
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
