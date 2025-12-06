import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { TenantDashboard } from './pages/TenantDashboard';
import { LandlordDashboard } from './pages/LandlordDashboard';
import { UserRole } from './types';
import { MOCK_USER } from './constants';
import { Button } from './components/Button';

// A simple internal router since we are using single-page logic mostly
// In a real app, use react-router-dom with HashRouter
const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState(MOCK_USER);
  const [currentPath, setCurrentPath] = useState('tenant-dashboard'); // Default start

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleRoleSwitch = (role: UserRole) => {
    setCurrentUser({ ...currentUser, role });
    // Reset path based on role
    if (role === 'tenant') setCurrentPath('tenant-dashboard');
    else if (role === 'landlord') setCurrentPath('landlord-dashboard');
    else if (role === 'provider') setCurrentPath('provider-dashboard');
  };

  const renderContent = () => {
    switch (currentUser.role) {
      case 'tenant':
        return <TenantDashboard view={currentPath} onNavigate={handleNavigate} />;
      case 'landlord':
        return <LandlordDashboard />;
      case 'provider':
        return (
          <div className="flex items-center justify-center h-[50vh] text-slate-500">
            Provider Dashboard (Placeholder)
          </div>
        );
      default:
        return <div>Unknown Role</div>;
    }
  };

  return (
    <>
      {/* Dev Tool: Role Switcher for Demo */}
      <div className="fixed top-0 right-0 z-50 p-2 opacity-0 hover:opacity-100 transition-opacity">
        <div className="bg-slate-800 text-white p-2 rounded-bl-lg text-xs flex gap-2">
          <span>Switch Role:</span>
          <button onClick={() => handleRoleSwitch('tenant')} className="hover:text-emerald-400 font-bold">Tenant</button>
          <button onClick={() => handleRoleSwitch('landlord')} className="hover:text-emerald-400 font-bold">Landlord</button>
          <button onClick={() => handleRoleSwitch('provider')} className="hover:text-emerald-400 font-bold">Provider</button>
        </div>
      </div>

      <Layout 
        role={currentUser.role}
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onLogout={() => alert("Logged out")}
      >
        {renderContent()}
      </Layout>
    </>
  );
};

export default App;