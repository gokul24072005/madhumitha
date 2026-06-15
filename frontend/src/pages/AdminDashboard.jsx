import React from 'react';
import { Users, BarChart2, DollarSign, Package } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Platform overview and statistics.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6 flex items-center gap-4">
          <div className="bg-indigo-100 dark:bg-indigo-900/30 p-4 rounded-xl text-indigo-600">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Farmers</p>
            <p className="text-2xl font-bold">156</p>
          </div>
        </div>
        
        <div className="card p-6 flex items-center gap-4">
          <div className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-xl text-pink-600">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Customers</p>
            <p className="text-2xl font-bold">2,451</p>
          </div>
        </div>
        
        <div className="card p-6 flex items-center gap-4">
          <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-xl text-green-600">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Platform Revenue</p>
            <p className="text-2xl font-bold">$12,450</p>
          </div>
        </div>

        <div className="card p-6 flex items-center gap-4">
          <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-xl text-orange-600">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total Orders</p>
            <p className="text-2xl font-bold">8,234</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4 border-b dark:border-gray-800 pb-4">Recent Farmers Joined</h3>
          <ul className="space-y-4">
            {['Green Acres', 'Sunny Side Farm', 'Organic Valley'].map((farm, idx) => (
              <li key={idx} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold">{farm.charAt(0)}</div>
                  <span className="font-medium">{farm}</span>
                </div>
                <span className="text-sm text-gray-500">2 hours ago</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="card p-6">
          <h3 className="text-xl font-bold mb-4 border-b dark:border-gray-800 pb-4">System Alerts</h3>
          <div className="p-4 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-lg border border-red-100 dark:border-red-900/30">
            <p className="font-semibold mb-1">Database Backup Due</p>
            <p className="text-sm opacity-90">Please run the weekly backup script before midnight.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
