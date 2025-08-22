// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyJobs = () => (
  <div>
    <h1>CompanyJobs</h1>
    <Outlet />
  </div>
);

export default CompanyJobs;