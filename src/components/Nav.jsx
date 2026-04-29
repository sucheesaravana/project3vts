import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import "./Nav.css";
import x15 from "../assets/x15.png";


function Nav() {
  return (
    <nav className="navbar">
      
      <div className="navbar-logo">
        <img src={x15} alt="logo" />
      </div>

      {/* Nav Links */}
      <ul className="navbar-links">
  <li>
    <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
      Home
    </NavLink>
  </li>
  <li>
    <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
      About
    </NavLink>
  </li>
  <li>
    <NavLink to="/solution" className={({ isActive }) => isActive ? "active" : ""}>
      Solution
    </NavLink>
  </li>
  <li>
    <NavLink to="/service" className={({ isActive }) => isActive ? "active" : ""}>
      Service
    </NavLink>
  </li>
  <li>
    <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
      Contact
    </NavLink>
  </li>
</ul>

      {/* Right Section */}
      <div className="navbar-right">
        <Link to="/contact">
        <button className="consultation-btn">Get Consultation</button>
        </Link>
      </div>
     
    </nav>
  );
}

export default Nav;