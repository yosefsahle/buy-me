// src/pages/Home.tsx
import React from "react";
import Sidebar from "../components/layout/sidebar/Sidebar";
import "../styles/home.css";
import SearchBar from "../components/ui/inputs/Search-input";

const Home = () => {
  return (
    <div className="home">
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="home-content">
        <div className="home-top-bar">
          <SearchBar title="Search Here ..."/>
        </div>
        
      </div>
    </div>
  );
};

export default Home; // ✅ default export is required
