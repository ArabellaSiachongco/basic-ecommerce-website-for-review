import React from "react";
import "./NavbarStyle.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dishes"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Dishes
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
