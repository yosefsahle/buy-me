// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => (
  <div>
    <h1>Admin Dashboard</h1>
    <Outlet />
  </div>
);

export default AdminDashboard;