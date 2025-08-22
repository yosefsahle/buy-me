// SidebarButton.tsx

import React from 'react';

// 1. Add 'onClick' to the SidebarButtonProps interface.
// The type '() => void' means a function that takes no arguments and returns nothing.
interface SidebarButtonProps {
  title: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
  link:string;
}

const SidebarButton = ({ title, icon, isActive, onClick, link }: SidebarButtonProps) => {
  return (
    // 2. Add the onClick handler to the clickable element.
    <a href={link} id={isActive ? "active" : ""} onClick={onClick}>
      <i className={`fa-solid fa-${icon}`}></i>
      <h4 style={{ fontWeight: 400 }}>{title}</h4>
    </a>
  );
};

export default SidebarButton;