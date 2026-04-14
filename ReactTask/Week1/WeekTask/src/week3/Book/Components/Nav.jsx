import React from "react";
import { NavLink } from "react-router-dom";
import "../style/Nav.css";

const Nav = () => {
  return (
    <nav className="Nav">
      <NavLink
        to="/book"

      >
        Books
      </NavLink>

      <NavLink
        to="/form"

      >
        Upload
      </NavLink>
    
    </nav>
  );
};

export default Nav;