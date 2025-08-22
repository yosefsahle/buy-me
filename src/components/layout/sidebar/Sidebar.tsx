// src/pages/Home.tsx
import React from "react";
import './sidebar.css';
import SidebarButton from "../../ui/buttons/Sidebar-button";
import { useState } from 'react'; // 1. Import useState hook

const Sidebar = () => {

  const [activeIndex, setActiveIndex] = useState(0);

  const sidebarItems = [
    { title: "Home", icon: "house-chimney",link:"#home" },
    { title: "Professionals", icon: "user-tie",link:"#Professionals" },
    { title: "Jobs", icon: "briefcase",link:"#Jobs" },
    { title: "Companies", icon: "building",link:"#Companies" },
    { title: "Generate Cv", icon: "file-pdf",link:"#Generate" },
    { title: "FAQ", icon: "question",link:"#FAQ" },
    { title: "Privacy Policy", icon: "shield-halved",link:"#Privacy" },
  ];

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
  };


  return (
    <div className="sidebar-main">
      <div className="logo-section">
        <h1>Buy-Me.</h1>
      </div>
      <hr className="hr"/>
      <div className="side-bar-menu">
        {sidebarItems.map((item, index) => (
          <SidebarButton
            key={index}
            title={item.title}
            icon={item.icon}
            link={item.link}
            // 4. Determine if the current button is active
            isActive={index === activeIndex}
            // 5. Pass a function to the button that will update the state on click
            onClick={() => handleItemClick(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Sidebar; // ✅ default export is required
