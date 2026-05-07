import React, { useState } from 'react'
import './Navbar.css'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa';

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <h1>DM</h1>
      </div>
      
      <div className="nav-left">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? ( <FaMoon className="moon-icon" /> ) : ( <FaSun className='sun-icon' /> )}
        </button>
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>
      
      <ul className={isOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#home" onClick={toggleMenu}>Home</a></li>
        <li><a href="#skills" onClick={toggleMenu}>Skills</a></li>
        <li><a href="#project" onClick={toggleMenu}>Projects</a></li>
        <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar