import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ChefSidebar } from './components/ChefSidebar';
import ChefOverview from './components/ChefOverview';
import ChefBookings from './components/ChefBookings';
import ChefMenus from './components/ChefMenus';
import ChefEarnings from './components/ChefEarnings';
import ChefProfileSettings from './components/ChefProfileSettings';

const ChefDashboard = () => {
  return (
    <div className="flex bg-[#FAFAFA] min-h-screen pt-20">
      <ChefSidebar />
      <main className="flex-1 p-8 md:p-12 max-w-7xl">
        <Routes>
          <Route index element={<ChefOverview />} />
          <Route path="bookings" element={<ChefBookings />} />
          <Route path="menus" element={<ChefMenus />} />
          <Route path="earnings" element={<ChefEarnings />} />
          <Route path="messages" element={<div className="p-20 text-center text-gray-400">Communication center with your clients coming soon.</div>} />
          <Route path="profile" element={<ChefProfileSettings />} />
          <Route path="*" element={<Navigate to="/chef-dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default ChefDashboard;
