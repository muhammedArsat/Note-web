import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const NavLayout = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-3">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default NavLayout;
