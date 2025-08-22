import React from "react";
import { Outlet } from "react-router-dom";

const UserJobs = () => (
  <div>
    <h1>UserJobs</h1>
    <Outlet />
  </div>
);

export default UserJobs;