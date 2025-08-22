// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyProfile = () => (
  <div>
    <h1>CompanyProfile</h1>
    <Outlet />
  </div>
);

export default CompanyProfile;