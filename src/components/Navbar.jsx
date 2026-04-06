import React from "react";
import { FiShoppingBag, FiUser } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">WATCH</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Collection</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <div className="icons">
        <FiShoppingBag className="icon" />
        <FiUser className="icon" />
      </div>
    </nav>
  );
};

export default Navbar;
