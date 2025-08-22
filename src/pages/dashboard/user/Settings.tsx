import React from "react";
import { Outlet } from "react-router-dom";

const UserSettings = () => (
  <div>
    <h1>UserSettings</h1>
    <Outlet />
  </div>
);

export default UserSettings;