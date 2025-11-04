import React from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const SidebarToggle = ({ open, setOpen }) => {
  return (
    <button
      className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gray-700 rounded-lg text-white shadow-md"
      onClick={() => setOpen(!open)}
    >
      {open ? <FaTimes size={24} /> : <FaBars size={24} />}
    </button>
  );
};

export default SidebarToggle;
