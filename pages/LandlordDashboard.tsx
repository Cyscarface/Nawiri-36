import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_DATA, PROPERTIES } from '../constants';
import { TrendingUp, Users, DollarSign, Home } from 'lucide-react';
import { Button } from '../components/Button';

export const LandlordDashboard: React.FC = () => {
  const StatCard = ({ title, value, icon, trend }: any) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
        </div>
        <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center text-sm">
          <TrendingUp size={16} className="text-emerald-500 mr-1" />
          <span className="text-emerald-600 font-medium">{trend}</span>
          <span className="text-slate-400 ml-1">vs last month</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="KES 284k" 
          icon={<DollarSign size={20} />} 
          trend="+12%"
        />
        <StatCard 
          title="Occupancy Rate" 
          value="92%" 
          icon={<Users size={20} />} 
          trend="+2.4%"
        />
        <StatCard 
          title="Total Properties" 
          value="14" 
          icon={<Home size={20} />} 
        />
        <StatCard 
          title="Pending Requests" 
          value="5" 
          icon={<Users size={20} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Revenue Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#059669" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions / Recent Activity */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button className="w-full justify-start" variant="secondary">Add New Property</Button>
            <Button className="w-full justify-start" variant="secondary">Review Applications</Button>
            <Button className="w-full justify-start" variant="secondary">Schedule Maintenance</Button>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mt-8 mb-4">Recent Listings</h3>
          <div className="space-y-4">
            {PROPERTIES.slice(0, 3).map(p => (
              <div key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="w-10 h-10 rounded-md object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{p.title}</p>
                  <p className="text-xs text-slate-500">{p.isAvailable ? 'Vacant' : 'Occupied'}</p>
                </div>
                <span className="text-xs font-semibold text-emerald-600">KES {p.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};