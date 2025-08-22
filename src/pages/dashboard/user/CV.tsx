import React from "react";
import { Outlet } from "react-router-dom";

const UserCV = () => (
  <div>
    <h1>UserCV</h1>
    <Outlet />
  </div>
);

export default UserCV;