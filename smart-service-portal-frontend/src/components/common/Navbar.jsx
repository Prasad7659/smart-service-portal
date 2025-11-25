import React, { useState, useEffect } from "react";
import "./common.css";
import { Link } from "react-router-dom";
import { UserOutlined } from "@ant-design/icons";



function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);   // true if token exists
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-logo">Smart Service Portal</div>

      <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>

      <ul className={isOpen ? "nav-links open" : "nav-links"}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        {isLoggedIn ? (
          <li>
            <Link to="/profile">
              <UserOutlined style={{ fontSize: "20px" }} />
            </Link>
          </li>
        ) : (
          <li><Link to="/login">Login/Signup</Link></li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
