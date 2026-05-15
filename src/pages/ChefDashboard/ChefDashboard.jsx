import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ChefSidebar } from './components/ChefSidebar';
import ChefOverview from './components/ChefOverview';

const ChefDashboard = () => {
  return (
    <div className="flex bg-[#FAFAFA] min-h-screen pt-20">
      <ChefSidebar />
      <main className="flex-1 p-8 md:p-12 max-w-7xl">
        <Routes>
          <Route index element={<ChefOverview />} />
          <Route path="bookings" element={<div className="p-20 text-center text-gray-400">Manage your culinary bookings here.</div>} />
          <Route path="menus" element={<div className="p-20 text-center text-gray-400">Create and curate your signature menus.</div>} />
          <Route path="earnings" element={<div className="p-20 text-center text-gray-400">Track your financial performance and payouts.</div>} />
          <Route path="messages" element={<div className="p-20 text-center text-gray-400">Communication center with your clients.</div>} />
          <Route path="profile" element={<div className="p-20 text-center text-gray-400">Update your chef bio, portfolio, and specialties.</div>} />
          <Route path="*" element={<Navigate to="/chef-dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default ChefDashboard;
