import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = ["Home", "Shops", "Blogs", "About Us", "Contact Us"];

  return (
    <nav className="bg-gray-600 text-white left-0 w-full z-50">
      <div className="flex justify-between items-center px-8 h-14">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-red-400">SPAREGO</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex">
          {menuItems.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`list-none text-lg font-semibold px-6 py-2 cursor-pointer rounded-md transition-all duration-300 ${
                active === item ? "bg-red-500" : "hover:bg-red-400"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </div>
      </div>

      {/* Mobile Dropdown */}
      <ul
        className={`md:hidden bg-gray-700 w-full absolute top-14 left-0 flex flex-col items-center gap-4 py-6 transition-all duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {menuItems.map((item) => (
          <li
            key={item}
            onClick={() => {
              setActive(item);
              setMenuOpen(false); // close after click
            }}
            className={`text-lg font-semibold w-full text-center py-2 cursor-pointer ${
              active === item ? "bg-red-500" : "hover:bg-red-400"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
