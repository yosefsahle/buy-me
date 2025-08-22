import React from "react";
import { Outlet } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div>
      <h1>User Dashboard</h1>
      <Outlet /> {/* nested routes render here */}
    </div>
  );
};

export default UserDashboard;