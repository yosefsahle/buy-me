// src/pages/dashboard/AdminDashboard.tsx
import React from "react";
import { Outlet } from "react-router-dom";

const AdminUsers = () => (
  <div>
    <h1>AdminUsers</h1>
    <Outlet />
  </div>
);

export default AdminUsers;