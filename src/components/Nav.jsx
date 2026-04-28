import React from "react";
import { Link } from "react-router-dom";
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
        <li><Link to="/"style={{ color: "#f30fe8" }}>Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/solution">Solution</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/contact">Contact</Link></li>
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