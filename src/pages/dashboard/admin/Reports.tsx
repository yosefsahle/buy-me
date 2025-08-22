// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminReports = () => (
  <div>
    <h1>AdminReports</h1>
    <Outlet />
  </div>
);

export default AdminReports;