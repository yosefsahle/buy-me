// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanySettings = () => (
  <div>
    <h1>CompanySettings</h1>
    <Outlet />
  </div>
);

export default CompanySettings;