import React from "react";
import { Outlet } from "react-router-dom";

const UserBoost = () => (
  <div>
    <h1>UserBoost</h1>
    <Outlet />
  </div>
);

export default UserBoost;