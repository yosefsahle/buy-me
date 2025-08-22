// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminCompanies = () => (
  <div>
    <h1>AdminCompanies</h1>
    <Outlet />
  </div>
);

export default AdminCompanies;