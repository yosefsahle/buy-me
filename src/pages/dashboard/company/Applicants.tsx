// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyApplicants = () => (
  <div>
    <h1>CompanyApplicants</h1>
    <Outlet />
  </div>
);

export default CompanyApplicants;