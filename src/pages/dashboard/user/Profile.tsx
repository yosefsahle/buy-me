import React from "react";
import { Outlet } from "react-router-dom";

const UserProfile = () => (
  <div>
    <h1>UserProfile</h1>
    <Outlet />
  </div>
);

export default UserProfile;