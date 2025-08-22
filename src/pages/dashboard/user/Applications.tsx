import React from "react";
import { Outlet } from "react-router-dom";

const UserApplications = () => (
  <div>
    <h1>UserApplications</h1>
    <Outlet />
  </div>
);

export default UserApplications;