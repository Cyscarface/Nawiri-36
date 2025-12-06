import React, { useState } from 'react';
import { 
  Home, 
  Building, 
  Wrench, 
  Users, 
  Settings, 
  Menu, 
  LogOut, 
  Bell,
  Search,
  LayoutDashboard
} from 'lucide-react';
import { UserRole } from '../types';
import { AIAssistant } from './AIAssistant';

interface LayoutProps {
  children: React.ReactNode;
  role: UserRole;
  currentPath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  role, 
  currentPath, 
  onNavigate,
  onLogout 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Define navigation items based on role
  const getNavItems = () => {
    const common = [
      { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
    ];

    switch (role) {
      case 'tenant':
        return [
          { id: 'tenant-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { id: 'property-search', label: 'Find a Home', icon: <Search size={20} /> },
          { id: 'services', label: 'Services', icon: <Wrench size={20} /> },
          ...common
        ];
      case 'landlord':
        return [
          { id: 'landlord-dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
          { id: 'manage-properties', label: 'My Properties', icon: <Building size={20} /> },
          { id: 'applications', label: 'Applications', icon: <Users size={20} /> },
          ...common
        ];
      case 'provider':
        return [
          { id: 'provider-dashboard', label: 'Jobs Board', icon: <LayoutDashboard size={20} /> },
          { id: 'my-services', label: 'My Services', icon: <Wrench size={20} /> },
          ...common
        ];
      default:
        return common;
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 
          transform transition-transform duration-200 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-xl">
            <Building className="fill-current" />
            <span>Nawiri 360</span>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                ${currentPath === item.id 
                  ? 'bg-emerald-50 text-emerald-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10">
          <button 
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          <div className="flex-1 px-4 lg:px-8">
            <h1 className="text-lg font-semibold text-slate-800 capitalize">
              {navItems.find(n => n.id === currentPath)?.label || 'Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-medium text-sm">
              AM
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
      
      {/* AI Assistant Float */}
      <AIAssistant />
    </div>
  );
};