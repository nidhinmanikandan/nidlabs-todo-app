import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">TODO</div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <a href="/"className="home-link">Home</a>
        <a href="/about"className="about-link">About</a>
        <a href="/tasks"className="task-link">Tasks</a>
      </div>

      <div className="options">
        <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div id="cta">
        <Link to = "/LoginPage" className="login-link">
          <button className="cta-btn">Login</button>
        </Link>
      </div>
      </div>
      
    </nav>
  );
};

export default Navbar;




/**
 * import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
   <div className="navbar">
    <img src="" alt="" className='logo'/>
    <ul>
      <li>Home</li>
      <li>Features</li>
      <li>About</li>
      <li>contact us</li>
    </ul>

    <div className="search-box">
      <input type="text" placeholder='Search'/>
      <img src="" alt="" />
    </div>

    <img src="" alt="" className='toggle-icon'/>
   </div>
  )
}

export default Navbar
 */