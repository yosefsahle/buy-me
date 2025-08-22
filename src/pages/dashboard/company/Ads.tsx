// src/pages/dashboard/CompanyDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const CompanyAds = () => (
  <div>
    <h1>CompanyAds</h1>
    <Outlet />
  </div>
);

export default CompanyAds;