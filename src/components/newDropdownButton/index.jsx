import React, { useState } from "react";
import "./index.css";
import MoreVertical from "assets/icons/moreVertical.svg?react";
import ButtonContained from "components/buttonContained";

const NewDropdownButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="dropdown">
      <ButtonContained
        onClick={toggleDropdown}
        className="icon-transparent"
        id="dropdownMenuButton"
        content={
          <MoreVertical
            stroke="#171719"
            fill="#171719"
            style={{ width: "20px", height: "20px" }}
          />
        }
      />
      {isOpen && (
        <ul className="dropdown-menu">
          <li className="dropdown-item">Option 1</li>
          <li className="dropdown-item">Option 2</li>
          <li className="dropdown-item">Option 3</li>
        </ul>
      )}
    </div>
  );
};

export default NewDropdownButton;
