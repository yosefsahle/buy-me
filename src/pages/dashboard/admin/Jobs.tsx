// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminJobs = () => (
  <div>
    <h1>AdminJobs</h1>
    <Outlet />
  </div>
);

export default AdminJobs;