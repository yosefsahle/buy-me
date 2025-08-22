import React from 'react';
import "../../../styles/components.css";


interface SearchBarProps {
  title: string;
}

const SearchBar = ({ title }: SearchBarProps) => {
  return (
    
        <input type="text" placeholder={title} className="search-bar"/>
  );
};

export default SearchBar;