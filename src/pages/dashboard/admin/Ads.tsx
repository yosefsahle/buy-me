// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminAds = () => (
  <div>
    <h1>AdminAds</h1>
    <Outlet />
  </div>
);

export default AdminAds;