import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardSidebar } from './components/DashboardSidebar';
import DashboardOverview from './components/DashboardOverview';
import MyBookings from './components/MyBookings';
import BookingDetails from './components/BookingDetails';
import ManageBooking from './components/ManageBooking';
import Payments from './components/Payments';
import SavedChefs from './components/SavedChefs';
import Profile from './components/Profile';

const Dashboard = () => {
  return (
    <div className="flex bg-[#FAFAFA] min-h-screen pt-20">
      <DashboardSidebar />
      <main className="flex-1 p-8 md:p-12 max-w-7xl">
        <Routes>
          <Route index element={<DashboardOverview />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="bookings/:id" element={<BookingDetails />} />
          <Route path="bookings/:id/manage" element={<ManageBooking />} />
          <Route path="payments" element={<Payments />} />
          <Route path="saved" element={<SavedChefs />} />
          <Route path="messages" element={<div className="p-20 text-center text-gray-400">Message center integration coming soon.</div>} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
