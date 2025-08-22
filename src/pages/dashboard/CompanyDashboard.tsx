// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyDashboard = () => (
  <div>
    <h1>Company Dashboard</h1>
    <Outlet />
  </div>
);

export default CompanyDashboard;